import { Router } from "express";
import { register, login } from "../controllers/auth.controller";

const router = Router();

// Register User
router.post("/register", register);

// Login User
router.post("/login", login);

export default router;