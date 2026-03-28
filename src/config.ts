import { envOrThrow } from "./utils/index.js";

import { MigrationConfig } from "drizzle-orm/migrator";

type DBConfig = {
  url: string,
  migrationConfig: MigrationConfig
}
type APIConfig = {
  fileserverHits: number;
  platform: string,
  port: number;
  secret: string
}

type Config = {
  api: APIConfig,
  db: DBConfig
}
process.loadEnvFile();

export const migrationConfig: MigrationConfig = {
  migrationsFolder: "./src/db/migrations"
}

export const config: Config = {

  api: {
    secret: envOrThrow("SECRET"),
    fileserverHits: 0,
    platform: envOrThrow("PLATFORM"),
    port: Number(envOrThrow("PORT"))
  },
  db: {
    url: envOrThrow("DB_URL"),
    migrationConfig: migrationConfig
  }
}
