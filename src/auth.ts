import *  as argon2 from "argon2"
import jwt, { JwtPayload } from "jsonwebtoken";
import { Request } from "express";
import { UnautorisedError } from "./error/index.js";
import crypto from "node:crypto";

type Payload = Pick<JwtPayload, "iss" | "sub" | "iat" | "exp">;

export const hashPassword = (password: string): Promise<string> => {
  return argon2.hash(password)
}

export const checkPasswordHash = (password: string, hash: string): Promise<boolean> => {
  return argon2.verify(hash, password);
}

export const makeJWT = (userId: string, expiresIn: number, secret: string): string => {
  const iat = Math.floor(Date.now() / 1000);
  const payload: Payload = {
    iss: "chirpy",
    sub: userId,
    iat,
    exp: iat + expiresIn
  }

  return jwt.sign(payload, secret);
}

export function validateJWT(tokenString: string, secret: string) {

  try {
    const { sub } = jwt.verify(tokenString, secret);
    if (typeof sub !== "string") {
      throw new UnautorisedError("Not user associated to the token");
    }
    return sub;
  } catch {
    throw new UnautorisedError("expired or invalid token");
  }


}

export function getBearerToken(request: Request): string {
  const token = request.get("Authorization");
  if (!token) {
    throw new UnautorisedError("Please login first");
  }
  const cleanedToken = token.split("Bearer ")[1]
  return cleanedToken;
}


export function makeRefreshToken(): string {
  const refreshToken = crypto.randomBytes(32).toString("hex");
  return refreshToken;
}

export function getApiKey(request: Request) {
  const authorizationHeader = request.get("Authorization");
  if (!authorizationHeader) {
    throw new UnautorisedError("Please provide a api key");
  }
  const apiKey = authorizationHeader.split("ApiKey ")[1];
  return apiKey;
}
