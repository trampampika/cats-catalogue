import { inputStyle, searchContainerStyle } from "../main_style.ts";

interface InputSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export const InputSearch = ({ value, onChange }: InputSearchProps) => {


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const filtered = e.target.value.replace(/[^a-zA-Zа-яА-ЯёЁ0-9]/g, "");
    onChange(filtered);
  };

  return (
    <div className="search-container" style={searchContainerStyle}>
      <input
        name="cat-search"
        type="text"
        style={inputStyle}
        onChange={handleChange}
        value={value}
        placeholder="Поиск по имени..."
      />
    </div>
  );
};