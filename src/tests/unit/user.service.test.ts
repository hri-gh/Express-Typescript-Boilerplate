import { describe, it, expect } from "vitest";
import { createUser, getUsers } from "@/services/user.service.js";
import { ConflictError } from "@/utils/errors/index.js";

describe("userService", () => {
  describe("createUser", () => {
    it("creates a user with the given name, email, and password", async () => {
      const newUser = await createUser({
        name: "Alice",
        email: `alice-${Date.now()}@example.com`, // unique per run
        password: "password123",
      });

      expect(newUser).toMatchObject({
        name: "Alice",
        email: expect.stringContaining("alice-"),
      });
      expect(newUser.id).toBeTypeOf("number");
    });

    it("throws ConflictError when email already exists", async () => {
      const email = `bob-${Date.now()}@example.com`;

      await createUser({ name: "Bob", email, password: "password123" });

      // Second attempt with same email should throw
      await expect(
        createUser({ name: "Bob Again", email, password: "password123" }),
      ).rejects.toThrow(ConflictError);
    });
  });

  describe("getUsers", () => {
    it("returns an array", async () => {
      const result = await getUsers();
      expect(Array.isArray(result)).toBe(true);
    });
  });
});
