import type { ShelterFilters } from "../../app/types";

export const INITIAL_FILTERS: ShelterFilters = {
  requestType: undefined,
  age: [0, 40],
  destination: "shelter",
  gender: undefined,
  city: undefined,
  color: undefined,
  specialNeeds: false,
  needs: undefined,
};