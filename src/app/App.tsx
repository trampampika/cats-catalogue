import { useState, useMemo } from "react";
import { ShelterForm } from "../components/shelterForm/shelter-form.tsx";
import { CatCell } from "../components/catCell/CatCell.tsx";
import { isCatMatchFilters } from "./utils/filterCats.ts";
import { INITIAL_CATS } from "./data/catGenerator.ts";
import { INITIAL_FILTERS } from "./consts/filters.ts";
import { baseStyle } from "./consts/unsorted_consts.ts";

//вот здесь import { baseStyle } from "./consts/unsorted_consts.ts";
import type { ShelterFilters} from "./types.ts";

export default function App() {
  const [filters, setFilters] = useState<ShelterFilters>(INITIAL_FILTERS);

  const displayedCats = useMemo(() => {
    return INITIAL_CATS.filter((cat) => isCatMatchFilters(cat, filters));
  }, [filters]);

  return (
    <div className="cells-grid-wrapper">
      <ShelterForm
        onFilterChange={setFilters}
        initialFilters={INITIAL_FILTERS}
      />

      <div className="cat-cells-grid-wrapper">
        {displayedCats.length > 0 ? (
          displayedCats.map((cat) => (
            <CatCell
              key={cat.id}
              name={cat.name}
              requestTypes={cat.requestType}
              gender={cat.gender}
              city={cat.city}
              specialNeeds={cat.specialNeeds}
              color={cat.color}
              style={{ ...baseStyle, backgroundImage: `url(${cat.img})` }}
            />
          ))
        ) : (
          <div className="empty-state">
            Коты не найдены по заданным критериям.
          </div>
        )}
      </div>
    </div>
  );
}
