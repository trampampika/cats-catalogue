import type { ShelterFilters } from "../types";

export const INITIAL_FILTERS: ShelterFilters = {
  requestType: "breeding",
  age: [0, 10],
  destination: "shelter",
  gender: undefined,
  city: undefined,
  color: undefined,
  specialNeeds: false,
  needs: undefined,
};