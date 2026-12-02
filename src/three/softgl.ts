/**
 * Decides, once, whether the 3D scenes should run. Without a GPU, WebGL falls back to a software
 * rasteriser (SwiftShader, llvmpipe) where building a scene can freeze the page for seconds.
 * Headless test tools such as PageSpeed Insights run that way too. In that case the page shows
 * still images instead and never downloads three.js. Kept free of three.js imports on purpose.
 */
let cached: boolean | null = null;

export function shouldUseStillScenes(): boolean {
  if (cached !== null) return cached;
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return (cached = true);
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    cached = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch {
    cached = true;
  }
  return cached;
}
