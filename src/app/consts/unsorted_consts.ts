import type { CSSProperties } from "react";

export const names = [
  "Барсик",
  "Мурка",
  "Рыжик",
  "Соня",
  "Тимоша",
  "Луна",
  "Марс",
  "Феликс",
  "Багира",
  "Симба",
  "Нала",
  "Гарфилд",
  "Том",
  "Матильда",
  "Персик",
  "Уголек",
  "Снежок",
  "Дымка",
  "Кнопка",
  "Ириска",
  "Зефир",
  "Оскар",
  "Мия",
  "Лео",
  "Хлоя",
  "Белла",
  "Чарли",
  "Макс",
];
export const requestTypesOptions = ["Разведение", "Компаньон"];
export const genders = ["Мужской", "Женский"];
export const cities = ["Новосибирск", "Екатеринбург"];
export const specialNeedsList = [
  "Инвалидность",
  "Хроническое заболевание",
  "Специальная диета",
  "Ежедневные процедуры",
  "Другое",
  "Вирус лейкоза",
];

// Маппинг ключевых слов в именах файлов для определения цвета
export const colorToKeywords = {
  "Чёрно-белый": ["blakandwhite", "blackandwhite"],
  Трёхцветный: ["threecolor", "calico"],
  Рыжий: ["ginger", "red", "orange"],
  Серый: ["gray", "grey"],
  Коричневый: ["brown"],
  Лысый: ["bald", "sphynx"],
  Черный: ["black"],
  Белый: ["white"],
};

export const baseStyle: CSSProperties = {
  height: "222px",
  overflow: "hidden",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundColor: "#2f4056",
  backdropFilter: "blur(20px)",
  borderRadius: "clamp(16px, 3vw, 24px)",
  boxShadow:
    "0 25px 70px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
  maxHeight: "220px",
  width: "100%",
  padding: "clamp(25px, 5vw, 50px)",
  position: "relative",
  zIndex: 1,
  animation: "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
};
