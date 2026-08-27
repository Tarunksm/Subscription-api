import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma.js";
import stripe from "../lib/stripe.js";

export const createSubscription = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.userId;
    const { planId } = req.body;
    const plan = await prisma.plan.findUnique({
      where: {
        id: planId,
      },
    });
    if (!plan) {
      return res.status(404).json({
        message: "Plan not found",
      });
    }
    if (plan.price === 0) {
      const subscription = await prisma.subscription.create({
        data: {
          userId,
          planId: plan.id,
          status: "Active",
        },
      });
      return res.status(200).json({
        message: "You are currently on free plan",
        subscription,
      });
    }
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [
        {
          price: plan.stripePriceId!,
          quantity: 1,
        },
      ],
      success_url: "Enter your URL here",
      cancel_url: "Enter your URL here",
      metadata: {
        userId: userId.toString(),
        planId: planId.toString(),
      },
    });
    res.status(201).json({
      message: "Session created",
      url: session.url,
    });
  } catch (error) {
    next(error);
  }
};
