/**
 * Liquid silk: three nested layers of domain-warped noise, lit like satin in a dark room.
 * u_a.x picks the scent (0 amber & gold, 0.5 rose & plum, 1 vetiver & oud), u_a.y = 1 makes the
 * scene fade out as the page scrolls (for the hero); the pointer pulls the folds towards itself
 * and the whole cloth drifts slowly as if breathing.
 */
export const SILK = /* glsl */ `
vec3 ramp(float f, float s) {
  // three colour ramps, blended by the scent parameter
  vec3 a0 = vec3(0.02, 0.012, 0.006), a1 = vec3(0.36, 0.14, 0.03), a2 = vec3(0.83, 0.62, 0.28), a3 = vec3(0.97, 0.92, 0.80);
  vec3 b0 = vec3(0.03, 0.01, 0.02), b1 = vec3(0.30, 0.06, 0.14), b2 = vec3(0.78, 0.36, 0.44), b3 = vec3(0.98, 0.88, 0.86);
  vec3 c0 = vec3(0.01, 0.015, 0.01), c1 = vec3(0.06, 0.16, 0.10), c2 = vec3(0.42, 0.58, 0.32), c3 = vec3(0.90, 0.94, 0.78);
  float k1 = sat(s * 2.0), k2 = sat(s * 2.0 - 1.0);
  vec3 p0 = mix(mix(a0, b0, k1), c0, k2), p1 = mix(mix(a1, b1, k1), c1, k2), p2 = mix(mix(a2, b2, k1), c2, k2), p3 = mix(mix(a3, b3, k1), c3, k2);
  vec3 col = mix(p0, p1, smoothstep(0.0, 0.45, f));
  col = mix(col, p2, smoothstep(0.4, 0.75, f));
  col = mix(col, p3, smoothstep(0.72, 1.0, f));
  return col;
}

vec3 render(vec2 uv, vec2 st) {
  float t = u_time * 0.07;
  vec2 m = u_mouse;
  float scent = sat(u_a.x);
  vec2 p = uv * 1.35;
  // the pointer pulls the folds
  vec2 pull = vec2(m.x * (u_res.x / u_res.y), m.y) * 0.9;
  float dpull = length(p - pull);
  p += (pull - p) * 0.12 * exp(-dpull * 1.1);

  vec2 q = vec2(fbm3(p + vec2(0.0, 0.0) + t * 0.6), fbm3(p + vec2(5.2, 1.3) - t * 0.4));
  vec2 r = vec2(fbm3(p + 4.0 * q + vec2(1.7, 9.2) + t * 0.9), fbm3(p + 4.0 * q + vec2(8.3, 2.8) - t * 0.7));
  float f = fbm(p + 2.6 * r);
  // folds: sharpen the highlights so the cloth catches the light
  float lit = pow(sat(f * 1.25 - 0.08), 1.6);
  float sheen = pow(sat(length(r) * 0.75), 3.0);
  float g = sat(lit * 0.85 + sheen * 0.35);
  vec3 col = ramp(g, scent);
  // a second, finer sheen for the satin threads
  float thread = fbm3(p * 9.0 + r * 3.0 + t * 2.0);
  col += (thread - 0.5) * 0.06 * vec3(1.0, 0.95, 0.85);
  // specular ridge along the folds
  float spec = pow(sat(1.0 - abs(f - 0.62) * 6.0), 4.0) * sat(length(q));
  col += spec * 0.22 * mix(vec3(1.0, 0.9, 0.7), vec3(1.0, 0.96, 0.92), scent);
  // keep the room dark around the cloth
  float vig = 1.0 - 0.6 * pow(length(st - vec2(0.5, 0.48)) * 1.25, 2.0);
  col *= vig;
  // the hero (u_a.y = 1) fades to black as the page scrolls away from it
  col = mix(col, vec3(0.0), sat(u_scroll * 0.35) * u_a.y);
  return col;
}
`;
