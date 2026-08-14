import { Controller, type Control } from "react-hook-form";
import { AgeRange } from "./ageRange";
import type { ShelterFormValues } from "../../shelterSchema";

interface AgeFieldProps {
  control: Control<ShelterFormValues>;
  disabled: boolean;
}

export const AgeField = ({ control, disabled }: AgeFieldProps) => (
  <Controller
    name="age"
    control={control}
    render={({ field }) => (
      <AgeRange
        disabled={disabled}
        value={field.value}
        onChange={field.onChange}
        onBlur={field.onBlur}
      />
    )}
  />
);