import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */

authRouter.post("/register", authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @description Login an existing user
 * @access Public
 */
authRouter.get("/login", authController.loginUserController);

/**
 * @route POST /api/auth/logout
 * @description Logout the user by clearing the token cookie and add token in blacklist
 * @access Public
 * */
authRouter.get("/logout", authController.logoutUserController);

/**
 * @route GET /api/auth/get-me
 * @description Get the authenticated user's details
 * @access Private
 */
authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController);


export { authRouter };