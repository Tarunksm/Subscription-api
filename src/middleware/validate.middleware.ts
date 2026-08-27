import { Request, Response, NextFunction } from "express";
import { error } from "node:console";
import { z } from "zod";

export const validate = (schema: z.ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Invalid email or password",
        error: result.error,
      });
    }
    next(error);
  };
};
