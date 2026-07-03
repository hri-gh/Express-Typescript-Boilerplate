import { ConflictError } from "@/utils/errors/index.js";
import { users } from "@/data/users.js";
import { CreateUserInput } from "@/validators/user.validator.js";
import { User } from "@/types/user.type.js";

const data: User[] = users;

// Example usage
export const getUsers = async (): Promise<User[]> => {
  return data;
};

export const createUser = async (user: CreateUserInput): Promise<User> => {
  const existingUser = users.find((u) => u.email === user.email);
  if (existingUser) throw new ConflictError("User already exists");

  const newUser: User = {
    id: data.length + 1,
    ...user,
  };

  data.push(newUser);
  console.log("SERVICES:USERS_DATA:", data);
  return newUser;
};
