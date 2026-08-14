import { useController, type Control } from "react-hook-form";
import type { ShelterFormValues } from "../shelterSchema";
import { colorToKeywords } from '../fields/cityField/consts/unsorted_consts';

interface ColorFieldProps {
  control: Control<ShelterFormValues>;
  disabled?: boolean;
}

const AVAILABLE_COLORS = Object.keys(colorToKeywords);

export const ColorField = ({ control, disabled }: ColorFieldProps) => {
  const { field } = useController({
    name: "color",
    control,
  });

  const currentColors = field.value || [];

  const handleToggle = (color: string) => {
    const newColors = currentColors.includes(color)
      ? currentColors.filter((c) => c !== color)
      : [...currentColors, color];

    field.onChange(newColors);
  };

  return (
    <div className="color-field">
      <label>Окрас</label>
      <div className="color-options">
        {AVAILABLE_COLORS.map((color) => (
          <label key={color} className="color-option">
            <input
              type="checkbox"
              checked={currentColors.includes(color)}
              onChange={() => handleToggle(color)}
              disabled={disabled}
            />
            {color}
          </label>
        ))}
      </div>
    </div>
  );
};