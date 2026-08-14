import { useMemo } from "react";
import { CatCell } from "./CatCell.tsx";
import { useCatContext } from "../../app/providers/CatProvider.tsx";
import { isCatMatchFilters } from "../../features/cat-catalog/filterCats.ts";
import styles from "./CatList.module.css";

interface CatListProps {
  searchQuery: string;
}

export const CatList = ({ searchQuery }: CatListProps) => {
  const { allCats, filters } = useCatContext();

  const displayedCats = useMemo(() => {
    let result = allCats.filter((cat) => isCatMatchFilters(cat, filters));

    const query = searchQuery.trim().toLowerCase();

    if (query) {
      result = result.filter((cat) =>
        cat.name.trim().toLowerCase().startsWith(query)
      );
    }

    return result;
  }, [allCats, filters, searchQuery]);

  return (
    <div className="cat-cells-grid-wrapper">
      {displayedCats.length === 0 ? (
        <div className={styles.emptyState}>
          Коты не найдены по заданным критериям.
        </div>
      ) : (
        displayedCats.map((cat) => <CatCell key={cat.id} cat={cat} />)
      )}
    </div>
  );
};