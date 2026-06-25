// ShelterForm/shelterSchema.ts
import { z } from "zod";

export const shelterSchema = z.object({
  requestType: z.enum(["breeding", "meeting"], {
    errorMap: () => ({ message: "Выберите тип обращения" }),
  }),
  gender: z.string().optional(),
  age: z.tuple([z.number(), z.number()]),
  color: z.array(z.string()).optional(),
  specialNeeds: z.boolean().optional(),
  needs: z.array(z.string()).optional(),
  city: z.string().optional(),
  destination: z.string(),
});

export type ShelterSchemaType = z.infer<typeof shelterSchema>;