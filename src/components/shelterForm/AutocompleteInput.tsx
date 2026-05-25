import { useState, useMemo } from "react";
import type { ChangeEvent } from "react";
import { autoConpleateStyle, ulStyle} from "./style/autocompleate_style.ts";
import type { AutocompleteInputProps } from "./autoCompleateTypes.ts";

export const AutocompleteInput = ({
  value = "",
  onChange,
  options,
  isDisabled = true, // ✅ По умолчанию отключено (было: false)
}: AutocompleteInputProps) => {

  const [isOpen, setIsOpen] = useState(false);

  const filteredOptions = useMemo(() => {
    if (!value) return options;

    const query = value.toLowerCase().trim();

    return options
      .filter((opt) => {
        const firstWord = opt.split(/[\s-]+/)[0]?.toLowerCase();
        return firstWord?.startsWith(query);
      })
      .sort((a, b) => a.localeCompare(b, "ru"));
  }, [value, options]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (isDisabled) return; // ✅ Защита от изменений
    const val = e.target.value;
    onChange(val);
    setIsOpen(true);
  };

  const handleSelect = (option: string) => {
    if (isDisabled) return; // ✅ Защита от изменений
    onChange(option);
    setIsOpen(false);
  };

  const handleBlur = () => {
    setTimeout(() => setIsOpen(false), 150);
  };

  return (
    <div style={{ position: "relative", width: "300px" }}>
      <input
        disabled={isDisabled}
        type="text"
        value={value}
        onChange={handleInputChange}
        onBlur={handleBlur}
        onFocus={() => !isDisabled && setIsOpen(true)} // ✅ Не открывать при фокусе, если отключено
        placeholder="Начните вводить..."
        style={{
          width: "100%",
          padding: "8px",
          boxSizing: "border-box",
          // ✅ Визуальная индикация отключенного состояния
          cursor: isDisabled ? "not-allowed" : "text",
          backgroundColor: isDisabled ? "#f5f5f5" : "#fff",
          color: isDisabled ? "#999" : undefined,
        }}
      />
      {isOpen && !isDisabled && filteredOptions.length > 0 && (
        <ul style={ulStyle}>
          {filteredOptions.map((opt) => (
            <li
              key={opt}
              onClick={() => handleSelect(opt)}
              style={{
                padding: "8px",
                cursor: isDisabled ? "not-allowed" : "pointer",
                color: isDisabled ? "#ffffff" : undefined,
                backgroundColor: isDisabled ? "#ffffff": "#ffffff"
              }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
      {isOpen && !isDisabled && value && filteredOptions.length === 0 && (
        <div style={autoConpleateStyle}>Ничего не найдено</div>
      )}
    </div>
  );
};