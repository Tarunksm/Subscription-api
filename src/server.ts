import express from "express";
import { errorHandler } from "./middleware/error.middleware.js";
import authRouter from "./routes/auth.route.js";
import planRouter from "./routes/plan.routes.js";
import { stripeWebhook } from "./controllers/webhook.controller.js";

const app = express();

app.post(
  "/webhooks/stripe",
  express.raw({ type: "application/json" }),
  stripeWebhook,
);

app.use(express.json());
app.use("/auth", authRouter);
app.use("/plans", planRouter);

app.use(errorHandler);

app.listen(3000, () => console.log("Listening on port 3000"));
