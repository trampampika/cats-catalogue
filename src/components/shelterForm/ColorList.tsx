import type { ChangeEvent } from "react";

interface ColorCheckboxProps {
  colorName: string;
  checked: boolean | undefined;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

interface ColorListProps {
  catColorsList: string[];
  colors?: string[]; // опционально, т.к. используется `colors || []`
  onToggle: (nextColors: string[]) => void;
}

// 🔹 Сам компонент (без React.FC — современный подход)
export const ColorList = ({
  catColorsList,
  colors,
  onToggle,
}: ColorListProps) => (
  <>
    <div>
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
    </div>
  </>
);

const ColorCheckbox = ({
  colorName,
  checked,
  onChange,
}: ColorCheckboxProps) => (
  <div style={{ cursor: "pointer" }}>
    <input type="checkbox" checked={checked} onChange={onChange} /> {colorName}
  </div>
);
