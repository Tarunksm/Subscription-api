import express from "express";
import { errorHandler } from "./middleware/error.middleware.js";
import authRouter from "./routes/auth.route.js";
import planRouter from "./routes/plan.routes.js";
import { stripeWebhook } from "./controllers/webhook.controller.js";
import { createSubscription } from "./controllers/subscription.controller.js";
import { authMiddleware } from "./middleware/auth.middleware.js";

const app = express();

app.post(
  "/webhooks/stripe",
  express.raw({ type: "application/json" }),
  stripeWebhook,
);

app.use(express.json());
app.use("/auth", authRouter);
app.use("/plans", planRouter);
app.post("/subscriptions", authMiddleware, createSubscription);

app.use(errorHandler);

app.listen(3000, () => console.log("Listening on port 3000"));

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc4ODk5MDQ4NCwiZXhwIjoxNzg4OTk0MDg0fQ.RD2kqfAukBS8dyctfAegI6L0ckBrbhKsg_zdYgc2VCE
