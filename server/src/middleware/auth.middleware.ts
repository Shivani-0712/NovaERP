import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: {
    userId: number;
    role: string;
    iat?: number;
    exp?: number;
  };
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    // Get Authorization Header
    const authHeader = req.headers.authorization;

    console.log("Authorization Header:", authHeader);

    // Check if header exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        message: "Access Denied. No Token Provided.",
      });
      return;
    }

    // Extract Token
    const token = authHeader.split(" ")[1];

    console.log("Token:", token);

    // Verify Token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as {
      userId: number;
      role: string;
      iat: number;
      exp: number;
    };

    console.log("Decoded Token:", decoded);

    // Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    console.error("JWT Error:", error);

    res.status(401).json({
      success: false,
      message: "Invalid Token",
    });
  }
};