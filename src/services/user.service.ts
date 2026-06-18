import { ConflictError } from "@/utils/errors/index.js";
import { users } from "../data/users.js";
import { CreateUserType } from "../validators/user.validator.js";
import { User } from "../types/user.type.js";

// Example usage
export const getUsers = async (): Promise<User[]> => {
  return users;
};

export const createUser = async (user: CreateUserType): Promise<User> => {
  const existingUser = users.find((u) => u.email === user.email);
  if (existingUser) throw new ConflictError("User already exists");

  const newUser: User = {
    id: users.length + 1,
    ...user,
  };

  return newUser;
};
