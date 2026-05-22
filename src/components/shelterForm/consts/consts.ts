import type { CSSProperties } from "react";

export const options: Record<string, string[]> = {
  breeding: ["", "Мужской", "Женский"],
  meeting: ["Мужской", "Женский", "Не важно"],
};

export const destinationOptions: Record<string, string[]> = {
  breeding: ["у себя дома", "у владельца"],
  meeting: ["кошкинДом", "ЕнотийКот", "КотБаюн"],
};

export const specialNeedsOptions = [
  { label: "Инвалидность", value: "Инвалидность" },
  {
    label: "Хроническое заболевание",
    value: "Хроническое заболевание",
  },
  { label: "Специальная диета", value: "Специальная диета" },
  {
    label: "Ежедневные процедуры",
    value: "Ежедневные процедуры",
  },
  { label: "Другое", value: "Другое" },
  { label: "Вирус лейкоза", value: "Вирус лейкоза" },
  { label: "Есть дети", value: "Есть дети" },
  {
    label: "Есть другие животные",
    value: "Есть другие животные",
  },
  {
    label: "Есть другие коты",
    value: "Есть другие коты",
  },
];

export const catColorsList = [
  "Рыжий",
  "Черный",
  "Белый",
  "Серый",
  "Чёрно-белый",
  "Трёхцветный",
  "Коричневый",
  "Лысый",
];

export const divstyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  marginTop: "10px",
};
