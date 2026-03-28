import { vi, describe, it, expect, beforeAll } from "vitest"
import { Request } from "express"
import { checkPasswordHash, getBearerToken, hashPassword, makeJWT, validateJWT } from "./auth.js"
import { NewUser } from "./db/schema.js"
import { UnautorisedError } from "./error/index.js"


describe("Password hashing", () => {
  const password1 = "firstpassword1"
  const password2 = "secondpassword2"
  let hash1: string;
  let hash2: string;
  let user1: Pick<NewUser, "id" | "email" | "hashedPassword">
  let user2: Pick<NewUser, "id" | "email" | "hashedPassword">
  let jwtUser1: string;
  let jwtUser2: string;
  let bearerJWT1: string;
  beforeAll(async () => {
    hash1 = await hashPassword(password1)
    hash2 = await hashPassword(password2)
    user1 = {
      id: "1",
      hashedPassword: hash1,
      email: "user1@test"
    }
    user2 = {
      id: "2",
      hashedPassword: hash2,
      email: "user2@test"
    }

    jwtUser1 = makeJWT(user1.id, 5000, user1.hashedPassword)
    jwtUser2 = makeJWT(user2.id, 5000, user2.hashedPassword)
    bearerJWT1 = `Bearer ${jwtUser1}`
  })


  it("should return true for the correct password", async () => {
    const result = await checkPasswordHash(password1, hash1);
    expect(result).toBe(true);
  })

  it("should be the correct token", () => {
    const result = validateJWT(jwtUser1, user1.hashedPassword);
    expect(result).toBe(user1.id);
  })

  it("should get the token without Bearer prefix", () => {
    const headers: Record<string, string> = {
      "Authorization": bearerJWT1
    }
    const request = {
      get: (name: string) => headers[name]
    } as Request

    const spy = vi.spyOn(request, 'get');
    const token = getBearerToken(request);
    expect(spy).toHaveBeenCalled();
    expect(token).toBe(jwtUser1)
  })

  it("should should throw an error the token is not present", () => {
    const headers: Record<string, string> = {
    }
    const request = {
      get: (name: string) => headers[name]
    } as Request

    const spy = vi.spyOn(request, 'get');
    expect(() => getBearerToken(request)).toThrow(
      new UnautorisedError("Please login first")
    )
    expect(spy).toHaveBeenCalled();
  })
});
