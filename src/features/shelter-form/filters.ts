import type { ShelterFilters } from "../types";

export const INITIAL_FILTERS: ShelterFilters = {
  requestType: "",
  age: [0, 40],
  destination: "shelter",
  gender: undefined,
  city: undefined,
  color: undefined,
  specialNeeds: false,
  needs: undefined,
};