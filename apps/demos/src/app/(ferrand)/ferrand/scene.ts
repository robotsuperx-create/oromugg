/**
 * A fluted watch bezel, chapter ring, black sunburst dial and twelve batons, raymarched and lit by a
 * dark studio: one long warm softbox, a cool fill strip and a thin rim light. The ring turns very
 * slowly; the pointer tilts it a little. u_a.x blends the metal from gold (0) to steel (1).
 */
export const BEZEL = /* glsl */ `
const float PI = 3.14159265;
const vec3 KEY = normalize(vec3(-0.55, 0.75, 0.45));

mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

vec3 toRing(vec3 p) {
  p.yz = rot2(-1.02 + u_mouse.y * 0.12 + 0.05 * sin(u_time * 0.21)) * p.yz;
  p.xy = rot2(0.16 + u_mouse.x * 0.14) * p.xy;
  p.xz = rot2(u_time * 0.09) * p.xz;
  return p;
}

// one rectangular light seen in reflection: a long strip of soft brightness around direction L
float strip(vec3 d, vec3 L, vec3 R, float wu, float wv, float soft) {
  R = normalize(R - L * dot(R, L));
  vec3 U = cross(L, R);
  float a = dot(d, L);
  float u = dot(d, R), v = dot(d, U);
  return smoothstep(0.0, 0.3, a) * (1.0 - smoothstep(wu, wu + soft, abs(u))) * (1.0 - smoothstep(wv, wv + soft, abs(v)));
}

vec3 env(vec3 d) {
  vec3 c = vec3(0.018, 0.015, 0.012) + vec3(0.05, 0.04, 0.03) * smoothstep(-0.4, 1.0, d.y);
  c += vec3(1.0, 0.93, 0.80) * 2.4 * strip(d, KEY, vec3(0.8, 0.0, 0.6), 0.6, 0.13, 0.14);
  c += vec3(0.82, 0.88, 1.0) * 0.8 * strip(d, normalize(vec3(0.85, 0.15, 0.35)), vec3(0.0, 1.0, 0.0), 0.45, 0.09, 0.16);
  c += vec3(1.0, 0.86, 0.66) * 1.6 * strip(d, normalize(vec3(0.1, 0.55, -0.85)), vec3(1.0, 0.0, 0.1), 0.75, 0.07, 0.1);
  return c;
}

// distance and material: 0 bezel, 1 ring and batons, 2 dial, 3 floor
vec2 map(vec3 p) {
  vec3 q = toRing(p);
  float rr = length(q.xz);
  float a = atan(q.z, q.x);
  float flute = 0.012 * sin(a * 72.0);
  vec2 w = vec2(rr - 1.0, q.y * 1.75);
  float bezel = (length(w) - (0.27 + flute)) / 1.75;
  vec2 w2 = vec2(rr - 0.69, q.y + 0.04);
  float ring = length(w2) - 0.03;
  vec2 dd = abs(vec2(rr, q.y + 0.1)) - vec2(0.68, 0.02);
  float dial = min(max(dd.x, dd.y), 0.0) + length(max(dd, 0.0));
  float sa = mod(a + PI / 12.0, PI / 6.0) - PI / 12.0;
  vec3 b = vec3(rr - 0.57, q.y + 0.068, sa * rr);
  vec3 bb = abs(b) - vec3(0.05, 0.012, 0.011);
  float baton = length(max(bb, 0.0)) + min(max(bb.x, max(bb.y, bb.z)), 0.0);
  float floorD = p.y + 0.78;
  vec2 res = vec2(bezel, 0.0);
  if (ring < res.x) res = vec2(ring, 1.0);
  if (baton < res.x) res = vec2(baton, 1.0);
  if (dial < res.x) res = vec2(dial, 2.0);
  if (floorD < res.x) res = vec2(floorD, 3.0);
  return res;
}

vec3 calcN(vec3 p) {
  const vec2 e = vec2(0.0015, -0.0015);
  return normalize(e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x + e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x);
}

vec3 render(vec2 uv, vec2 st) {
  // wide screens keep the ring on the right, beside the headline; narrow ones put it above the text
  float wide = smoothstep(1.0, 1.45, u_res.x / u_res.y);
  uv.x -= 0.74 * wide;
  uv.y -= 0.38 * (1.0 - wide);
  vec3 ro = vec3(0.0, 1.0 + 0.5 * (1.0 - wide), 4.1 + 3.7 * (1.0 - wide));
  vec3 ta = vec3(0.0, -0.12, 0.0);
  vec3 fw = normalize(ta - ro);
  vec3 rt = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(rt, fw);
  vec3 rd = normalize(fw * 2.3 + uv.x * rt + uv.y * up);

  vec3 bg = vec3(0.012, 0.010, 0.009) + vec3(0.10, 0.065, 0.035) * exp(-length(uv - vec2(0.0, -0.7)) * 1.6);
  float t = 0.0, mat = -1.0;
  vec3 p = ro;
  for (int i = 0; i < 64; i++) {
    p = ro + rd * t;
    vec2 h = map(p);
    if (h.x < 0.0012 * t) { mat = h.y; break; }
    t += h.x * 0.85;
    if (t > 14.0) break;
  }
  vec3 col = bg;
  if (mat >= 0.0) {
    vec3 n = calcN(p);
    vec3 r = reflect(rd, n);
    float fr = pow(1.0 - sat(dot(n, -rd)), 5.0);
    vec3 q = toRing(p);
    if (mat < 1.5) {
      vec3 F0 = mix(vec3(1.0, 0.78, 0.46), vec3(0.78, 0.79, 0.83), sat(u_a.x));
      vec3 F = F0 + (1.0 - F0) * fr;
      col = env(r) * F + F * 1.6 * pow(max(dot(r, KEY), 0.0), 260.0) + F0 * 0.035;
    } else if (mat < 2.5) {
      float a = atan(q.z, q.x);
      float sun = pow(abs(sin(a - 0.9 + u_time * 0.05)), 6.0);
      col = vec3(0.016, 0.014, 0.012) + env(r) * 0.12 + vec3(0.26, 0.22, 0.16) * sun * 0.6 * (0.3 + 0.7 * max(dot(n, KEY), 0.0)) + vec3(0.05) * fr;
    } else {
      float d3 = length(vec2(length(q.xz) - 1.0, q.y));
      float shadow = smoothstep(0.0, 1.1, d3 - 0.27);
      col = (vec3(0.022, 0.018, 0.014) + env(r) * 0.14 * (0.3 + 0.7 * fr)) * mix(0.2, 1.0, shadow);
      col = mix(col, bg, 1.0 - exp(-t * 0.16));
    }
  }
  col = 1.0 - exp(-col * 1.35);
  col *= 1.0 - 0.5 * pow(length(st - 0.5) * 1.3, 2.4);
  col *= 1.0 - sat(u_scroll) * 0.55;
  return col;
}
`;
