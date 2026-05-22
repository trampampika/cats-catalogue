export type RequestTypeKey = 'breeding' | 'meeting';
export interface ShelterFilters {
  requestType?: RequestTypeKey | '';
  gender?: string;
  age: [number, number];
  color?: string[];
  specialNeeds?: boolean;
  needs?: string[];
  city?: string | undefined;
  destination: string;
}
export interface ShelterFormProps {
  initialFilters: ShelterFilters;
  onFilterChange: (data: ShelterFilters) => void;
}
export interface Cat {
  id: string;
  img: string;
  name: string;
  age: number;
  requestType: string;
  gender: string;
  city: string;
  specialNeeds: boolean | string;
  color: string;
  needs?: string[];
  [key: string]: unknown;
}
