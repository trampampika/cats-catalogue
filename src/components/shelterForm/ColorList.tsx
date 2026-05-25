import type { ChangeEvent } from "react";

interface ColorCheckboxProps {
  colorName: string;
  checked: boolean | undefined;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean; // ✅ Новый проп
}

interface ColorListProps {
  catColorsList: string[];
  colors?: string[];
  onToggle: (nextColors: string[]) => void;
  disabled?: boolean; // ✅ Опциональный проп для управления состоянием
}

// 🔹 Компонент списка цветов
export const ColorList = ({
  catColorsList,
  colors,
  onToggle,
  disabled,
}: ColorListProps) => (
  <>
    <div>
      {catColorsList.map((colorName) => (
        <ColorCheckbox
          key={colorName}
          colorName={colorName}
          checked={colors?.includes(colorName)}
          disabled={disabled} // ✅ Передаём disabled в чекбокс
          onChange={(e) => {
            if (disabled) return; // ✅ Защита от изменений
            const current = colors || [];
            const next = e.target.checked
              ? [...current, colorName]
              : current.filter((c) => c !== colorName);
            onToggle(next);
          }}
        />
      ))}
    </div>
  </>
);

// 🔹 Компонент отдельного чекбокса
const ColorCheckbox = ({
  colorName,
  checked,
  onChange,
  disabled = true, // ✅ По умолчанию отключено
}: ColorCheckboxProps) => (
  <div
    style={{
      cursor: disabled ? "not-allowed" : "pointer",
      color: disabled ? "#ccc" : undefined,
      opacity: disabled ? 0.7 : 1,
      transition: "opacity 0.2s",
    }}
  >
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      disabled={disabled} // ✅ Нативный атрибут disabled
    />{" "}
    {colorName}
  </div>
);
