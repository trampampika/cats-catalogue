// utils/useCatListHandlers.ts
import { useCallback } from "react";
import type { Cat } from "../types";

export type CatListHandlers = {
  add: (cat: Cat) => void;
  remove: (cat: Cat) => void;
};

/**
 * Кастомный хук для создания обработчиков списка котов.
 * Имя функции должно начинаться с "use", чтобы React разрешал вызов хуков внутри.
 */
export function useCatListHandlers(
  setter: React.Dispatch<React.SetStateAction<Cat[]>>
): CatListHandlers {
  const add = useCallback((cat: Cat) => {
    setter((prev) =>
      prev.some((c) => c.id === cat.id) ? prev : [...prev, cat]
    );
  }, [setter]);

  const remove = useCallback((cat: Cat) => {
    setter((prev) => prev.filter((c) => c.id !== cat.id));
  }, [setter]);

  return { add, remove };
}


export function getFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch (e) {
    console.error(`Ошибка чтения "${key}" из localStorage`, e);
    return fallback;
  }
}