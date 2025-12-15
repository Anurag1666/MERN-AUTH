// routes/authRoutes.js
import express from "express";
import {
  isAuthenticated,
  login,
  logout,
  register,
  resetPassword,
  sendResetOtp,
  sendVerifyOtp,
  verifyEmail
} from "../controllers/authController.js";
import userAuth from "../middleware/userAuth.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);

// must match frontend: /api/auth/send-verify-otp
authRouter.post("/send-verify-otp", sendVerifyOtp);

// verify account – requires auth cookie
authRouter.post("/verify-account", userAuth, verifyEmail);

// check auth state
authRouter.get("/is-auth", userAuth, isAuthenticated);

// reset password flow
authRouter.post("/send-reset-otp", sendResetOtp);
authRouter.post("/reset-password", resetPassword);

export default authRouter;
