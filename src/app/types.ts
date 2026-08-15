export type RequestTypeKey = "breeding" | "meeting" ;
export interface CityOption {
  label: string;
  value?: string | number;
}

export type ShelterFilters = {
  requestType?: RequestTypeKey;
  age: [number, number];
  destination: string;
  gender?: string;
  city?: string;
  color?: string[];
  specialNeeds?: boolean;
  needs?: string[];
};
export interface Cat {
  id: string;
  img: string;
  name: string;
  age: number;
  requestType: string;
  gender: string;
  city: string;
  specialNeeds?: boolean | string
  color: string;
  needs?: string[];
  description?: string;
}

export interface NewCatAddFormProps {
  onPublishCat?: (cat: Cat) => void;
  onAddUserAdded?: (cat: Cat) => void;
  onSubmitSuccess?: () => void;
}

export interface CatFormData {
  photos: string | null;
  name: string;
  age: number;
  city: string;
  color: string;
  gender: string;
  requestType: string;
  specialNeeds: boolean
  needs: string[] | string | undefined;
}