import { Router } from "express";
import { UserControllers } from "./user.controller";
import auth from "../../middlewares/auth";
import { fileUploader } from "../../middlewares/s3MulterMiddleware";
import validateRequest from "../../middlewares/validateRequest";
import { UserValidations } from "./user.validation";

const router = Router();

router.post(
  "/create-user",
  auth('LAWYER', 'FIRM'),
  fileUploader.uploadFields,
  validateRequest(UserValidations.createUserSchema, {
    image: 'single',
  }),
  UserControllers.createUserIntoDB,
);

export const UserRoutes = router;