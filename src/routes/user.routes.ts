import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import { validate } from "../middlewares/validate.middleware.js";

import { CreateUserSchema } from "../validators/user.validator.js";

const router = Router();

router.post("/", validate(CreateUserSchema), userController.createUser);

router.get("/", userController.getUsers);

export default router;
