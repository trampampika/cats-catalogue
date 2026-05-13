import "../../app/App.css";
import { useEffect } from "react";
import { Controller, useForm, useWatch  } from "react-hook-form";
import { citiesRussia } from "./consts/citiesRussia.ts";
import { ColorList } from "./ColorList.tsx";
import { SpecialNeedsList } from "./SpecialNeedsList.tsx";
import { AutocompleteInput } from "./AutocompleteInput";
import {
  destinationOptions,
  options,
  specialNeedsOptions,
  catColorsList,
  divstyle,
} from "./consts/consts.ts";

import type { ShelterFormProps, ShelterFilters } from "../../app/types";



export const ShelterForm = ({
  initialFilters,
  onFilterChange,
}: ShelterFormProps ) => {
  const { control, register, handleSubmit,setValue } = useForm<ShelterFilters>({
    defaultValues: initialFilters,
    mode: "onBlur",
  });

  const [requestType, specialNeedsAccepted, needs, colors] = useWatch({
     control,
    name: ["requestType",
    "specialNeeds",
    "needs",
    "color"],
});

  useEffect(() => {
    if (requestType !== "meeting") {
      setValue("specialNeeds", false);
      setValue("needs", []);
    }
  }, [requestType, setValue]);

  useEffect(() => {
    if (!needs) return; // ✅ Ранний выход, если массив ещё не инициализирован

    const hasLeukosis = needs.includes("leukosis");
    const hasOtherCats = needs.includes("has_other_cats");

    if (hasLeukosis && hasOtherCats) {
      const updatedNeeds = needs.filter((val) => val !== "has_other_cats");
      setValue("needs", updatedNeeds);
    }
  }, [needs, setValue]);

  const isLeukosisSelected = needs?.includes("Вирус лейкоза");

  const onSubmit = (data: ShelterFilters) => {
    if (onFilterChange) {
      onFilterChange(data);
    }
  };

  return (
    <div className="container">
      <form className="shelter-form" onSubmit={handleSubmit(onSubmit)}>
        {/* Тип обращения */}
        <div className="form-group">
          <label htmlFor="requestType">Тип обращения</label>
          <select id="requestType" {...register("requestType")}>
            <option value="">Выберите...</option>
            <option value="breeding">Запросить вязку</option>
            <option value="meeting">Назначить встречу</option>
          </select>
        </div>

        {/* Пол */}
        <div className="form-group">
          <label htmlFor="gender">Пол</label>
          <select
            id="gender"
            {...register("gender")}
            disabled={requestType === undefined || requestType === ''}
          >
            {requestType &&
              options[requestType]?.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
          </select>
        </div>

        {/* Город */}
        <div className="form-group">
          <label htmlFor="city">Город</label>
          <Controller
            name="city"
            control={control}
            render={({ field }) => (
              <AutocompleteInput
                {...field}
                options={citiesRussia}
                isDisabled={requestType === ""}
              />
            )}
          />
        </div>

        {/* Место назначения */}
        <div className="form-group">
          <label htmlFor="destination">Место назначения</label>
          <select
            id="destination"
            {...register("destination")}
            disabled={!requestType}
          >
            <option value="">Выберите...</option>
            {requestType &&
              destinationOptions[requestType]?.map((opt: string) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
          </select>
        </div>

        {/* Особые потребности */}
        {requestType === "meeting" && (
          <div className="form-group">
            <label htmlFor="specialNeeds">
              <input
                type="checkbox"
                id="specialNeeds"
                {...register("specialNeeds")}
              />
              Приемлемы особые потребности
            </label>
          </div>
        )}

        {specialNeedsAccepted && (
          <div className="form-group special-needs-details">
            <span className="section-label">Уточните особые потребности:</span>
            <div className="checkbox-list">
              <SpecialNeedsList
                options={specialNeedsOptions}
                needs={needs}
                isLeukosisSelected={isLeukosisSelected}
                onToggle={(newNeeds: string[]) => {console.log('✅ onToggle вызван!', newNeeds); setValue("needs", newNeeds)}}
              />
            </div>
          </div>
        )}
        {/* Цвета */}
        <div className="cells-grid-wrapper" style={divstyle}>
          <ColorList
            colors={colors}
            catColorsList={catColorsList}
            onToggle={(newColors: string[]) => setValue("color", newColors)}
          />
        </div>

        <button type="submit" className="submit-btn">
          Применить фильтр
        </button>
      </form>
    </div>
  );
};
