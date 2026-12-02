import { NextResponse, type NextRequest } from "next/server";

/** demo subdomain → route. brightsmile.example.com/... is served from /brightsmile/... */
const SITES = new Set([
  "brightsmile", "northgate", "harlow", "forge", "olive-ember",
  "keystone", "orbit", "maison-lune", "alder-house", "cabinet-moreau",
]);

export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const sub = host.split(".")[0];
  if (!SITES.has(sub)) return NextResponse.next();
  const url = request.nextUrl.clone();
  if (url.pathname.startsWith(`/${sub}`)) return NextResponse.next();
  url.pathname = `/${sub}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/|apps/|img/|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|avif|woff2?|js|css|map|ttf|ico|json|txt|xml)$).*)"],
};
