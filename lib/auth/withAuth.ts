import { NextResponse } from "next/server";
import { verifyToken } from "./jwt";
import type { AuthTokenPayload } from "./types";

export class UnauthorizedError extends Error {
  constructor(message = "認証が必要です") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export function getBearerToken(request: Request): string | null {
  const authHeader = request.headers.get("authorization");

  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.slice("Bearer ".length).trim();
  return token.length > 0 ? token : null;
}

export function requireAuth(request: Request): AuthTokenPayload {
  const token = getBearerToken(request);

  if (!token) {
    throw new UnauthorizedError("認証が必要です");
  }

  try {
    return verifyToken(token);
  } catch {
    throw new UnauthorizedError(
      "認証トークンが無効、または有効期限が切れています",
    );
  }
}

type RouteContext = {
  params: Promise<Record<string, string>>;
};

type AuthenticatedHandler = (
  request: Request,
  context: RouteContext,
  user: AuthTokenPayload,
) => Promise<Response> | Response;

export function withAuth(handler: AuthenticatedHandler) {
  return async (request: Request, context: RouteContext) => {
    try {
      const user = requireAuth(request);
      return await handler(request, context, user);
    } catch (error) {
      if (error instanceof UnauthorizedError) {
        return NextResponse.json({ message: error.message }, { status: 401 });
      }
      throw error;
    }
  };
}
