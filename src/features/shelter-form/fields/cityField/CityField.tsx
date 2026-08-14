import { Controller , type Control } from "react-hook-form";
import { citiesRussia } from "./consts/citiesRussia";
import { AutocompleteInput } from "./autoCompleateInput/AutocompleteInput";
import type { ShelterFormValues } from "../../shelterSchema";

interface CityFieldProps {
  control: Control<ShelterFormValues>;
  disabled: boolean;
}

export const CityField = ({ control, disabled }: CityFieldProps) => (
  <div className="shelter-form__group">
    <label htmlFor="city">Город</label>
    <Controller
      name="city"
      control={control}
      render={({ field }) => (
        <AutocompleteInput
          {...field}
          options={citiesRussia}
          isDisabled={disabled}
        />
      )}
    />
  </div>
);