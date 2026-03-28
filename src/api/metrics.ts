import { Request, Response } from "express";
import { config } from "../config.js";

export const handlerMetrics = (_request: Request, response: Response) => {
  const { fileserverHits } = config.api;
  response.set("Content-Type", "text/html; charset=utf-8")
  response.send(`<html>
  <body>
    <h1>Welcome, Chirpy Admin</h1>
    <p>Chirpy has been visited ${fileserverHits} times!</p>
  </body>
</html>`)
}
