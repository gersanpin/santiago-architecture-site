import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { isBlockedPublicPath } from "./lib/blocked-public-paths";
import { getWrongLocaleRedirect } from "./lib/wrong-locale-redirect";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  if (isBlockedPublicPath(request.nextUrl.pathname)) {
    return new NextResponse(null, { status: 404 });
  }
  const redirectTo = getWrongLocaleRedirect(request.nextUrl.pathname);
  if (redirectTo) {
    const url = request.nextUrl.clone();
    url.pathname = redirectTo;
    return NextResponse.redirect(url, 301);
  }
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/",
    "/(en|es)/:path*",
    "/((?!api|_next|_vercel|.*\\..*).*)",
    "/projects/:path*/README.md",
    "/(en|es)/projects/:path*/README.md",
    "/:file((?:vercel|window|globe|next|file)\\.svg)",
  ],
};
