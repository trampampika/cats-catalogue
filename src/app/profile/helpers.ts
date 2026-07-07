import type { Cat } from "../types";
import type { CatFormData } from "../types";
import { requestTypesOptions } from "../consts/unsorted_consts";

export const defaultCatFormValues: Omit<CatFormData, "photos"> = {
  name: "",
  age: 1,
  city: "",
  color: "",
  gender: "",
  requestType: requestTypesOptions[0] || "Компаньон",
  specialNeeds: "",
};

export const createNewCat = (data: CatFormData, imgData: string): Cat => {
  return {
    id: `user-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    img: imgData,
    name: data.name || "Без имени",
    age: data.age,
    city: data.city || "Не указан",
    color: data.color || "Не указан",
    gender: data.gender || "Не указан",
    requestType: data.requestType,
    specialNeeds: data.specialNeeds || "Нет",
  };
};

export const extractImageFromPhotos = (
  photos: CatFormData["photos"]
): string | null => {
  if (!photos) return null;

  if (typeof photos === "string") {
    return photos;
  }

  if (typeof photos === "object" && "img" in photos) {
    return photos.img as string;
  }

  return null;
};