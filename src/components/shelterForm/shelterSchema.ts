// ShelterForm/shelterSchema.ts
import { z } from "zod";

export const shelterSchema = z
  .object({
    requestType: z.enum(["breeding", "meeting"], {
      errorMap: () => ({ message: "Выберите тип обращения" }),
    }),
    gender: z.string().optional(),
    age: z
      .tuple([z.number(), z.number()])
      .refine(([min, max]) => min >= 0 && max >= 0, {
        message: "Возраст не может быть отрицательным",
      })
      .refine(([min, max]) => min <= max, {
        message: "Минимальный возраст должен быть меньше или равен максимальному",
      })
      .refine(([min, max]) => max <= 40, {
        message: "Максимальный возраст не может превышать 40 лет",
      }),
    city: z.string().optional(),
    color: z.array(z.string()).optional(),
    specialNeeds: z.boolean().optional(),
    needs: z.array(z.string()).optional(),
    destination: z.string(),
  })
  .transform((data) => {
    // Защита: сброс specialNeeds и needs, если requestType !== "meeting"
    if (data.requestType !== "meeting") {
      data.specialNeeds = false;
      data.needs = [];
    }

    // Защита: удаление "has_other_cats", если выбран "leukosis"
    if (data.needs?.includes("leukosis")) {
      data.needs = data.needs.filter((val) => val !== "has_other_cats");
    }

    return data;
  });

export type ShelterSchemaType = z.infer<typeof shelterSchema>;