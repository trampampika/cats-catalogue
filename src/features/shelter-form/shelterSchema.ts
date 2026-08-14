import { z } from "zod";

export const shelterSchema = z.object({
  requestType: z.enum(["breeding", "meeting"]).optional(),
  age: z.tuple([z.number(), z.number()]),
  destination: z.string(),
  gender: z.string().optional(),

  city: z
    .string()
    .trim()
    .optional(),

  color: z.array(z.string()).optional(),
  specialNeeds: z.boolean().optional(),
  needs: z.array(z.string()).optional(),
});

export type ShelterFormValues = z.infer<typeof shelterSchema>;