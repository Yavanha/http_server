import { json, Request, Response } from "express"
import { BadRequestError, UnautorisedError } from "../error/index.js";
import { getUserByEmail } from "../db/queries/users.js";
import { checkPasswordHash, makeJWT } from "../auth.js";
import { responseWithJSON } from "./json.js";
import { config } from "../config.js";
import { createRefreshToken } from "../db/queries/refreshTokens.js";
export const handlerLogin = async (request: Request<any, { email: string, password: string, expiresInSeconds?: number }>, response: Response) => {
  const { email, password } = request.body;
  const expiresInSeconds = 1 * 60 * 60;
  if (!email || !email.includes("@")) {
    throw new BadRequestError("Please provide a valid email!");
  }
  if (!password) {
    throw new BadRequestError("Please provide a password");
  }

  const user = await getUserByEmail(email)
  const isLoggedIn = await checkPasswordHash(password, user.hashedPassword)
  if (!isLoggedIn) {
    throw new UnautorisedError("The password is not correct, please retry");
  }
  const token = makeJWT(user.id, expiresInSeconds, config.api.secret)
  const { token: refreshToken } = await createRefreshToken(user.id)
  return responseWithJSON(response, 200, {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    token,
    refreshToken,
    isChirpyRed: user.isChirpyRed
  })
}
