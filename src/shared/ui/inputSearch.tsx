import './inputSearch.css';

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
    <div className="search-container">
      <input
        name="cat-search"
        type="text"
        onChange={handleChange}
        value={value}
        placeholder="Поиск по имени..."
      />
    </div>
  );
};