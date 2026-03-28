import { Request, Response } from "express";
import { createUser, updateUse, updateUserAsChirpyRedMember } from "../db/queries/users.js";
import { BadRequestError, NotFoundError, UnautorisedError } from "../error/index.js";
import { responseWithJSON } from "./json.js";
import { getApiKey, getBearerToken, hashPassword, validateJWT } from "../auth.js";
import { config } from "../config.js";
import { NewUser } from "src/db/schema.js";
import { envOrThrow } from "../utils/index.js";


export const handlerCreateUser = async (reqquest: Request<any, { email: string, password: string }>, response: Response) => {
  const { email, password } = reqquest.body
  if (!email || !email.includes("@")) {
    throw new BadRequestError("Please provide a valid email!");
  }
  if (!password) {
    throw new BadRequestError("Please provide a password");
  }
  const hashedPassword = await hashPassword(password);
  const newUser = await createUser(email, hashedPassword)
  return responseWithJSON(response, 201, newUser);
}

export const handlerUpdateUser = async (request: Request<any, { email: string, password: string }>, response: Response) => {
  const accessToken = getBearerToken(request);
  const userId = validateJWT(accessToken, config.api.secret);
  const { email, password } = request.body;

  if (!email || !email.includes("@")) {
    throw new BadRequestError("Please provide a valid email!");
  }
  if (!password) {
    throw new BadRequestError("Please provide the new password");
  }

  const hashedPassword = await hashPassword(password);
  const updatedUser = await updateUse(userId, {
    email,
    hashedPassword
  })
  return responseWithJSON(response, 200, updatedUser);
}

export const handlerMakeUserChipyRedMember = async (request: Request<any, { event: "user.upgraded", data: { userId: NewUser["id"] } }>, response: Response) => {
  const apiKey = getApiKey(request);
  if (apiKey !== envOrThrow("POLKA_KEY")) {
    throw new UnautorisedError("The apikey does not correspond");
  }
  const { event, data } = request.body;
  if (event === "user.upgraded") {
    const user = await updateUserAsChirpyRedMember(data.userId);
    if (!user) {
      throw new NotFoundError("User not found!");
    }
  }
  return response.sendStatus(204)
}
