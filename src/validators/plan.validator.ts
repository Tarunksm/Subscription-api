import { z } from "zod";
import { Billing } from "../../generated/prisma/enums.js";

export const planSchema = z.object({
  name: z.string(),
  price: z.number(),
  Billing,
});
