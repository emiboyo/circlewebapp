import { NextRequest, NextResponse } from "next/server";

function jwtSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (process.env.NODE_ENV === "production") return null;
  return "local-dev-secret";
}

function base64UrlToBytes(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

function tokenPayload(token?: string) {
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
  } catch {
    return null;
  }
}

async function verifyToken(token?: string) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const secret = jwtSecret();
  if (!secret) return null;

  try {
    const header = JSON.parse(atob(parts[0].replace(/-/g, "+").replace(/_/g, "/")));
    if (header.alg !== "HS256") return null;
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const valid = await crypto.subtle.verify("HMAC", key, base64UrlToBytes(parts[2]), new TextEncoder().encode(`${parts[0]}.${parts[1]}`));
    if (!valid) return null;
    const json = tokenPayload(token);
    if (!json?.sub) return null;
    if (typeof json.exp === "number" && json.exp * 1000 <= Date.now()) return null;
    return json;
  } catch {
    return null;
  }
}

async function tokenRoles(token?: string) {
  const json = tokenPayload(token);
  if (!json) return [];
  return Array.isArray(json.roles) ? json.roles : [];
}

function clearAndRedirect(request: NextRequest, href: string) {
  const response = NextResponse.redirect(new URL(href, request.url));
  response.cookies.delete("circle_token");
  return response;
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("circle_token")?.value;
  const pathname = request.nextUrl.pathname;
  const session = await verifyToken(token);

  if (pathname.startsWith("/app") && !session) {
    return clearAndRedirect(request, "/login");
  }

  if (pathname.startsWith("/admin") && !session) {
    return clearAndRedirect(request, "/login");
  }

  if (pathname.startsWith("/admin") && !(await tokenRoles(token)).length) {
    return NextResponse.redirect(new URL("/app/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*", "/admin/:path*"]
};
