import { Controller, useForm } from "react-hook-form";
import { PhotoUploaderModal } from "./PhotoUploaderModal.tsx";
import type { NewCatAddFormProps, CatFormData } from "../../../app/types.ts";
import {
  defaultCatFormValues,
  createNewCat,
  extractImageFromPhotos,
} from "./helpers.ts";
import "./NewCatAddForm.css";
import {
  colorToKeywords,
  genders,
  requestTypesOptions,
  specialNeedsList,
} from "../../../features/shelter-form/fields/cityField/consts/unsorted_consts.ts";

const normalizeCity = (value: string): string => {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase()
    .replace(/(^|\s)\S/g, (char) => char.toUpperCase());
};

export const NewCatAddForm = ({
  onPublishCat,
  onAddUserAdded,
  onSubmitSuccess,
}: NewCatAddFormProps) => {
  const {
    control,
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<CatFormData>({
    mode: "onBlur",

    defaultValues: {
      photos: null,
      ...defaultCatFormValues,
    },
  });

  const cityField = register("city", {
    required: "Укажите город",
    setValueAs: normalizeCity,
  });

  const onSubmit = (data: CatFormData) => {
    const preparedData = {
      ...data,
      city: normalizeCity(data.city ?? ""),
    };

    const imgData = extractImageFromPhotos(preparedData.photos);

    if (!imgData) {
      console.log("Фото не выбрано");
      return;
    }

    const newCat = createNewCat(preparedData, imgData);

    if (onPublishCat) onPublishCat(newCat);
    if (onAddUserAdded) onAddUserAdded(newCat);

    reset();

    if (onSubmitSuccess) onSubmitSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="photos"
        control={control}
        render={({ field }) => (
          <PhotoUploaderModal value={field.value} onChange={field.onChange} />
        )}
      />

      {/* Имя кота */}
      <div className="form-field form-field--mt-lg">
        <label className="form-label" htmlFor="name">
          Имя кота
        </label>
        <input
          id="name"
          className="form-input"
          list="names-list"
          {...register("name")}
          placeholder="Введите имя кота"
        />
      </div>

      {/* Возраст */}
      <div className="form-field form-field--mt">
        <label className="form-label" htmlFor="age">
          Возраст
        </label>
        <input
          id="age"
          className="form-input"
          type="number"
          {...register("age", { valueAsNumber: true })}
          min="0"
          max="30"
        />
      </div>

      {/* Город */}
      <div className="form-field form-field--mt">
        <label className="form-label" htmlFor="city">
          Город
        </label>

        <input
          id="city"
          className="form-input"
          list="cities-list"
          placeholder="Введите город"
          {...cityField}

          onBlur={(event) => {
            const normalizedValue = normalizeCity(event.target.value);

            event.target.value = normalizedValue;

            cityField.onChange(event);

            cityField.onBlur(event);
          }}
        />

        {/* Ошибка валидации города */}
        {errors.city?.message && (
          <p className="form-error" style={{ color: "red" }}>
            {errors.city.message}
          </p>
        )}
      </div>

      {/* Окрас */}
      <div className="form-field form-field--mt">
        <label className="form-label" htmlFor="color">
          Окрас
        </label>
        <select id="color" className="form-select" {...register("color")}>
          <option value="">Выберите окрас</option>
          {Object.keys(colorToKeywords).map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </select>
      </div>

      {/* Пол */}
      <div className="form-field form-field--mt">
        <label className="form-label" htmlFor="gender">
          Пол
        </label>
        <select id="gender" className="form-select" {...register("gender")}>
          <option value="">Выберите пол</option>
          {genders.map((gender) => (
            <option key={gender} value={gender}>
              {gender}
            </option>
          ))}
        </select>
      </div>

      {/* Тип запроса */}
      <div className="form-field form-field--mt">
        <label className="form-label" htmlFor="requestType">
          Тип запроса
        </label>
        <select
          id="requestType"
          className="form-select"
          {...register("requestType")}
        >
          {requestTypesOptions.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Особые потребности */}
      <div className="form-field form-field--mt">
        <label className="form-label" htmlFor="specialNeeds">
          Особые потребности
        </label>
        <select
          id="specialNeeds"
          className="form-select"
          {...register("needs")}
        >
          <option value="">Нет</option>
          {specialNeedsList.map((need) => (
            <option key={need} value={need}>
              {need}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="form-submit-btn">
        Опубликовать кота
      </button>
    </form>
  );
};