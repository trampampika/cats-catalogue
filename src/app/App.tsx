import { useState, useMemo } from "react";
import { ShelterForm } from "../components/shelterForm/shelter-form.tsx";
import { CatCell } from "../components/catCell/CatCell.tsx";
import { isCatMatchFilters } from "./utils/filterCats.ts";
import { searchСontainerStyle } from "../main_style.ts";
import { InputSearch } from "../app/inputSearch.tsx";
import { INITIAL_CATS } from "./data/catGenerator.ts";
import { INITIAL_FILTERS } from "./consts/filters.ts";
import { baseStyle } from "./consts/unsorted_consts.ts";

import type { ShelterFilters } from "./types.ts";

export default function App() {
  const [filters, setFilters] = useState<ShelterFilters>(INITIAL_FILTERS);
  const [inputValue, setInputValue] = useState<string>("");


  const callback = (value: string) => {
    setInputValue(value);
  };


  const displayedCats = useMemo(() => {
    let filteredCats = INITIAL_CATS.filter((cat) =>
      isCatMatchFilters(cat, filters),
    );

    if (inputValue) {
      filteredCats = filteredCats.filter((cat) =>
        cat.name.toLowerCase().startsWith(inputValue.toLowerCase()),
      );
    }
 console.log(filters, "filters");
    return filteredCats;
  }, [filters, inputValue]);
 

  return (
    <div>
      <div className="search-container" style={searchСontainerStyle}>
        <InputSearch callback={callback} />
      </div>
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
                age={cat.age}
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
    </div>
  );
}
