import type * as THREE from "three";

/**
 * True when WebGL runs on a software rasteriser (no GPU): SwiftShader, llvmpipe, Microsoft Basic Render.
 * That is what headless testers such as PageSpeed Insights use, and what some low-end machines fall back to.
 * Scenes switch to a light mode there: they draw only when something changes, instead of every frame.
 */
export function isSoftwareGL(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch {
    return false;
  }
}
