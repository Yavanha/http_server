import { config } from "../config.js";
import { Request, Response, NextFunction } from "express";
import { responseWithError } from "./json.js";
import { BadRequestError, ForbiddenError, NotFoundError, UnautorisedError } from "../error/index.js";

export const middlewareLogResponses = (request: Request, response: Response, next: NextFunction) => {
  response.on("finish", () => {
    if (!(response.statusCode >= 200 && response.statusCode <= 299)) {
      //[NON-OK] <http_method> <url> - Status: <status_code>
      const log = `[NON-OK] ${request.method} - ${request.url} Status: ${response.statusCode}`;
      console.log(log);
    }
  });
  next()
}

export const middlewareMetricsInc = (_request: Request, _response: Response, next: NextFunction) => {
  config.api.fileserverHits++
  next();
}

export const middlewareError = (error: Error, _request: Request, response: Response, next: NextFunction) => {
  let status = 500;
  let errorMessage = "Something went wrong on our end"
  if (error instanceof BadRequestError) {
    status = 400;
  }
  if (error instanceof UnautorisedError) {
    status = 401
  }

  if (error instanceof ForbiddenError) {
    status = 403
  }

  if (error instanceof NotFoundError) {
    status = 404;
  }
  errorMessage = status !== 500 ? error.message : errorMessage;
  responseWithError(response, status, errorMessage);
  next()
}
