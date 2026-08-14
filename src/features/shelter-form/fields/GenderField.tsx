import type { UseFormRegister } from "react-hook-form";
import type { ShelterFormValues } from "../shelterSchema";
import { options } from "../fields/cityField/consts/consts";

interface GenderFieldProps {
  register: UseFormRegister<ShelterFormValues>;
  requestType?: string;
  disabled: boolean;
}
export const GenderField = ({ register, requestType, disabled }: GenderFieldProps) => (
  <div className="shelter-form__group">
    <label htmlFor="gender">Пол</label>
    <select id="gender" {...register("gender")} disabled={disabled}>
      {requestType &&
        options[requestType]?.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
    </select>
  </div>
);