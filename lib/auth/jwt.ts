import jwt, { type SignOptions } from "jsonwebtoken";
import type { AuthTokenPayload } from "./types";

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRETがありません");
  }
  return secret;
}

const DEFAULT_EXPIRES_IN = "7d";

// JWT文字列を返す関数
export function signToken(
  payload: AuthTokenPayload,
  expiresIn: SignOptions["expiresIn"] = DEFAULT_EXPIRES_IN,
): string {
  return jwt.sign(payload, getJwtSecret(), { expiresIn });
}

// verifyメソッドはデコードされたpayloadを返す
export function verifyToken(token: string): AuthTokenPayload {
  const decoded = jwt.verify(token, getJwtSecret());

  if (typeof decoded === "string") {
    throw new Error("トークンのペイロードが不正です");
  }

  const { userId, username } = decoded;

  if (typeof userId !== "string" || typeof username !== "string") {
    throw new Error("トークンのペイロードが不正です");
  }
  return { userId, username };
}
