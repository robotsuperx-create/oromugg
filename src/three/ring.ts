import * as THREE from "three";
import { isSoftwareGL } from "./gpu";

/**
 * The screening room: every project on a curved screen, arranged in a ring around the viewer.
 * Based on the cylindrical gallery idea from 21st.dev (mengto/gallery), turned inside out so the
 * visitor stands in the middle like an IMAX audience. `setPosition(i)` rotates the ring; values
 * between integers are allowed so scroll can drive it continuously.
 */
const VERT = /* glsl */ `
varying vec2 vUv; varying float vFog;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vFog = smoothstep(4.0, 26.0, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */ `
uniform sampler2D uMap; uniform float uLit; uniform float uLoaded; uniform float uTime; uniform float uReflect; uniform vec3 uTint;
varying vec2 vUv; varying float vFog;
void main() {
  vec2 uv = vUv;
  if (uReflect > 0.5) uv.y = 1.0 - uv.y;
  vec3 col = mix(vec3(0.05, 0.07, 0.12), texture2D(uMap, uv).rgb, uLoaded);
  // projector falloff and a lit border that glows on the active screen
  float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
  float rim = smoothstep(0.02, 0.0, edge);
  col *= 0.35 + 0.65 * uLit;
  col += uTint * rim * (0.25 + 0.75 * uLit);
  col *= 1.0 - vFog * 0.75;
  float a = 1.0;
  if (uReflect > 0.5) { a = (1.0 - vUv.y) * 0.22 * (0.4 + 0.6 * uLit); a *= a * 4.0; }
  gl_FragColor = vec4(col, a);
}`;

export type RingItem = { poster: string; tint: [number, number, number] };
export type RingHandle = {
  setPosition: (p: number) => void;
  setHighlight: (on: boolean[]) => void;
  dispose: () => void;
};

export function mountRing(canvas: HTMLCanvasElement, items: RingItem[]): RingHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  const lite = isSoftwareGL(renderer);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);

  const N = items.length;
  const R = 13;
  const STEP = (Math.PI * 2) / N;
  const WIDTH = STEP * 0.86;
  const H = (R * WIDTH) / 1.6; // 16:10 posters
  const SEG = 28;

  function panelGeo(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    const p: number[] = [], uv: number[] = [], idx: number[] = [];
    for (let j = 0; j <= SEG; j++) {
      const a = -WIDTH / 2 + (j / SEG) * WIDTH;
      const x = Math.sin(a) * R, z = -Math.cos(a) * R;
      p.push(x, H / 2, z, x, -H / 2, z);
      uv.push(j / SEG, 1, j / SEG, 0);
      if (j < SEG) {
        const k = j * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    return g;
  }
  const geo = panelGeo();

  const ring = new THREE.Group();
  scene.add(ring);
  const loader = new THREE.TextureLoader();
  const mats: THREE.ShaderMaterial[] = [];
  const lit = new Float32Array(N).fill(1);
  const target = new Float32Array(N).fill(1);
  const textures: THREE.Texture[] = [];

  items.forEach((it, i) => {
    const uniforms = {
      uMap: { value: null as THREE.Texture | null },
      uLit: { value: 0.4 },
      uLoaded: { value: 0 },
      uTime: { value: 0 },
      uReflect: { value: 0 },
      uTint: { value: new THREE.Color(...it.tint) },
    };
    const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, side: THREE.DoubleSide, transparent: true, depthWrite: true });
    const rm = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...uniforms, uReflect: { value: 1 } }, side: THREE.DoubleSide, transparent: true, depthWrite: false });
    mats.push(m, rm);
    const holder = new THREE.Group();
    holder.rotation.y = -i * STEP;
    const screen = new THREE.Mesh(geo, m);
    const reflection = new THREE.Mesh(geo, rm);
    reflection.position.y = -H - 0.18;
    holder.add(screen, reflection);
    ring.add(holder);
    loader.load(it.poster, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      textures.push(t);
      uniforms.uMap.value = t;
      uniforms.uLoaded.value = 1;
      (rm.uniforms.uMap as { value: THREE.Texture | null }).value = t;
      (rm.uniforms.uLoaded as { value: number }).value = 1;
    });
  });

  let pos = 0;
  let want = 0;
  let mx = 0, cmx = 0;
  const onMove = (e: PointerEvent) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  function resize() {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the front screen a similar size on narrow screens by stepping closer
    const narrow = w / h < 1;
    camera.fov = narrow ? 64 : 40;
    camera.position.set(0, 0.35, narrow ? -R * 0.5 : -R * 0.42);
    camera.lookAt(0, -0.1, -R);
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);

  let frame = 0;
  let drawnOnce = false;
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (!visible) return;
    const moving = Math.abs(want - pos) > 0.0005 || Math.abs(mx - cmx) > 0.0005;
    pos += (want - pos) * (reduce || lite ? 1 : 0.085);
    cmx += (mx - cmx) * (lite ? 1 : 0.05);
    ring.rotation.y = pos * STEP + cmx * 0.05;
    ring.position.y = reduce || lite ? 0 : Math.sin(now / 2400) * 0.06;
    let change = 0;
    for (let i = 0; i < N; i++) {
      // distance from the front, wrapped around the ring
      const d = Math.abs(((i - pos) % N + N + N / 2) % N - N / 2);
      const l = Math.max(0, 1 - d * 0.7) * target[i] + 0.0;
      const next = lite ? Math.max(l, 0.12 * target[i]) : lit[i] + (Math.max(l, 0.12 * target[i]) - lit[i]) * 0.12;
      change = Math.max(change, Math.abs(next - lit[i]));
      lit[i] = next;
      mats[i * 2].uniforms.uLit.value = lit[i];
      mats[i * 2 + 1].uniforms.uLit.value = lit[i];
    }
    // light mode: draw only when the ring actually moved or a poster changed brightness
    if (lite && !moving && change < 0.001 && drawnOnce) return;
    drawnOnce = true;
    renderer.render(scene, camera);
  }
  frame = requestAnimationFrame(tick);

  return {
    setPosition(p) {
      want = p;
    },
    setHighlight(on) {
      on.forEach((v, i) => (target[i] = v ? 1 : 0.25));
    },
    dispose() {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      mats.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
