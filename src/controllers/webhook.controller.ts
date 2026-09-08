import "dotenv/config.js";
import { Request, Response, NextFunction } from "express";
import stripe from "../lib/stripe.js";
import prisma from "../lib/prisma.js";

export const stripeWebhook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const signature = req.headers["stripe-signature"];
    if (!signature) {
      return res.status(400).json({
        message: "Stripe signature not found",
      });
    }
    const event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const userId = Number(session.metadata?.userId);
      const planId = Number(session.metadata?.planId);
      if (!session.subscription) {
        return res.status(400).json({
          message: "Stripe subscription not found",
        });
      }
      const stripeSubscriptionId =
        typeof session.subscription === "string"
          ? session.subscription
          : session.subscription.id;
      if (!userId || !planId) {
        return res.status(400).json({
          message: "userId or planId are not found",
        });
      }

      await prisma.subscription.upsert({
        where: {
          userId,
        },
        update: {
          planId,
          status: "Active",
          stripeSubscriptionId,
        },
        create: {
          userId,
          planId,
          status: "Active",
          stripeSubscriptionId,
        },
      });
    }
    res.status(200).json({
      message: "Webhook received",
    });
  } catch (error) {
    next(error);
  }
};
