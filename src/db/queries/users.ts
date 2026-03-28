import { UnautorisedError } from "../../error/index.js";
import { db } from "../index.js";
import { NewUser, users } from "../schema.js";
import { eq } from "drizzle-orm";

type UserResponse = Omit<NewUser, "hashedPassword">

export async function createUser(email: string, hashedPassword: string): Promise<UserResponse> {
  const [{
    email: returnedEmail,
    createdAt,
    updatedAt,
    id,
    isChirpyRed
  }] = await db.insert(users).values({
    email,
    hashedPassword
  }).onConflictDoNothing().returning();

  return {
    isChirpyRed,
    email: returnedEmail,
    createdAt,
    updatedAt,
    id
  };
}

export async function updateUse(userId: string, data: Partial<NewUser>) {
  const [result] = await db.update(users).set(data).where(eq(users.id, userId)).returning();
  return result;
}

export async function getUserByEmail(email: string) {
  const [result] = await db.select().from(users).where(eq(users.email, email));
  if (!result) {
    throw new UnautorisedError(`No user with the email ${email}`)
  }
  return result;
}

export async function flushUsers() {
  await db.delete(users);
}

export async function updateUserAsChirpyRedMember(userId: string) {
  const [result] = await db.update(users)
    .set({
      isChirpyRed: true
    })
    .where(eq(users.id, userId)).returning()
  return result;
}
