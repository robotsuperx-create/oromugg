/**
 * High country at dawn: six ridgelines stacked into the distance, each paler and bluer than the
 * one in front, a soft sun haze above the far ridge, mist drifting through the valleys and snow on
 * the nearest peaks. The pointer shifts the layers by depth, u_a.x moves the day from dawn (0)
 * through noon (0.5) to dusk (1), and scrolling lifts the mist out of the valleys.
 */
export const RIDGES = /* glsl */ `
float ridge(float x, float seed, float freq) {
  float h = fbm3(vec2(x * freq + seed, seed * 0.37)) * 0.9;
  h += 0.35 * (1.0 - abs(noise(vec2(x * freq * 2.3 + seed * 1.7, seed)) * 2.0 - 1.0));
  return h;
}

vec3 render(vec2 uv, vec2 st) {
  float t = u_time;
  vec2 m = u_mouse;
  float day = sat(u_a.x);
  // 0 at dawn and dusk, 1 at noon
  float noon = sin(day * 3.14159);
  float warm = 1.0 - noon;

  // sky: pale at the horizon, cooler and deeper above; warm near the sun at the edges of the day
  float sunx = mix(0.55, -0.45, day) + m.x * 0.05;
  float suny = 0.1 + noon * 0.55;
  vec3 zenith = mix(vec3(0.69, 0.78, 0.86), vec3(0.52, 0.68, 0.84), noon);
  vec3 horizonCol = mix(vec3(0.96, 0.90, 0.84), vec3(0.90, 0.94, 0.96), noon);
  float sk = pow(sat((uv.y + 0.2) * 0.9), 0.65);
  vec3 col = mix(horizonCol, zenith, sk);
  float sd = length(vec2(uv.x - sunx, (uv.y - suny) * 1.3));
  vec3 sunCol = mix(vec3(1.0, 0.72, 0.42), vec3(1.0, 0.97, 0.9), noon);
  col += sunCol * (exp(-sd * sd * 420.0) * 0.55 + exp(-sd * sd * 18.0) * 0.18 + exp(-sd * 2.4) * 0.14) * (0.75 + warm * 0.45);
  // cloud wisps
  float cw = fbm3(vec2(uv.x * 1.1 + t * 0.012, uv.y * 3.2 + 7.0)) * smoothstep(0.1, 0.5, uv.y) * (1.0 - smoothstep(0.5, 1.1, uv.y));
  col = mix(col, vec3(0.98, 0.97, 0.96), sat(cw - 0.42) * 1.4);

  // ridges, far to near
  float lift = sat(u_scroll * 0.6);
  for (int i = 5; i >= 0; i--) {
    float fi = float(i);
    float depth = fi / 5.0;                       // 1 = farthest, 0 = nearest
    float base = -0.62 + depth * 0.6;             // where the ridge sits
    float amp = mix(0.42, 0.22, depth);
    float px = uv.x + m.x * (0.02 + (1.0 - depth) * 0.08);
    float h = base + amp * ridge(px, 11.0 + fi * 7.3, mix(1.0, 0.55, depth)) - m.y * (1.0 - depth) * 0.02;
    float inside = 1.0 - smoothstep(h - 0.003, h + 0.003, uv.y);
    // colour: deep pine up close, glacier blue and finally sky-coloured far away
    vec3 near = mix(vec3(0.07, 0.13, 0.11), vec3(0.11, 0.17, 0.15), warm * 0.3);
    vec3 far = mix(vec3(0.56, 0.70, 0.78), horizonCol, 0.45);
    vec3 rc = mix(near, far, pow(depth, 0.8));
    // warm rim on the far ridges at dawn and dusk
    rc += sunCol * warm * depth * 0.12 * sat(1.0 - abs(uv.x - sunx));
    if (depth < 0.6) {
      // snow on the near peaks: high parts of the ridge, broken up by noise
      float snowLine = base + amp * 0.78;
      float snow = smoothstep(snowLine, snowLine + 0.12, uv.y + 0.02 * noise(vec2(px * 14.0, fi))) * (1.0 - depth) * smoothstep(0.35, 0.9, h - base);
      rc = mix(rc, mix(vec3(0.93, 0.95, 0.97), vec3(1.0, 0.95, 0.9), warm * 0.5), sat(snow) * 0.85 * inside);
      // forest texture on the nearest ridges
      rc += (noise(vec2(px * 90.0, uv.y * 60.0)) - 0.5) * 0.045 * (1.0 - depth) * (1.0 - depth);
    }
    col = mix(col, rc, inside);
    // mist in the valley in front of this ridge
    float mistH = base - 0.04 + (1.0 - lift) * 0.06;
    float band = smoothstep(mistH + 0.22, mistH - 0.05, uv.y) * smoothstep(mistH - 0.3, mistH, uv.y);
    if (band > 0.001) {
      float mist = fbm3(vec2(px * 2.4 + t * 0.03 + fi, uv.y * 7.0 - t * 0.01)) * 0.9;
      col = mix(col, mix(vec3(0.95, 0.96, 0.96), horizonCol, 0.4), sat(band * mist * (1.0 - lift * 0.7)) * 0.9 * (0.4 + 0.6 * depth));
    }
  }
  // haze that softens everything far away, and valley fog that washes the foreground
  col = mix(col, horizonCol, 0.08 * smoothstep(-0.2, 0.5, uv.y));
  float ground = smoothstep(-0.05, -0.95, uv.y + m.y * 0.03);
  float wisps = 0.8 + 0.2 * fbm3(vec2(uv.x * 1.6 + t * 0.02, uv.y * 4.0));
  col = mix(col, mix(vec3(0.93, 0.95, 0.95), horizonCol, 0.3), sat(ground * wisps * (0.95 - lift * 0.3)));
  // soft vignette, lighter than the dark sites
  col *= 1.0 - 0.18 * pow(length(st - 0.5) * 1.2, 2.5);
  return col;
}
`;

/**
 * The same ridge through the year. One scene, four parameters set by the season switcher:
 *   u_a.x  time of day (0 dawn, 0.5 noon, 1 dusk)
 *   u_a.y  snow cover (0 bare, 1 buried)
 *   u_a.z  autumn (birch and rowan turn on the near slopes)
 *   u_a.w  night (stars and the northern lights)
 * The Shader component eases each one, so a change of season is a slow dissolve: the snow line
 * climbs the slopes, the light swings round and the sky darkens or clears.
 */
export const YEAR = /* glsl */ `
float ridge(float x, float seed, float freq) {
  float h = fbm3(vec2(x * freq + seed, seed * 0.37)) * 0.9;
  h += 0.35 * (1.0 - abs(noise(vec2(x * freq * 2.3 + seed * 1.7, seed)) * 2.0 - 1.0));
  return h;
}

vec3 render(vec2 uv, vec2 st) {
  float t = u_time;
  vec2 m = u_mouse;
  float day = sat(u_a.x);
  float snowAmt = sat(u_a.y);
  float fall = sat(u_a.z);
  float night = sat(u_a.w);
  float noon = sin(day * 3.14159);
  float warm = 1.0 - noon;

  // sky
  float sunx = mix(0.75, -0.65, day) + m.x * 0.05;
  float suny = 0.04 + noon * 0.58 - night * 0.6;
  vec3 zenith = mix(vec3(0.69, 0.78, 0.86), vec3(0.50, 0.67, 0.85), noon);
  vec3 horizonCol = mix(vec3(0.97, 0.89, 0.80), vec3(0.90, 0.94, 0.96), noon);
  horizonCol = mix(horizonCol, vec3(0.99, 0.82, 0.62), fall * 0.6);
  zenith = mix(zenith, vec3(0.56, 0.64, 0.78), fall * 0.5);
  zenith = mix(zenith, vec3(0.03, 0.07, 0.16), night);
  horizonCol = mix(horizonCol, vec3(0.24, 0.36, 0.52), night);
  float sk = pow(sat((uv.y + 0.2) * 0.9), 0.65);
  vec3 col = mix(horizonCol, zenith, sk);
  float sd = length(vec2(uv.x - sunx, (uv.y - suny) * 1.3));
  vec3 sunCol = mix(vec3(1.0, 0.70, 0.40), vec3(1.0, 0.97, 0.9), noon);
  col += sunCol * (exp(-sd * sd * 420.0) * 0.55 + exp(-sd * sd * 18.0) * 0.18 + exp(-sd * 2.4) * 0.14) * (0.75 + warm * 0.45) * (1.0 - night);

  // stars, then the lights: three curtains with a hard lower hem and a long fade upward
  if (night > 0.01) {
    vec2 sp = uv * 70.0;
    vec2 id = floor(sp);
    float h = hash(id);
    vec2 o = (vec2(hash(id + 1.3), hash(id + 7.1)) - 0.5) * 0.6;
    float star = step(0.975, h) * smoothstep(0.22, 0.0, length(fract(sp) - 0.5 - o));
    star *= 0.55 + 0.45 * sin(t * (0.8 + h * 2.5) + h * 40.0);
    col += star * night * smoothstep(-0.05, 0.5, uv.y);
    float ax = uv.x * 0.8 + 0.18 * sin(uv.y * 2.0 + t * 0.08);
    float glow = 0.0;
    for (int k = 0; k < 3; k++) {
      float fk = float(k);
      float y0 = 0.30 + fk * 0.17 + 0.13 * sin(ax * (1.5 + fk * 0.6) + t * (0.06 + fk * 0.025) + fk * 2.1) + 0.07 * fbm3(vec2(ax * 1.8 + fk * 5.0, t * 0.04));
      float d = uv.y - y0;
      float curtain = smoothstep(-0.02, 0.0, d) * exp(-max(d, 0.0) * (4.2 + fk * 1.6));
      float rays = 0.5 + 0.5 * noise(vec2(ax * 24.0 + fk * 9.0, t * 0.2));
      glow += curtain * rays * (0.95 - fk * 0.24);
    }
    vec3 aur = mix(vec3(0.22, 0.95, 0.60), vec3(0.42, 0.50, 0.95), sat(uv.y * 0.85));
    col += aur * glow * night * 0.6;
  } else {
    float cw = fbm3(vec2(uv.x * 1.1 + t * 0.012, uv.y * 3.2 + 7.0)) * smoothstep(0.1, 0.5, uv.y) * (1.0 - smoothstep(0.5, 1.1, uv.y));
    col = mix(col, vec3(0.98, 0.97, 0.96), sat(cw - 0.42) * 1.4);
  }

  // ridges, far to near
  for (int i = 5; i >= 0; i--) {
    float fi = float(i);
    float depth = fi / 5.0;
    float base = -0.62 + depth * 0.6;
    float amp = mix(0.42, 0.22, depth);
    float px = uv.x + m.x * (0.02 + (1.0 - depth) * 0.08);
    float h = base + amp * ridge(px, 11.0 + fi * 7.3, mix(1.0, 0.55, depth)) - m.y * (1.0 - depth) * 0.02;
    float inside = 1.0 - smoothstep(h - 0.003, h + 0.003, uv.y);
    if (inside > 0.0) {
      vec3 near = mix(vec3(0.07, 0.13, 0.11), vec3(0.11, 0.17, 0.15), warm * 0.3);
      // summer: greener slopes once the snow has gone
      near = mix(near, vec3(0.12, 0.23, 0.14), (1.0 - snowAmt) * (1.0 - fall) * 0.7);
      vec3 far = mix(vec3(0.56, 0.70, 0.78), horizonCol, 0.45);
      far = mix(far, vec3(0.88, 0.91, 0.95), snowAmt * 0.45 * (1.0 - night));
      vec3 rc = mix(near, far, pow(depth, 0.8));
      // autumn: stands of birch and rowan turn among the pine
      float stand = smoothstep(0.38, 0.62, fbm3(vec2(px * 5.0 + fi * 3.1, uv.y * 8.0 + fi)));
      vec3 leaf = mix(vec3(0.50, 0.22, 0.07), vec3(0.80, 0.55, 0.16), noise(vec2(px * 40.0, uv.y * 30.0 + fi)));
      rc = mix(rc, mix(leaf, far, depth * 0.75), fall * stand * (1.0 - depth * 0.6) * 0.85);
      rc += sunCol * warm * depth * 0.12 * sat(1.0 - abs(uv.x - sunx)) * (1.0 - night);
      // snow: the line drops down the slope as the cover grows
      float line = base + amp * mix(1.02, 0.02, snowAmt);
      float high = smoothstep(mix(0.35, -0.3, snowAmt), mix(0.9, 0.1, snowAmt), h - base);
      float snow = smoothstep(line, line + 0.12, uv.y + 0.03 * noise(vec2(px * 14.0, fi))) * high * mix(1.0 - depth, 1.0, snowAmt * 0.6);
      vec3 snowCol = mix(vec3(0.93, 0.95, 0.97), vec3(1.0, 0.94, 0.88), warm * 0.5 * (1.0 - night));
      // drifted snow is not flat: long soft shadows lie across it, bluer at the edges of the day
      float drift = fbm3(vec2(px * 3.2 + fi * 2.0, uv.y * 9.0 - fi));
      snowCol = mix(snowCol, snowCol * vec3(0.80, 0.86, 0.95), smoothstep(0.35, 0.75, drift) * (0.35 + warm * 0.3));
      rc = mix(rc, snowCol, sat(snow) * 0.9);
      rc += (noise(vec2(px * 90.0, uv.y * 60.0)) - 0.5) * 0.045 * (1.0 - depth) * (1.0 - depth);
      // night: everything falls to blue, the snow keeps a little of the sky
      rc = mix(rc, rc * vec3(0.20, 0.30, 0.48) + vec3(0.015, 0.03, 0.06), night * (1.0 - 0.38 * sat(snow)));
      rc += vec3(0.05, 0.16, 0.12) * sat(snow) * night * (0.25 + 0.75 * depth) * 0.5;
      col = mix(col, rc, inside);
    }
    float mistH = base - 0.04 + 0.03;
    float band = smoothstep(mistH + 0.22, mistH - 0.05, uv.y) * smoothstep(mistH - 0.3, mistH, uv.y);
    if (band > 0.001) {
      float mist = fbm3(vec2(px * 2.4 + t * 0.03 + fi, uv.y * 7.0 - t * 0.01)) * 0.9;
      vec3 mc = mix(vec3(0.95, 0.96, 0.96), horizonCol, 0.4 + night * 0.5);
      col = mix(col, mc, sat(band * mist) * (0.8 - night * 0.45) * (0.4 + 0.6 * depth));
    }
  }
  col = mix(col, horizonCol, 0.08 * smoothstep(-0.2, 0.5, uv.y));
  float ground = smoothstep(-0.25, -1.0, uv.y + m.y * 0.03);
  float wisps = 0.8 + 0.2 * fbm3(vec2(uv.x * 1.6 + t * 0.02, uv.y * 4.0));
  vec3 fog = mix(vec3(0.93, 0.95, 0.95), horizonCol, 0.3 + night * 0.65);
  col = mix(col, fog, sat(ground * wisps * 0.85));
  col *= 1.0 - (0.18 + night * 0.2) * pow(length(st - 0.5) * 1.2, 2.5);
  return col;
}
`;
