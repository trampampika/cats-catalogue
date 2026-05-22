import type { ShelterFilters } from "../types.ts";

export const INITIAL_FILTERS: ShelterFilters = {
  requestType: undefined,
  age: [0, 40],
  gender: "",
  color: [],
  specialNeeds: false,
  needs: [],
  city: "",
  destination: "",
};
