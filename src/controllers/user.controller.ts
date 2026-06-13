import { Request, Response } from "express";
import * as userService from "../services/user.service.js";
import { asyncHandler, ApiResponse } from "../utils/index.js";

// export const createUser = asyncHandler(async (req: Request, res: Response) => {
//   const user = await userService.createUser(req.body);
//   ApiResponse.created(res, user, "User created successfully");
// });

// Express 5: No try/catch, no asyncHandler. Completely native and clean!
export const createUser = async (req: Request, res: Response) => {
  const user = await userService.createUser(req.body); // If this throws ConflictError, Express 5 catches it and calls next()
  ApiResponse.created(res, user, "User created successfully");
};

export const getUsers = asyncHandler(async (req: Request, res: Response) => {
  const users = await userService.getUsers();
  ApiResponse.success(res, users, "Users fetched successfully");
});
