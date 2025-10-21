import { config as appConfig } from "@/config";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

type CorsConfig = {
  allowMethods: string[];
  allowHeaders: string[];
  exposeHeaders: string[];
  allowCredentials: boolean;
  allowedOrigins: string[];
};

const corsConfig: CorsConfig = {
  allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization", "Accept", "X-Requested-With"],
  exposeHeaders: [],
  allowCredentials: true,
  allowedOrigins: appConfig.apiBaseUrl
    ? appConfig.apiBaseUrl.split(",").map((origin) => origin.trim())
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

function applyCorsHeaders(request: NextRequest, response: NextResponse) {
  console.log("origin text", request.headers.get("origin"));
  const origin = resolveOrigin(request.headers.get("origin"));

  response.headers.set("Access-Control-Allow-Origin", origin);
  response.headers.set(
    "Access-Control-Allow-Methods",
    corsConfig.allowMethods.join(",")
  );
  response.headers.set(
    "Access-Control-Allow-Headers",
    corsConfig.allowHeaders.join(",")
  );

  if (corsConfig.exposeHeaders.length) {
    response.headers.set(
      "Access-Control-Expose-Headers",
      corsConfig.exposeHeaders.join(",")
    );
  }

  if (corsConfig.allowCredentials && origin !== "*") {
    response.headers.set("Access-Control-Allow-Credentials", "true");
  }

  return response;
}

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  if (request.method === "OPTIONS") {
    return applyCorsHeaders(request, new NextResponse(null, { status: 204 }));
  }

  return applyCorsHeaders(request, response);
}

export const config = {
  matcher: "/api/:path*",
};
