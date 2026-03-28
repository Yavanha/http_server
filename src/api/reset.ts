import { Response, Request } from "express";
import { config } from "../config.js";
import { ForbiddenError } from "../error/index.js";
import { flushUsers } from "../db/queries/users.js";

export const handlerReset = async (_request: Request, response: Response) => {
  if (config.api.platform !== "dev") {
    throw new ForbiddenError(`Cannot flush users on ${config.api.platform} mode`);
  }
  await flushUsers()
  return response.sendStatus(200)
}
