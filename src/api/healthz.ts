import { Request, Response } from "express";

export const handlerReadiness = (_request: Request, response: Response) => {
  response.set("Content-Type", "text/plain;charset=utf-8");
  response.send("OK")

}
