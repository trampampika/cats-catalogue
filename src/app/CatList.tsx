import { useMemo } from "react";
import { CatCell } from "../components/catCell/CatCell.tsx";
import { useCatContext } from "../app/context/CatContext.tsx";
import { isCatMatchFilters } from "../app/utils/filterCats.ts";
interface CatListProps {
  searchQuery: string;
}

export const CatList = ({ searchQuery }: CatListProps) => {
  const { allCats, filters } = useCatContext();

  const displayedCats = useMemo(() => {
    let result = allCats.filter((cat) => isCatMatchFilters(cat, filters));
    if (searchQuery.trim()) {
      result = result.filter((cat) =>
        cat.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return result;
  }, [allCats, filters, searchQuery]);

  if (displayedCats.length === 0) {
    return (
      <div
        className="empty-state"
        style={{
          gridColumn: "1 / -1",
          textAlign: "center",
          padding: "40px",
          color: "#999",
        }}
      >
        Коты не найдены по заданным критериям.
      </div>
    );
  }

  return (
    <div className="cat-cells-grid-wrapper">
      {displayedCats.map((cat) => (
        <CatCell key={cat.id} cat={cat} />
      ))}
    </div>
  );
};