import type { Cat, ShelterFilters, RequestTypeKey, CityOption } from "../../app/types";

export const isCatMatchFilters = (cat: Cat, currentFilters: ShelterFilters): boolean => {
  const requestTypeMap: Record<Exclude<RequestTypeKey, "">, string> = {
    breeding: "Разведение",
    meeting: "Компаньон"
  };

  if (currentFilters.requestType) {
    const key = currentFilters.requestType as Exclude<RequestTypeKey, "">;
    const expectedType = requestTypeMap[key];

    if (!expectedType || String(cat.requestType).trim() !== expectedType) return false;
  }

  if (
    currentFilters.gender &&
    currentFilters.gender !== "Не важно" &&
    currentFilters.gender !== ""
  ) {
    if (cat.gender !== currentFilters.gender) return false;
  }

  if (
    currentFilters.color &&
    Array.isArray(currentFilters.color) &&
    currentFilters.color.length > 0
  ) {
    if (!cat.color || !currentFilters.color.includes(cat.color)) return false;
  }

  if (currentFilters.specialNeeds === true) {
    const hasSpecialNeed = Array.isArray(cat.specialNeeds)
      ? cat.specialNeeds.length > 0
      : !!cat.specialNeeds && cat.specialNeeds !== "" && cat.specialNeeds !== "Нет";
    if (!hasSpecialNeed) return false;
  }

  if (
    currentFilters.needs &&
    Array.isArray(currentFilters.needs) &&
    currentFilters.needs.length > 0
  ) {
    let catNeeds: string[] = [];

    if (Array.isArray(cat.specialNeeds)) {
      catNeeds = cat.specialNeeds;
    } else if (typeof cat.specialNeeds === 'string' && cat.specialNeeds && cat.specialNeeds !== "Нет") {
      catNeeds = [cat.specialNeeds];
    } else if (cat.needs && Array.isArray(cat.needs)) {
      catNeeds = cat.needs;
    }

    const hasMatchingNeed = catNeeds.some(need =>
      currentFilters.needs!.includes(need)
    );

    if (!hasMatchingNeed) return false;
  }

  if (currentFilters.city) {
    const filterCityName = typeof currentFilters.city === 'object' && currentFilters.city !== null
      ? (currentFilters.city as CityOption).label
      : currentFilters.city;

    if (filterCityName && cat.city !== filterCityName) return false;
  }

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