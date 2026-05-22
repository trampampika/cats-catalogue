export const isCatMatchFilters = (cat: Cat, currentFilters: ShelterFilters): boolean => {
  const requestTypeMap: Record<RequestTypeKey, string> = {
    breeding: "Разведение",
    meeting: "Компаньон"
  };

  // 1. Проверка типа запроса
  if (currentFilters.requestType && currentFilters.requestType !== "") {
    const expectedType = requestTypeMap[currentFilters.requestType];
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

  // 5. Фильтр по массиву needs (ИСПРАВЛЕНО: учитывает missing поле и specialNeeds)
  if (currentFilters.needs && currentFilters.needs.length > 0) {
    const catNeedsList = Array.isArray(cat.needs) ? cat.needs :
                         Array.isArray(cat.specialNeeds) ? cat.specialNeeds :
                         (cat.specialNeeds ? [String(cat.specialNeeds)] : []);

    if (!catNeedsList.some(need => currentFilters.needs!.includes(need))) {
      return false;
    }
  }

  // 6. Проверка города
  if (currentFilters.city && currentFilters.city !== "") {
    const filterCityName = typeof currentFilters.city === 'object'
      ? (currentFilters.city as any).label
      : currentFilters.city;

    if (filterCityName && cat.city !== filterCityName) return false;
  }

  // 7. Проверка диапазона возраста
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