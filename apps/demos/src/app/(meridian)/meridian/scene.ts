/**
 * A motorway at dusk, seen from the cab: a long straight road with lane markings streaming past,
 * tail lights ahead and headlights coming the other way, a ridge of hills against an orange horizon
 * and fog that swallows the distance. The pointer tilts the horizon a little; scrolling fades to night.
 */
export const ROAD = /* glsl */ `
vec3 render(vec2 uv, vec2 st) {
  float t = u_time;
  vec2 m = u_mouse;
  float night = sat(u_scroll * 0.9);
  float horizon = 0.12 + m.y * 0.025;
  float camH = 2.4; // metres above the road, like a cab
  uv.x += m.x * 0.03;

  // sky: a dusk gradient that cools as the page scrolls
  vec3 skyTop = mix(vec3(0.015, 0.025, 0.07), vec3(0.005, 0.008, 0.02), night);
  vec3 skyHor = mix(vec3(0.62, 0.24, 0.07), vec3(0.12, 0.07, 0.05), night);
  float sk = pow(sat((uv.y - horizon) * 0.9), 0.5);
  vec3 col = mix(skyHor, skyTop, sk);
  float sunx = 0.42 + m.x * 0.08;
  float glow = exp(-pow((uv.x - sunx) * 1.25, 2.0) * 2.2) * exp(-max(0.0, uv.y - horizon) * 4.5);
  vec3 sunCol = vec3(1.0, 0.5, 0.18) * (1.0 - night * 0.8);
  col += sunCol * glow * 0.95;
  // thin cloud bands
  float cl = fbm3(vec2(uv.x * 1.3 + t * 0.01, uv.y * 6.0)) * smoothstep(horizon + 0.05, horizon + 0.5, uv.y) * (1.0 - smoothstep(horizon + 0.5, horizon + 1.1, uv.y));
  col += sunCol * cl * 0.18;
  // stars, more as night falls
  if (uv.y > horizon + 0.2) {
    vec2 sp = uv * 70.0;
    vec2 ip = floor(sp);
    float h = hash(ip);
    float s = step(0.994, h) * (1.0 - smoothstep(0.0, 0.45, length(fract(sp) - 0.5) * 2.0));
    col += s * (0.35 + 0.65 * night) * (0.6 + 0.4 * sin(t * 2.0 + h * 40.0)) * sat((uv.y - horizon - 0.2) * 2.0);
  }
  // hills against the horizon
  float ridge = horizon + 0.075 + 0.07 * fbm3(vec2(uv.x * 1.6 + 4.0, 1.0)) + 0.025 * noise(vec2(uv.x * 6.0, 2.0));
  float hill = 1.0 - smoothstep(ridge - 0.003, ridge + 0.003, uv.y);
  col = mix(col, mix(vec3(0.05, 0.04, 0.07), vec3(0.015, 0.012, 0.02), night), hill * step(horizon - 0.001, uv.y));

  if (uv.y < horizon) {
    float dy = horizon - uv.y;
    float z = camH / dy;
    float x = uv.x * z;
    float zz = z + t * 22.0; // ~80 km/h
    float ambient = 1.0 - night * 0.6;
    vec3 ground = (vec3(0.045, 0.05, 0.06) + 0.025 * noise(vec2(x * 0.6, zz * 0.15))) * ambient;
    float roadW = 5.6; // half width: two lanes each way
    float road = 1.0 - smoothstep(roadW - 0.15, roadW + 0.15, abs(x));
    vec3 asphalt = (vec3(0.085, 0.09, 0.105) + 0.035 * noise(vec2(x * 1.2, zz * 0.1))) * ambient;
    float dash = step(0.75, fract(zz / 12.0)) * (1.0 - smoothstep(0.08, 0.16, abs(x)));
    float edge = 1.0 - smoothstep(0.08, 0.18, abs(abs(x) - (roadW - 0.5)));
    vec3 roadCol = asphalt + vec3(1.0, 0.88, 0.65) * dash * 0.85 + vec3(1.0, 0.96, 0.85) * edge * 0.55;
    roadCol += sunCol * glow * 0.3 * (1.0 - smoothstep(0.0, 3.0, abs(x)));
    col = mix(ground, roadCol, road);
    // cars: tail lights driving away in our lane, headlights coming the other way
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float cz = mod(t * 20.0 + fi * 70.0 + hash1(fi + 2.0) * 90.0, 320.0) + 14.0;
      vec2 sp = vec2(2.6 / cz, horizon - camH / cz);
      float d = length((uv - sp) * vec2(1.0, 1.6));
      float r = 2.2 / cz;
      col += vec3(1.0, 0.08, 0.04) * (exp(-d * d / (r * r * 0.6)) + 0.35 * exp(-d / (r * 4.0))) * 0.9;
      float oz = 340.0 - mod(t * 34.0 + fi * 110.0 + hash1(fi + 9.0) * 130.0, 340.0) + 10.0;
      vec2 op = vec2(-2.9 / oz, horizon - camH / oz);
      float od = length((uv - op) * vec2(1.0, 1.6));
      float orad = 2.6 / oz;
      col += vec3(1.0, 0.93, 0.78) * (exp(-od * od / (orad * orad * 0.5)) + 0.3 * exp(-od / (orad * 5.0))) * 1.1;
    }
    // fog
    float fog = 1.0 - exp(-z * 0.0085);
    col = mix(col, mix(skyHor * 0.55, skyTop, 0.35), fog);
  }
  // vignette
  col *= 1.0 - 0.45 * pow(length(st - 0.5) * 1.15, 2.2);
  return col;
}
`;
