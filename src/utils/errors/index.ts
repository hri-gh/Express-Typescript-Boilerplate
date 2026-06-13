// src/utils/errors/index.ts
import { ApiError } from "./ApiError.js";

export class BadRequestError extends ApiError {
  constructor(message = "Bad Request", errors?: unknown[]) {
    super(400, message, errors);
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = "Unauthorized") {
    super(401, message);
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = "Forbidden") {
    super(403, message);
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Not Found") {
    super(404, message);
  }
}

export class ConflictError extends ApiError {
  constructor(message = "Conflict") {
    super(409, message);
  }
}

export class UnprocessableError extends ApiError {
  constructor(message = "Unprocessable Entity", errors?: unknown[]) {
    super(422, message, errors);
  }
}

export class InternalServerError extends ApiError {
  constructor(message = "Internal Server Error") {
    super(500, message);
  }
}
