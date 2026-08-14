import type { Cat } from "../../../app/types";
import { INITIAL_CATS } from "../../../features/cat-catalog/catGenerator";

export const IMAGE_CONSTANTS = {
  STORAGE_KEY: "app_user_photo_700x700",
  TARGET_SIZE: 700,
  JPEG_QUALITY: 0.85,
} as const;

export const createUserCat = (img: string, name = "Новый кот"): Cat => {
  const template = INITIAL_CATS[0];
  return {
    ...template,
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    img,
  };
};

export const resizeImageTo700 = (file: File): Promise<string> => {
  const { TARGET_SIZE, JPEG_QUALITY } = IMAGE_CONSTANTS;

  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const canvas = document.createElement("canvas");
      canvas.width = TARGET_SIZE;
      canvas.height = TARGET_SIZE;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas API недоступен"));

      const scale = Math.max(TARGET_SIZE / img.width, TARGET_SIZE / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      const x = (TARGET_SIZE - w) / 2;
      const y = (TARGET_SIZE - h) / 2;

      ctx.drawImage(img, x, y, w, h);
      resolve(canvas.toDataURL("image/jpeg", JPEG_QUALITY));
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Не удалось прочитать изображение"));
    };

    img.src = objectUrl;
  });
};

export const handleImageError = (err: unknown): string => {
  if (err instanceof DOMException && err.name === "QuotaExceededError") {
    return "Хранилище переполнено";
  }
  if (err instanceof Error) {
    return err.message;
  }
  return "Ошибка обработки";
};