import { inputStyle } from "../main_style.ts";
import { useState, useEffect } from "react";

type InputSearchProps = {
  callback: (value: string) => void;
};

export const InputSearch = ({ callback }: InputSearchProps) => {
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const filtered = e.target.value.replace(/[^a-zA-Zа-яёА-ЯЁ0-9]/g, "");
    setInputValue(filtered);
  };

  useEffect(() => {
    callback(inputValue);
  }, [inputValue, callback]);

  return (
    <input
      name="cat-search"
      type="text"
      style={inputStyle}
      onChange={handleChange}
      value={inputValue}
      placeholder="Поиск по имени..."
    />
  );
};