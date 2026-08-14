import { useCatContext } from "../../app/providers/CatProvider.tsx";
import type { Cat } from "../../app/types.ts";

export function useCatModalState(selectedCat: Cat | null) {
  const { likedCats, catsForMeeting, catsForBreeding } = useCatContext();

  // если кота нет или мы в SSR — возвращаем пустое состояние
  if (!selectedCat || typeof window === "undefined") {
    return {
      cat: null
    };
  }

  const cat = selectedCat;

  const isLiked = likedCats.some((c) => c.id === cat.id);
  const isInMeetingList = catsForMeeting.some((c) => c.id === cat.id);
  const isInBreedingList = catsForBreeding.some((c) => c.id === cat.id);

  const rawRequestType = Array.isArray(cat.requestType)
    ? cat.requestType.join(", ")
    : cat.requestType || "";

  const reqTypeNormalized = String(rawRequestType).toLowerCase().trim();

  const showMeetingButton =
    reqTypeNormalized === "" ||
    reqTypeNormalized === "meeting" ||
    reqTypeNormalized === "компаньон" ||
    reqTypeNormalized.includes("встреч") ||
    reqTypeNormalized === "for_meeting";

  const showBreedingButton =
    reqTypeNormalized === "" ||
    reqTypeNormalized === "breeding" ||
    reqTypeNormalized === "вязка" ||
    reqTypeNormalized.includes("разведен") ||
    reqTypeNormalized === "for_breeding";

  return {
    cat,
    isLiked,
    isInMeetingList,
    isInBreedingList,
    rawRequestType,
    showMeetingButton,
    showBreedingButton,
  };
}