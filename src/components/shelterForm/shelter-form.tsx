import { Controller, useForm, useWatch } from "react-hook-form";
import { citiesRussia } from "./consts/citiesRussia.ts";
import { ColorList } from "./ColorList.tsx";
import { SpecialNeedsList } from "./SpecialNeedsList.tsx";
import { AutocompleteInput } from "./AutocompleteInput";
import { AgeRange } from "./ageRange.tsx";
import {
  options,
  specialNeedsOptions,
  catColorsList,
} from "./consts/consts.ts";
import { useCatContext } from "../../app/context/CatContext.tsx";
import { INITIAL_FILTERS } from "../../app/consts/filters.ts";
import type { ShelterFilters } from "../../app/types";

import { zodResolver } from "@hookform/resolvers/zod";
import { shelterSchema } from "./shelterSchema";

import "./ShelterForm.css";

export const ShelterForm = () => {
  const { setFilters } = useCatContext();

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ShelterFilters>({
    defaultValues: INITIAL_FILTERS,
    resolver: zodResolver(shelterSchema),
    mode: "onBlur",
  });

  const [requestType, specialNeedsAccepted, needs, colors] = useWatch({
    control,
    name: ["requestType", "specialNeeds", "needs", "color"],
  });

  const isLeukosisSelected = needs?.includes("Вирус лейкоза");

  const onSubmit = (data: ShelterFilters) => {
    console.log("Form submitted (after transform):", data);
    setFilters(data);
  };

  const isFormDisabled = requestType === undefined || requestType === "";

  return (
    <div className="shelter-form__container">
      <form className="shelter-form" onSubmit={handleSubmit(onSubmit)}>
        {/* Тип обращения */}
        <div className="shelter-form__group">
          <label htmlFor="requestType">Тип обращения</label>
          <select
            id="requestType"
            {...register("requestType", {
              onChange: (e) => {
                // Обработчик 1: при смене requestType сбрасываем specialNeeds и needs
                if (e.target.value !== "meeting") {
                  setValue("specialNeeds", false);
                  setValue("needs", []);
                }
              },
            })}
          >
            <option value="">Выберите...</option>
            <option value="breeding">Запросить вязку</option>
            <option value="meeting">Назначить встречу</option>
          </select>
          {errors.requestType && (
            <span className="shelter-form__error">
              {errors.requestType.message}
            </span>
          )}
        </div>

        {/* Пол */}
        <div className="shelter-form__group">
          <label htmlFor="gender">Пол</label>
          <select id="gender" {...register("gender")} disabled={isFormDisabled}>
            <option value="">Выберите...</option>
            {requestType &&
              options[requestType]?.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
          </select>
        </div>

        {/* Возраст */}
        <Controller
          name="age"
          control={control}
          render={({ field }) => (
            <AgeRange
              disabled={isFormDisabled}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />

        {/* Город */}
        <div className="shelter-form__group">
          <label htmlFor="city">Город</label>
          <Controller
            name="city"
            control={control}
            render={({ field }) => (
              <AutocompleteInput
                {...field}
                options={citiesRussia}
                isDisabled={isFormDisabled}
              />
            )}
          />
        </div>

        {/* Особые потребности */}
        {requestType === "meeting" && (
          <div className="shelter-form__group">
            <label
              className="shelter-form__checkbox-label"
              htmlFor="specialNeeds"
            >
              <input
                type="checkbox"
                id="specialNeeds"
                {...register("specialNeeds", {
                  onChange: (e) => {
                    // Обработчик 2: при отключении specialNeeds очищаем needs
                    if (!e.target.checked) {
                      setValue("needs", []);
                    }
                  },
                })}
              />
              Приемлемы особые потребности
            </label>
          </div>
        )}

        {specialNeedsAccepted && (
          <div className="shelter-form__group shelter-form__special-needs">
            <span className="shelter-form__section-label">
              Уточните особые потребности:
            </span>
            <div className="shelter-form__checkbox-list">
              <SpecialNeedsList
                options={specialNeedsOptions}
                needs={needs}
                isLeukosisSelected={isLeukosisSelected}
                onToggle={(newNeeds: string[]) => {
                  // Обработчик 3: логика для needs

                  // Если добавляем "leukosis", а "has_other_cats" уже выбран — убираем "has_other_cats"
                  if (
                    newNeeds.includes("leukosis") &&
                    newNeeds.includes("has_other_cats")
                  ) {
                    newNeeds = newNeeds.filter(
                      (val) => val !== "has_other_cats",
                    );
                  }

                  // Если пытаемся добавить "has_other_cats", а "leukosis" уже выбран — не добавляем
                  if (
                    newNeeds.includes("has_other_cats") &&
                    needs?.includes("leukosis")
                  ) {
                    return; // Не обновляем состояние
                  }

                  setValue("needs", newNeeds);
                }}
              />
            </div>
          </div>
        )}

        {/* Цвета */}
        <div className="shelter-form__group shelter-form__colors-wrapper">
          <label>Окрас</label>
          <ColorList
            disabled={isFormDisabled}
            colors={colors}
            catColorsList={catColorsList}
            onToggle={(newColors: string[]) => setValue("color", newColors)}
          />
        </div>

        <button type="submit" className="shelter-form__submit">
          Применить фильтр
        </button>
      </form>
    </div>
  );
};
