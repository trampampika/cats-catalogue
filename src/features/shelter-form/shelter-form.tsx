import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCatContext } from "../../app/providers/CatProvider";
import { INITIAL_FILTERS } from "./filters";
import type { ShelterFilters } from "../../app/types";
import { shelterSchema, type ShelterFormValues } from "./shelterSchema";
import { RequestTypeField } from "./fields/RequestTypeField";
import { GenderField } from "./fields/GenderField";
import { AgeField } from "./fields/ageField/AgeField";
import { CityField } from "./fields/cityField/CityField";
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
    reset,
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



  useEffect(() => {
    return () => {
      reset(INITIAL_FILTERS);
    };
  }, [reset]);

  const isFormDisabled = !requestType;

  const onSubmit = (data: ShelterFormValues) => {
    setFilters(data as ShelterFilters);
    console.log(data);
  };

  return (
    <div className="shelter-form__container">
      <form
        className={`shelter-form ${isFormDisabled ? "shelter-form--disabled" : ""}`}
        onSubmit={handleSubmit(onSubmit)}
      >
        <RequestTypeField register={register} errors={errors} />

        <GenderField
          register={register}
          requestType={requestType}
          disabled={isFormDisabled}
        />
        <AgeField control={control} disabled={isFormDisabled} />
        <CityField control={control} disabled={isFormDisabled} />

        <SpecialNeedsSection control={control} disabled={isFormDisabled} />
        <ColorField control={control} disabled={isFormDisabled} />

        <button
          type="submit"
          className="shelter-form__submit"
          disabled={isFormDisabled}
        >
          Применить фильтр
        </button>
      </form>
    </div>
  );
};