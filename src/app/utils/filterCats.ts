// utils/filterCats.ts
import type { Cat, ShelterFilters, RequestTypeKey, CityOption } from "../types";

export const isCatMatchFilters = (cat: Cat, currentFilters: ShelterFilters): boolean => {
  // ✅ Мапа только для валидных ключей (без "")
  const requestTypeMap: Record<Exclude<RequestTypeKey, "">, string> = {
    breeding: "Разведение",
    meeting: "Компаньон"
  };

  // 1. Проверка типа запроса
  // ✅ Пустая строка — falsy, поэтому простой проверки достаточно
  if (currentFilters.requestType) {
    // ✅ Сужаем тип: исключаем пустую строку для безопасного доступа к мапе
    const key = currentFilters.requestType as Exclude<RequestTypeKey, "">;
    const expectedType = requestTypeMap[key];
    
    if (!expectedType || String(cat.requestType).trim() !== expectedType) return false;
  }

  // 2. Проверка пола
  if (
    currentFilters.gender &&
    currentFilters.gender !== "Не важно" &&
    currentFilters.gender !== ""
  ) {
    if (cat.gender !== currentFilters.gender) return false;
  }

  // 3. Проверка цвета
  if (
    currentFilters.color &&
    Array.isArray(currentFilters.color) &&
    currentFilters.color.length > 0
  ) {
    if (!cat.color || !currentFilters.color.includes(cat.color)) return false;
  }

  // 4. Фильтр "особые потребности" (boolean)
  if (currentFilters.specialNeeds === true) {
    const hasSpecialNeed = Array.isArray(cat.specialNeeds) 
      ? cat.specialNeeds.length > 0 
      : !!cat.specialNeeds && cat.specialNeeds !== "";
    if (!hasSpecialNeed) return false;
  }

  // 5. Фильтр по городу
  if (currentFilters.city) {
    const filterCityName = typeof currentFilters.city === 'object' && currentFilters.city !== null
      ? (currentFilters.city as CityOption).label
      : currentFilters.city;

    if (filterCityName && cat.city !== filterCityName) return false;
  }

  // 6. Проверка диапазона возраста
  if (
    currentFilters.age &&
    Array.isArray(currentFilters.age) &&
    currentFilters.age.length === 2
  ) {
    const [minAge, maxAge] = currentFilters.age;
    const catAgeNum = typeof cat.age === 'string' ? parseInt(cat.age, 10) : cat.age;
    
    if (catAgeNum === undefined || isNaN(catAgeNum) || catAgeNum < minAge || catAgeNum > maxAge) {
      return false;
    }
  }

  return true;
};