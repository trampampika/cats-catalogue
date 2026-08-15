import type { Cat } from "../../../app/types";
import type { CatFormData } from "../../../app/types";
import { requestTypesOptions } from "../../../features/shelter-form/fields/cityField/consts/unsorted_consts";

export const defaultCatFormValues: Omit<CatFormData, "photos"> = {
  name: "",
  age: 1,
  city: "",
  color: "",
  gender: "",
  requestType: requestTypesOptions[0] || "Компаньон",
  needs: [],
  specialNeeds: false,
};

export const createNewCat = (data: CatFormData, imgData: string): Cat => {

  const rawNeeds = data.needs;

  const needsArray: string[] = Array.isArray(rawNeeds)
    ? rawNeeds.filter(Boolean)
    : rawNeeds && rawNeeds.trim() !== ""
      ? [rawNeeds.trim()]
      : [];

  const hasSpecialNeeds = needsArray.length > 0;

  return {
    id: `user-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    img: imgData,
    name: data.name || "Без имени",
    age: data.age,
    city: data.city || "Не указан",
    color: data.color || "Не указан",
    gender: data.gender || "Не указан",
    requestType: data.requestType,
    needs: needsArray,
    specialNeeds: hasSpecialNeeds,
  };
};

export const extractImageFromPhotos = (
  photos: unknown
): string | null => {
  if (!photos) {
    return null;
  }

  if (typeof photos === "string") {
    return photos;
  }

  if (typeof photos === "object" && "img" in photos) {
    return (photos as { img: string }).img;
  }

  return null;
};