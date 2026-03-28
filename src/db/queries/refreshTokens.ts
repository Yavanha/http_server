import { refreshTokens } from "../schema.js";
import { db } from "../index.js";
import { makeRefreshToken } from "../../auth.js";
import { eq } from "drizzle-orm"

export async function getRefreshToken(refreshToken: string) {
  const [result] = await db.select().from(refreshTokens).where(
    eq(refreshTokens.token, refreshToken)
  )
  return result;
}
export async function createRefreshToken(userId: string) {
  const refreshToken = makeRefreshToken()
  const expiresAt = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000);
  const [result] = await db.insert(refreshTokens).values({
    token: refreshToken,
    userId,
    revokedAt: null,
    expiresAt
  }).returning()
  return result;
}

export async function revokeToken(refreshToken: string) {
  await db.update(refreshTokens).set({
    revokedAt: new Date(),
  }).where(eq(refreshTokens.token, refreshToken));
}
