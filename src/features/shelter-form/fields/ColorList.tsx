import type { ChangeEvent } from "react";
import './ColorList.css';

interface ColorCheckboxProps {
  colorName: string;
  checked: boolean | undefined;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

interface ColorListProps {
  catColorsList: string[];
  colors?: string[];
  onToggle: (nextColors: string[]) => void;
  disabled?: boolean;
}

export const ColorList = ({
  catColorsList,
  colors,
  onToggle,
  disabled,
}: ColorListProps) => (
  <div>
    {catColorsList.map((colorName) => (
      <ColorCheckbox
        key={colorName}
        colorName={colorName}
        checked={colors?.includes(colorName)}
        disabled={disabled} 
        onChange={(e) => {
          if (disabled) return;
          const current = colors || [];
          const next = e.target.checked
            ? [...current, colorName]
            : current.filter((c) => c !== colorName);
          onToggle(next);
        }}
      />
    ))}
  </div>
);

const ColorCheckbox = ({
  colorName,
  checked,
  onChange,
  disabled = true,
}: ColorCheckboxProps) => (
  <div className={`color-checkbox ${disabled ? 'disabled' : ''}`}>
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      disabled={disabled}
    />{" "}
    {colorName}
  </div>
);