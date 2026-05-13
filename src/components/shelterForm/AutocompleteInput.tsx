import { useState, useMemo } from "react";
import type { ChangeEvent } from "react";
import { autoConpleateStyle, ulStyle} from "./style/autocompleate_style.ts";
import type { AutocompleteInputProps } from "./autoCompleateTypes.ts";


export const AutocompleteInput = ({  value = "",  onChange,  options,  isDisabled = false}: AutocompleteInputProps) => {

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
    const val = e.target.value;
    onChange(val);
    setIsOpen(true);
  };

const handleSelect = (option: string) => {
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
        onFocus={() => setIsOpen(true)}
        placeholder="Начните вводить..."
        style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
      />
      {isOpen && filteredOptions.length > 0 && (
        <ul style={ulStyle}>
          {filteredOptions.map((opt) => (
            <li
              key={opt}
              onClick={() => handleSelect(opt)}
              style={{ padding: "8px", cursor: "pointer" }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
      {isOpen && value && filteredOptions.length === 0 && (
        <div style={autoConpleateStyle}>Ничего не найдено</div>
      )}
    </div>
  );
};
