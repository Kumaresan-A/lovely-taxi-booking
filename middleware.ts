import { PAGE_ROUTES } from "@/lib/web/constants/router.constants";
import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";
import { config as appConfig } from "./config";

type CorsConfig = {
  allowMethods: string[];
  allowHeaders: string[];
  exposeHeaders: string[];
  allowCredentials: boolean;
  allowedOrigins: string[];
};

const corsConfig: CorsConfig = {
  allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowHeaders: [
    "Content-Type",
    "Authorization",
    "Accept",
    "X-Requested-With",
    "ngrok-skip-browser-warning",
  ],
  exposeHeaders: [],
  allowCredentials: true,
  allowedOrigins: appConfig.CORS_ALLOWED_ORIGINS
    ? appConfig.CORS_ALLOWED_ORIGINS.split(",").map((origin) => origin.trim())
    : ["*"],
};

function resolveOrigin(origin: string | null) {
  if (!origin || corsConfig.allowedOrigins.includes("*")) {
    return "*";
  }

  if (corsConfig.allowedOrigins.includes(origin)) {
    return origin;
  }

  return corsConfig.allowedOrigins[0];
}

async function applyCorsHeaders(request: NextRequest, response: NextResponse) {
  const origin = resolveOrigin(request.headers.get("origin"));

  response.headers.set("Access-Control-Allow-Origin", origin);
  response.headers.set(
    "Access-Control-Allow-Methods",
    corsConfig.allowMethods.join(","),
  );
  response.headers.set(
    "Access-Control-Allow-Headers",
    corsConfig.allowHeaders.join(","),
  );

  if (corsConfig.exposeHeaders.length) {
    response.headers.set(
      "Access-Control-Expose-Headers",
      corsConfig.exposeHeaders.join(","),
    );
  }

  if (corsConfig.allowCredentials && origin !== "*") {
    response.headers.set("Access-Control-Allow-Credentials", "true");
  }

  return response;
}

async function buildRedirectResponse(
  request: NextRequest,
  fallbackPathname: string,
) {
  const referer = request.headers.get("referer");
  const fallbackUrl = new URL(fallbackPathname, request.url);

  if (!referer) {
    return NextResponse.redirect(fallbackUrl);
  }

  try {
    const refererUrl = new URL(referer);
    const isSameOrigin = refererUrl.origin === request.nextUrl.origin;
    const isSamePath = refererUrl.pathname === request.nextUrl.pathname;

    if (isSameOrigin && !isSamePath) {
      return NextResponse.redirect(refererUrl);
    }
  } catch {
    // ignore parsing errors and fallback
  }

  return NextResponse.redirect(fallbackUrl);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isApiRoute = pathname.startsWith("/api");

  if (isApiRoute) {
    if (request.method === "OPTIONS") {
      return applyCorsHeaders(request, new NextResponse(null, { status: 204 }));
    }

    return applyCorsHeaders(request, NextResponse.next());
  }

  const authOnlyPages = [
    PAGE_ROUTES.LOGIN,
    PAGE_ROUTES.REGISTER,
    PAGE_ROUTES.FORGOT_PASSWORD,
  ];

  if (authOnlyPages.includes(pathname)) {
    const token = await getToken({
      req: request,
      secret: appConfig.nextAuthSecret,
    });

    if (token) {
      return buildRedirectResponse(request, PAGE_ROUTES.HOME);
    }
  }

  // Protect all (dashboard) group routes
  const protectedRoutes = [
    PAGE_ROUTES.DASHBOARD,
    PAGE_ROUTES.AUTH.BOOKINGS,
    PAGE_ROUTES.AUTH.SETTINGS,
    PAGE_ROUTES.AUTH.USERS,
    PAGE_ROUTES.AUTH.DRIVER_LIST,
    PAGE_ROUTES.AUTH.PROFILE,
    PAGE_ROUTES.AUTH.VEHICLES,
  ];

  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    const token = await getToken({
      req: request,
      secret: appConfig.nextAuthSecret,
    });

    if (!token) {
      const loginUrl = new URL(PAGE_ROUTES.LOGIN, request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/api/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/dashboard/:path*",
    "/bookings/:path*",
    "/settings/:path*",
    "/users/:path*",
    "/drivers-list/:path*",
    "/profile/:path*",
    "/vehicles/:path*",
  ],
};
