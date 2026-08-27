import "dotenv/config";
import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma.js";

export const createFreePlan = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const freePlan = await prisma.plan.create({
      data: {
        name: "Free",
        price: 0,
        billing: "Monthly",
      },
    });
    res.status(201).json({
      message: "Free plan created successfully",
      plan: freePlan,
    });
  } catch (error) {
    next(error);
  }
};

export const createProPlan = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const proPlan = await prisma.plan.create({
      data: {
        name: "Pro",
        price: 999,
        billing: "Monthly",
        stripePriceId: process.env.STRIPE_PRICE_ID,
      },
    });
    res.status(201).json({
      message: "Pro plan created successfully",
      plan: proPlan,
    });
  } catch (error) {
    next(error);
  }
};

export const getPlans = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const plans = await prisma.plan.findMany();
    res.status(200).json({
      message: "Plans fetched successfully",
      plans,
    });
  } catch (error) {
    next(error);
  }
};
