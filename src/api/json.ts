import { Response } from "express"

export const responseWithError = (response: Response, status: number, message: string) => {
  responseWithJSON(response, status, {
    error: message
  })
}
export const responseWithJSON = (response: Response, status: number, payload: any) => {

  response.header("Content-Type", "application/json");
  response.status(status).json(payload);
}
