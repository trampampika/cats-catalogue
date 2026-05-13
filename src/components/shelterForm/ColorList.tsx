import type { ChangeEvent } from 'react';

// 🔹 Пропсы для дочернего компонента
interface ColorCheckboxProps {
  colorName: string;
  checked: boolean | undefined;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

// 🔹 Пропсы для основного компонента
interface ColorListProps {
  catColorsList: string[];
  colors?: string[]; // опционально, т.к. используется `colors || []`
  onToggle: (nextColors: string[]) => void;
}

// 🔹 Сам компонент (без React.FC — современный подход)
export const ColorList = ({ catColorsList, colors, onToggle }: ColorListProps) => (
  <>
    {catColorsList.map((colorName) => (
      <ColorCheckbox
        key={colorName}
        colorName={colorName}
        checked={colors?.includes(colorName)}
        onChange={(e) => {
          const current = colors || [];
          const next = e.target.checked
            ? [...current, colorName]
            : current.filter((c) => c !== colorName);
          onToggle(next);
        }}
      />
    ))}
  </>
);

const ColorCheckbox = ({ colorName, checked, onChange }: ColorCheckboxProps) => (
  <label style={{ cursor: "pointer" }}>
    <input type="checkbox" checked={checked} onChange={onChange} /> {colorName}
  </label>
);