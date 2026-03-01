import { z } from "zod";

export const playerInputSchema = z.object({
  sequence: z.number().int().nonnegative(),
  moveX: z.number().min(-1).max(1),
  moveY: z.number().min(-1).max(1),
  sprinting: z.boolean(),
  firing: z.boolean()
});
