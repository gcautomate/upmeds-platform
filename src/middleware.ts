import { NextRequest, NextResponse } from "next/server";
import { tenantSlugFromHost } from "@/lib/tenants";

export function middleware(req: NextRequest) {
  // explicit demo/preview override: ?store=<slug>
  const query = req.nextUrl.searchParams.get("store");
  const slug = query ?? tenantSlugFromHost(req.headers.get("host") ?? "");
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-tenant", slug);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:jpg|jpeg|png|svg|webp|mp4|ico)).*)"],
};
