import { InputSearch } from "../../shared/ui/inputSearch";
import { CatList } from "./CatList";

interface CatCatalogProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function CatCatalog({ searchQuery, onSearchChange }: CatCatalogProps) {
  return (
    <div>
      <InputSearch value={searchQuery} onChange={onSearchChange} />
      <CatList searchQuery={searchQuery} />
    </div>
  );
}