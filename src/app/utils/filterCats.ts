import type { ShelterFilters, RequestTypeKey, Cat } from '../types.ts';

export const isCatMatchFilters = (cat: Cat, currentFilters: ShelterFilters): boolean => {
  const requestTypeMap: Record<RequestTypeKey, string> = {
    breeding: "Разведение",
    meeting: "Компаньон"
  };

  // 1. Проверка типа запроса
  if (currentFilters.requestType) {
    const expectedType = requestTypeMap[currentFilters.requestType];
    if (!expectedType || cat.requestType !== expectedType) return false;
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

  // 4. Фильтр "особые потребности" (булево значение)
  if (currentFilters.specialNeeds === true) {
    if (cat.specialNeeds !== true) return false;
  }

  // 5. Фильтр по массиву needs (пересечение)
  if (currentFilters.needs && currentFilters.needs.length > 0) {
    if (!cat.needs || !cat.needs.some(need => currentFilters.needs!.includes(need))) {
      return false;
    }
  }

  // 6. Проверка города
  if (currentFilters.city && currentFilters.city !== "") {
    const filterCityName = typeof currentFilters.city === 'object'
      ? currentFilters.city.label
      : currentFilters.city;

    if (filterCityName && cat.city !== filterCityName) {
      return false;
    }
  }

  return true;
};