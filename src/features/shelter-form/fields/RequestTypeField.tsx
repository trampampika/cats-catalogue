import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { ShelterFormValues } from "../shelterSchema";

interface RequestTypeFieldProps {
  register: UseFormRegister<ShelterFormValues>;
  errors: FieldErrors<ShelterFormValues>;
}

export const RequestTypeField = ({ register, errors }: RequestTypeFieldProps) => {
  return (
    <div className="request-type-field">
      <label htmlFor="requestType">Тип запроса</label>
      <select
        id="requestType"
        {...register("requestType")}
      >
        <option value="">Выберите тип</option>
        <option value="breeding">Разведение</option>
        <option value="meeting">Компаньон</option>
      </select>
      {errors.requestType && (
        <span className="error">{errors.requestType.message}</span>
      )}
    </div>
  );
};