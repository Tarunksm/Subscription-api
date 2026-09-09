import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.error("🔥🔥🔥 ERROR HANDLER:", error);
  console.error("🔥 MESSAGE:", error.message);
  console.error("🔥 STACK:", error.stack);

  res.status(500).json({
    message: error.message,
  });
};
