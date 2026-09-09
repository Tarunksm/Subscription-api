import express from "express";
import {
  createFreePlan,
  createProPlan,
  getPlans,
} from "../controllers/plan.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { planSchema } from "../validators/plan.validator.js";

const router = express.Router();

router.get("/", getPlans);

router.post("/", validate(planSchema), createFreePlan);

router.post("/pro", validate(planSchema), createProPlan);

export default router;
