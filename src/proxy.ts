import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { SESSION_COOKIE } from "./lib/auth/constants";

const intl = createMiddleware(routing);

const ADMIN_PATH = /^\/(en|fr|ar)\/admin(?:\/(.*))?$/;

export default function proxy(request: NextRequest) {
  const match = request.nextUrl.pathname.match(ADMIN_PATH);

  // Optimistic gate only: every admin page and action re-verifies the session.
  if (match && match[2] !== "login" && !request.cookies.has(SESSION_COOKIE)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${match[1]}/admin/login`;
    url.search = "";
    return NextResponse.redirect(url);
  }

  return intl(request);
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
