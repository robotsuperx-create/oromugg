"use client";
import { useEffect, useRef } from "react";
import { POSTAMBLE, PREAMBLE } from "./glsl";

type Props = {
  /** GLSL that defines `vec3 render(vec2 uv, vec2 st)` (see glsl.ts). */
  frag: string;
  /** Four free parameters, available as u_a. */
  params?: [number, number, number, number];
  /** Upper bound on the device pixel ratio used for the canvas. */
  dpr?: number;
  /** Render scale: 0.75 draws at three quarters of the size and lets the browser upscale (for heavy scenes). */
  scale?: number;
  /** Time multiplier. */
  speed?: number;
  /** Time shown as a single still frame when the visitor prefers reduced motion. */
  still?: number;
  className?: string;
};

/**
 * A full-bleed WebGL2 scene. Draws one fullscreen triangle with the site's fragment shader,
 * eases the pointer into u_mouse, passes the page scroll as u_scroll, pauses while off screen
 * or in a hidden tab, renders one still frame under prefers-reduced-motion and stays transparent
 * (so the CSS background shows) when WebGL is unavailable.
 */
export function Shader({ frag, params = [0, 0, 0, 0], dpr = 1.5, scale = 1, speed = 1, still = 12, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef(params);
  paramsRef.current = params;
  // under reduced motion there is no loop, so a change of params repaints the still frame
  const repaint = useRef<() => void>(() => {});
  const key = params.join(",");
  useEffect(() => { void key; repaint.current(); }, [key]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
    if (!gl) { canvas.setAttribute("data-fallback", ""); return; }

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let program: WebGLProgram | null = null;
    let loc: Record<string, WebGLUniformLocation | null> = {};
    let raf = 0;
    let visible = true;
    let lost = false;
    const start = performance.now();
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    // params ease toward their target so a change (a story step, a colour) glides instead of cutting
    const pcur = [...paramsRef.current];

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(s);
        gl.deleteShader(s);
        throw new Error(`shader: ${log}`);
      }
      return s;
    };

    const setup = () => {
      const vs = compile(gl.VERTEX_SHADER, `#version 300 es\nvoid main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`);
      const fs = compile(gl.FRAGMENT_SHADER, PREAMBLE + frag + POSTAMBLE);
      program = gl.createProgram()!;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`program: ${gl.getProgramInfoLog(program)}`);
      gl.useProgram(program);
      loc = {
        res: gl.getUniformLocation(program, "u_res"),
        time: gl.getUniformLocation(program, "u_time"),
        mouse: gl.getUniformLocation(program, "u_mouse"),
        scroll: gl.getUniformLocation(program, "u_scroll"),
        a: gl.getUniformLocation(program, "u_a"),
      };
    };

    const resize = () => {
      const r = Math.min(dpr, window.devicePixelRatio || 1) * scale;
      const w = Math.max(1, Math.round(canvas.clientWidth * r));
      const h = Math.max(1, Math.round(canvas.clientHeight * r));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (t: number) => {
      if (!program || lost) return;
      resize();
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      const target = paramsRef.current;
      for (let i = 0; i < 4; i++) pcur[i] = reduce ? target[i] : pcur[i] + (target[i] - pcur[i]) * 0.045;
      const [a, b, c, d] = pcur;
      gl.uniform2f(loc.res, canvas.width, canvas.height);
      gl.uniform1f(loc.time, t);
      gl.uniform2f(loc.mouse, mouse.x, mouse.y);
      gl.uniform1f(loc.scroll, window.scrollY / Math.max(1, window.innerHeight));
      gl.uniform4f(loc.a, a, b, c, d);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      draw(((now - start) / 1000) * speed);
      raf = requestAnimationFrame(loop);
    };
    const wake = () => { if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop); };

    try { setup(); } catch (e) { console.warn(e); canvas.setAttribute("data-fallback", ""); return; }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); else { cancelAnimationFrame(raf); raf = 0; } }, { rootMargin: "80px" });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { if (reduce) draw(still); else wake(); });
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => { if (e.pointerType === "touch") return; mouse.tx = (e.clientX / window.innerWidth) * 2 - 1; mouse.ty = 1 - (e.clientY / window.innerHeight) * 2; };
    const onVis = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake(); };
    const onLost = (e: Event) => { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; };
    const onRestored = () => { lost = false; try { setup(); } catch { return; } wake(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    repaint.current = () => { if (reduce) draw(still); };
    if (reduce) draw(still); else wake();

    return () => {
      repaint.current = () => {};
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      if (program) gl.deleteProgram(program);
      program = null;
    };
  }, [frag, dpr, scale, speed, still]);

  return <canvas ref={ref} className={`cn-canvas ${className}`} aria-hidden="true" />;
}
