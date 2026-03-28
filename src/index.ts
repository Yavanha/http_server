import express from "express";
import { middlewareError, middlewareLogResponses, middlewareMetricsInc } from "./api/middleware.js";
import { handlerCreateUser, handlerMetrics, handlerReadiness, handlerReset, handlerCreateChirp, handlerChirps, handlerChirp, handlerLogin, handlerRefreshToken, handlerRevokeToken, handlerUpdateUser, handlerDelete, handlerMakeUserChipyRedMember } from "./api/index.js";
import postgres from "postgres";
import { config } from "./config.js";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";


console.log("Running migrations...")
const migrationClient = postgres(config.db.url, { max: 1 })
await migrate(drizzle(migrationClient), config.db.migrationConfig)
console.log("Migrations done!")
const app = express()

app.use(express.json());
app.use(middlewareLogResponses);
app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.get("/admin/metrics", (req, res, next) => {
  Promise.resolve(handlerMetrics(req, res)).catch(next);
});
app.post("/admin/reset", (req, res, next) => {
  Promise.resolve(handlerReset(req, res)).catch(next);
})

app.get("/api/healthz", (req, res, next) => {
  Promise.resolve(handlerReadiness(req, res)).catch(next);
});


app.get("/api/chirps", (req, res, next) => {
  Promise.resolve(handlerChirps(req, res)).catch(next);
})
app.post("/api/chirps", (req, res, next) => {
  Promise.resolve(handlerCreateChirp(req, res)).catch(next);
})
app.get("/api/chirps/:chirpId", (req, res, next) => {
  Promise.resolve(handlerChirp(req, res)).catch(next);
})
app.delete("/api/chirps/:chirpId", (req, res, next) => {
  Promise.resolve(handlerDelete(req, res)).catch(next);
})

//login
app.post("/api/login", (req, res, next) => {
  Promise.resolve(handlerLogin(req, res)).catch(next);
})
//register
app.post("/api/users", (req, res, next) => {
  Promise.resolve(handlerCreateUser(req, res)).catch(next);
})
//update user
app.put("/api/users", (req, res, next) => {
  Promise.resolve(handlerUpdateUser(req, res)).catch(next);
})

app.post("/api/refresh", (req, res, next) => {
  Promise.resolve(handlerRefreshToken(req, res)).catch(next);
})

app.post("/api/revoke", (req, res, next) => {
  Promise.resolve(handlerRevokeToken(req, res)).catch(next);
})

// webhooks

app.post("/api/polka/webhooks", (req, res, next) => {
  Promise.resolve(handlerMakeUserChipyRedMember(req, res)).catch(next);
})
app.use(middlewareError);

app.listen(config.api.port, () => {
  console.log(`Server is running at http://localhost:${config.api.port}`);
});
