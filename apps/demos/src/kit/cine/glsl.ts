/**
 * Shared GLSL for the cinematic sites. A site supplies the body of `vec3 render(vec2 uv, vec2 st)`:
 *  - uv: centred coordinates, y in [-1, 1], x scaled by the aspect ratio
 *  - st: raw screen coordinates in [0, 1]
 * and may read u_time (seconds), u_mouse (-1..1, eased), u_scroll (page scroll in viewport heights)
 * and u_a (four free parameters set from React).
 */
export const PREAMBLE = `#version 300 es
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;
uniform vec4 u_a;
out vec4 fragColor;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float hash1(float n) { return hash(vec2(n, n * 0.731)); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
const mat2 FBM_M = mat2(1.6, 1.2, -1.2, 1.6);
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = FBM_M * p; a *= 0.5; } return v; }
float fbm3(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 3; i++) { v += a * noise(p); p = FBM_M * p; a *= 0.5; } return v; }
float sat(float x) { return clamp(x, 0.0, 1.0); }
vec3 render(vec2 uv, vec2 st);
`;

export const POSTAMBLE = `
void main() {
  vec2 st = gl_FragCoord.xy / u_res;
  vec2 uv = (gl_FragCoord.xy * 2.0 - u_res) / u_res.y;
  vec3 c = render(uv, st);
  // tiny dither so slow gradients do not band on dark backgrounds
  c += (hash(gl_FragCoord.xy + fract(u_time * 0.37) * 19.0) - 0.5) * (1.5 / 255.0);
  fragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`;
