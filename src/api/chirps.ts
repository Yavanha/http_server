import { Request, Response } from "express";
import { responseWithJSON } from "./json.js";
import { BadRequestError, ForbiddenError, NotFoundError } from "../error/index.js";
import { createChirp, deleteChirp, getChirp, getChirpByAuthor, getChirps } from "../db/queries/chirps.js";
import { getBearerToken, validateJWT } from "../auth.js";
import { config } from "../config.js";

export const handlerCreateChirp = async (request: Request<any, { body: string }>, response: Response) => {
  const { body } = request.body;
  if (!body) {
    throw new BadRequestError("Chirp's content body cannot be empty");
  }

  const cleanedToken = getBearerToken(request);
  const userId = validateJWT(cleanedToken, config.api.secret);

  const newChirp = await createChirp({
    body,
    userId
  })
  return responseWithJSON(response, 201, newChirp);
}

export const handlerChirps = async (request: Request, response: Response) => {
  const { authorId, sort } = request.query as { authorId: string, sort: "asc" | "desc" };
  if (authorId) {
    const chirp = await getChirpByAuthor(authorId);
    if (!chirp) {
      throw new NotFoundError("Chirp: Page not found");
    }
    return responseWithJSON(response, 200, chirp);
  }
  const chirps = await getChirps(sort)
  console.log("handler chirps")
  return responseWithJSON(response, 200, chirps);

}

export const handlerChirp = async (request: Request<{ chirpId: string }>, response: Response) => {
  const { chirpId } = request.params
  if (!chirpId) {
    throw new BadRequestError("Must provide an id to fetch a chirp");
  }
  const chirp = await getChirp(chirpId)
  if (!chirp) {
    throw new NotFoundError("Chirp: Page not found");
  }
  return responseWithJSON(response, 200, chirp);
}

export const handlerDelete = async (request: Request<{ chirpId: string }>, response: Response) => {
  const { chirpId } = request.params
  if (!chirpId) {
    throw new BadRequestError("Must provide an id to fetch a chirp");
  }
  const accessToken = getBearerToken(request);
  const userId = validateJWT(accessToken, config.api.secret);
  const chirp = await getChirp(chirpId)
  if (!chirp) {
    throw new NotFoundError("Chirp: Page not found");
  }
  if (chirp.userId !== userId) {
    throw new ForbiddenError("Chirp must deleted by its owner");
  }

  await deleteChirp(chirp.id);
  return response.sendStatus(204);
}
