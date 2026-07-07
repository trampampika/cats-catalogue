import { useState, useMemo } from "react";
import type { ChangeEvent } from "react";
import type { AutocompleteInputProps } from "./autoCompleateTypes.ts";
import './AutocompleteInput.css';

export const AutocompleteInput = ({
  value = "",
  onChange,
  options,
  isDisabled = true,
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
    if (isDisabled) return;
    const val = e.target.value;
    onChange(val);
    setIsOpen(true);
  };

  const handleSelect = (option: string) => {
    if (isDisabled) return;
    onChange(option);
    setIsOpen(false);
  };

  const handleBlur = () => {
    setTimeout(() => setIsOpen(false), 150);
  };

  return (
    <div className="autocomplete-container">
      <input
        disabled={isDisabled}
        type="text"
        value={value}
        onChange={handleInputChange}
        onBlur={handleBlur}
        onFocus={() => !isDisabled && setIsOpen(true)}
        placeholder="Начните вводить..."
        className={`autocomplete-input ${isDisabled ? 'disabled' : ''}`}
      />
      {isOpen && !isDisabled && filteredOptions.length > 0 && (
        <ul className="autocomplete-list">
          {filteredOptions.map((opt) => (
            <li
              key={opt}
              onClick={() => handleSelect(opt)}
              className="autocomplete-list-item"
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
      {isOpen && !isDisabled && value && filteredOptions.length === 0 && (
        <div className="autocomplete-not-found">Ничего не найдено</div>
      )}
    </div>
  );
};