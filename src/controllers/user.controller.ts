import { Request, Response } from "express";
import * as userService from "../services/user.service.js";
import { ApiResponse } from "@/utils/api/ApiResponse.js";
// import { asyncHandler } from "@/utils/api/asyncHandler.js";

// export const createUser = asyncHandler(async (req: Request, res: Response) => {
//   const user = await userService.createUser(req.body);
//   ApiResponse.created(res, user, "User created successfully");
// });

// Express 5: No try/catch, no asyncHandler. Completely native and clean!
export const createUser = async (req: Request, res: Response) => {
  const user = await userService.createUser(req.body); // If this throws ConflictError, Express 5 catches it and calls next()
  ApiResponse.created(res, user, "User created successfully");
};

// export const getUsers = asyncHandler(async (req: Request, res: Response) => {
//   const users = await userService.getUsers();
//   ApiResponse.success(res, users, "Users fetched successfully");
// });

export const getUsers = async (req: Request, res: Response) => {
  const users = await userService.getUsers();
  ApiResponse.success(res, users, "Users fetched successfully");
};
