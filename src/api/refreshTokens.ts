import { Request, Response } from "express";
import { getBearerToken, makeJWT } from "../auth.js";
import { getRefreshToken, revokeToken } from "../db/queries/refreshTokens.js";
import { UnautorisedError } from "../error/index.js";
import { config } from "../config.js";
import { responseWithJSON } from "./json.js";

export async function handlerRefreshToken(request: Request, response: Response) {
  const headerRefreshToken = getBearerToken(request)
  const refreshToken = await getRefreshToken(headerRefreshToken);
  if (!refreshToken) {
    throw new UnautorisedError("invalid token")
  }
  const { userId, expiresAt, revokedAt } = refreshToken;
  if (revokedAt) {
    throw new UnautorisedError("the token has been revoked");
  }
  if (expiresAt.getTime() < Date.now()) {
    throw new UnautorisedError("the token has expired");
  }
  const accesToken = makeJWT(userId, 60 * 60 * 1, config.api.secret)
  return responseWithJSON(response, 200, {
    token: accesToken
  })

}

export async function handlerRevokeToken(request: Request, response: Response) {
  const headerRefreshToken = getBearerToken(request);
  await revokeToken(headerRefreshToken);
  response.sendStatus(204);
}
