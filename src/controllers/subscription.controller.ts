import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma.js";
import stripe from "../lib/stripe.js";

export const createSubscription = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    console.log("🔥 createSubscription reached");
    console.log("body:", req.body);
    console.log("user:", req.user);

    const userId = req.user?.userId;
    const { planId } = req.body;

    console.log("userId:", userId);
    console.log("planId:", planId);

    const plan = await prisma.plan.findUnique({
      where: {
        id: planId,
      },
    });

    console.log("plan:", plan);

    if (!plan) {
      return res.status(404).json({
        message: "Plan not found",
      });
    }

    if (plan.price === 0) {
      console.log("🟢 Free plan detected");

      const subscription = await prisma.subscription.create({
        data: {
          userId,
          planId: plan.id,
          status: "Active",
        },
      });

      console.log("subscription created:", subscription);

      return res.status(200).json({
        message: "You are currently on free plan",
        subscription,
      });
    }

    console.log("💳 Pro plan detected");

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [
        {
          price: plan.stripePriceId!,
          quantity: 1,
        },
      ],
      success_url: "https://example.com/success",
      cancel_url: "https://example.com/cancel",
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
    console.error("❌ SUBSCRIPTION ERROR:", error);
    next(error);
  }
};
