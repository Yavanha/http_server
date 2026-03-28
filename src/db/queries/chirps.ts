import { db } from "../index.js";
import { chirps, NewChirp } from "../schema.js";
import { asc, eq, desc } from "drizzle-orm"

export const getChirps = async (sort?: "asc" | "desc") => {
  return await db.select()
    .from(chirps)
    .orderBy(sort === "desc"
      ? desc(chirps.createdAt)
      : asc(chirps.createdAt));
}



export const getChirp = async (chirpId: string) => {
  const [result] = await db.select().from(chirps).where(eq(chirps.id, chirpId))
  return result;
}

export const getChirpByAuthor = async (authorId: string) => {
  const result = await db.select().from(chirps).where(eq(chirps.userId, authorId))
  return result;
}
export const createChirp = async ({ body, userId }: Pick<NewChirp, "body" | "userId">) => {
  const [result] = await db.insert(chirps).values({
    body,
    userId
  }).returning();
  return result;
}

export async function flushChirps() {
  await db.delete(chirps);
}

export async function deleteChirp(chirpId: string) {
  await db.delete(chirps).where(eq(chirps.id, chirpId))
}

