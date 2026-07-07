import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCatContext } from "../../app/context/CatContext";
import { INITIAL_FILTERS } from "../../app/consts/filters";
import type { ShelterFilters } from "../../app/types";
import { shelterSchema, type ShelterFormValues } from "./shelterSchema";
import { RequestTypeField } from "./fields/RequestTypeField";
import { GenderField } from "./fields/GenderField";
import { AgeField } from "./fields/AgeField";
import { CityField } from "./fields/CityField";
import { SpecialNeedsSection } from "./fields/SpecialNeedsSection";
import { ColorField } from "./fields/ColorField";
import "./ShelterForm.css";

export const ShelterForm = () => {
  const { setFilters } = useCatContext();

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ShelterFormValues>({
    defaultValues: INITIAL_FILTERS,
    resolver: zodResolver(shelterSchema),
    mode: "onBlur",
  });

  const requestType = useWatch({ control, name: "requestType" });

  useEffect(() => {
    if (requestType && requestType !== "meeting") {
      setValue("specialNeeds", false);
      setValue("needs", []);
    }
  }, [requestType, setValue]);

  const isFormDisabled = !requestType;

  const onSubmit = (data: ShelterFormValues) => {
    setFilters(data as ShelterFilters);
  };

  return (
    <div className="shelter-form__container">
      <form className="shelter-form" onSubmit={handleSubmit(onSubmit)}>
        <RequestTypeField register={register} errors={errors} />

        <GenderField register={register} requestType={requestType} disabled={isFormDisabled} />
        <AgeField control={control} disabled={isFormDisabled} />
        <CityField control={control} disabled={isFormDisabled} />

        <SpecialNeedsSection control={control} disabled={isFormDisabled} />
        <ColorField control={control} disabled={isFormDisabled} />

        <button type="submit" className="shelter-form__submit" disabled={isFormDisabled}>
          Применить фильтр
        </button>
      </form>
    </div>
  );
};