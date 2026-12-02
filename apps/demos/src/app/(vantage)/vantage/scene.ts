/**
 * The Earth's limb from low orbit: a starfield with a faint milky band, the planet's curve across the
 * lower third of the frame, day side with clouds and oceans, night side with city lights, a thin
 * cyan atmosphere and a sun flare at the terminator, and a satellite riding a thin orbit arc.
 * u_a.x (0..1) swings the terminator from night to day; the pointer nudges the camera.
 */
export const LIMB = /* glsl */ `
vec3 render(vec2 uv, vec2 st) {
  float t = u_time;
  vec2 m = u_mouse;
  float day = u_a.x;
  vec2 p = uv + vec2(m.x * 0.04, m.y * 0.03) + vec2(0.0, u_scroll * 0.08);

  // stars
  vec3 col = vec3(0.004, 0.006, 0.012);
  vec2 sp = p * 90.0;
  vec2 ip = floor(sp);
  float h = hash(ip);
  float star = step(0.985, h) * (1.0 - smoothstep(0.0, 0.5, length(fract(sp) - 0.5) * 2.0));
  col += star * (0.5 + 0.5 * sin(t * 1.5 + h * 60.0)) * 0.8 * (0.6 + 0.4 * hash(ip + 7.0));
  vec2 sp2 = p * 40.0;
  vec2 ip2 = floor(sp2);
  float h2 = hash(ip2 + 3.0);
  float star2 = step(0.993, h2) * (1.0 - smoothstep(0.0, 0.55, length(fract(sp2) - 0.5) * 2.0));
  col += star2 * (0.7 + 0.3 * sin(t * 0.8 + h2 * 50.0)) * vec3(0.9, 0.95, 1.0);
  // milky band
  float band = fbm3(vec2(p.x * 1.4 + 2.0, (p.y - p.x * 0.35) * 3.5)) * exp(-pow((p.y - p.x * 0.35 + 0.15) * 2.6, 2.0));
  col += vec3(0.16, 0.2, 0.3) * band * 0.9;

  // planet: a sphere below the frame whose top edge arcs across the lower third
  vec2 c = vec2(0.0, -2.62);
  float R = 2.35;
  vec2 d = p - c;
  float r = length(d);
  float inside = 1.0 - smoothstep(R - 0.002, R + 0.002, r);
  // sun: rising over the right-hand limb, swinging left and forward as the story turns night into day
  vec3 sun = normalize(vec3(mix(0.75, -0.5, day), 1.0, mix(-0.25, 0.85, day)));
  if (r < R + 0.002) {
    // sphere normal from the 2D position
    float zz = sqrt(max(0.0, R * R - r * r));
    vec3 n = normalize(vec3(d.x, d.y, zz));
    float lambert = sat(dot(n, sun));
    float twilight = smoothstep(-0.12, 0.25, dot(n, sun));
    // surface: ocean with continents, clouds on top
    vec2 sc = vec2(atan(n.x, n.z) * 1.6 + t * 0.004, asin(clamp(n.y, -1.0, 1.0)) * 1.6);
    float land = smoothstep(0.52, 0.6, fbm3(sc * 2.2 + 11.0));
    vec3 ocean = vec3(0.03, 0.12, 0.3);
    vec3 earth = mix(vec3(0.16, 0.22, 0.12), vec3(0.3, 0.26, 0.16), noise(sc * 6.0));
    vec3 surf = mix(ocean, earth, land);
    float cloud = smoothstep(0.5, 0.75, fbm3(sc * 3.0 + vec2(t * 0.012, 0.0)));
    surf = mix(surf, vec3(0.95, 0.97, 1.0), cloud * 0.9);
    vec3 lit = surf * (0.06 + 0.95 * lambert) + vec3(1.0, 0.85, 0.6) * pow(sat(dot(reflect(-sun, n), vec3(0.0, 0.0, 1.0))), 40.0) * (1.0 - land) * 0.35 * (1.0 - cloud);
    // night: city lights on land only
    vec2 cell = floor(sc * 160.0);
    float city = step(0.86, hash(cell)) * land * (1.0 - cloud) * (0.5 + 0.5 * hash(cell + 1.0));
    float glowc = noise(sc * 28.0) * land * (1.0 - cloud);
    vec3 night = vec3(0.002, 0.004, 0.01) + vec3(1.0, 0.72, 0.4) * (city * 0.9 + glowc * 0.18) * 0.9;
    vec3 planet = mix(night, lit, twilight);
    col = mix(col, planet, inside);
  }

  // atmosphere: a thin bright rim just inside and outside the limb
  float edge = r - R;
  float rimIn = exp(-max(0.0, -edge) * 26.0) * inside;
  float rimOut = exp(-max(0.0, edge) * 38.0) * (1.0 - inside);
  float litRim = 0.25 + 0.75 * sat(dot(normalize(vec3(d, 0.0)), sun) * 0.5 + 0.5);
  vec3 atmo = vec3(0.22, 0.84, 1.0);
  col += atmo * (rimIn * 0.75 + rimOut * 0.9) * litRim;
  col += vec3(0.1, 0.4, 0.8) * exp(-max(0.0, edge) * 9.0) * (1.0 - inside) * 0.35 * litRim;

  // sun flare where the sun clears the limb
  float ang = atan(sun.y, sun.x);
  vec2 flarePos = c + vec2(cos(ang), sin(ang)) * R;
  float fd = length(p - flarePos);
  float behind = 1.0 - sat(sun.z * 1.5); // brightest while the sun is still behind the planet
  col += vec3(1.0, 0.8, 0.5) * exp(-fd * fd * 14.0) * (0.5 + 0.9 * behind) + vec3(1.0, 0.95, 0.85) * exp(-fd * 50.0) * (0.8 + 1.0 * behind);
  // a long thin streak along the horizon from the flare
  col += vec3(1.0, 0.85, 0.6) * exp(-abs(fd) * 1.6) * exp(-abs(r - R) * 70.0) * 0.6 * behind;

  // orbit arc with a satellite
  float orbitR = R + 0.22;
  float od = abs(r - orbitR);
  float above = step(c.y + 0.3, p.y);
  col += vec3(0.4, 0.8, 1.0) * (1.0 - smoothstep(0.0, 0.004, od)) * 0.35 * above * (1.0 - inside);
  float sa = 1.62 + sin(t * 0.09) * 0.55;
  vec2 satPos = c + vec2(cos(sa), sin(sa)) * orbitR;
  float sd = length(p - satPos);
  col += vec3(0.6, 0.95, 1.0) * (exp(-sd * sd * 6000.0) * 2.2 + exp(-sd * 30.0) * 0.8);
  // the satellite's ground swath: a short sweep of light on the surface below it
  vec2 swath = c + (satPos - c) * (R / orbitR);
  float swd = length((p - swath) * vec2(1.0, 2.5));
  col += vec3(0.5, 0.9, 1.0) * exp(-swd * swd * 400.0) * 0.55 * inside;

  // vignette and a touch of cyan haze at the bottom
  col *= 1.0 - 0.5 * pow(length(st - vec2(0.5, 0.45)) * 1.2, 2.4);
  return col;
}
`;
