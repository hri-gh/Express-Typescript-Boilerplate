import { Response } from "express";

export class ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;

  constructor(data: T, message = "Success") {
    this.success = true;
    this.message = message;
    this.data = data;
  }

  static success<T>(res: Response, data: T, message = "Success", status = 200) {
    return res.status(status).json(new ApiResponse(data, message));
  }

  static created<T>(res: Response, data: T, message = "Created successfully") {
    return res.status(201).json(new ApiResponse(data, message));
  }

  static error(
    res: Response,
    message = "Something went wrong",
    status = 500,
    errors?: any,
  ) {
    return res.status(status).json({
      success: false,
      message,
      errors: errors || [],
    });
  }
  static noContent(res: Response) {
    return res.status(204).end();
  }
}
