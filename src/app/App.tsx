import { useState, useMemo, useCallback } from "react";
import { Routes, Route } from "react-router-dom";
import { ShelterForm } from "../components/shelterForm/shelter-form.tsx";
import { CatCell } from "../components/catCell/CatCell.tsx";
import { isCatMatchFilters } from "./utils/filterCats.ts";
import { searchСontainerStyle } from "../main_style.ts";
import { InputSearch } from "../app/inputSearch.tsx";
import { INITIAL_CATS } from "./data/catGenerator.ts";
import { INITIAL_FILTERS } from "./consts/filters.ts";
import { baseStyle } from "./consts/unsorted_consts.ts";
import { CatDetailModal } from "../components/catDetailModal/CatDetailModal.tsx";
import { ProfilePage } from "./profile/ProfilePage.tsx";
import { ProfileIcon } from "./ProfileIcon.tsx";
import type { ShelterFilters, Cat } from "./types.ts"; // 👈 импортируем Cat

export default function App() {
  // Фильтры и поиск
  const [filters, setFilters] = useState<ShelterFilters>(INITIAL_FILTERS);
  const [inputValue, setInputValue] = useState<string>("");

  // Модалка с деталями кота
  const [selectedCat, setSelectedCat] = useState<Cat | null>(null);

  // 🔼 Списки котов в профиле (поднятый стейт)
  const [likedCats, setLikedCats] = useState<Cat[]>([]);
  const [catsForMeeting, setCatsForMeeting] = useState<Cat[]>([]);
  const [catsForBreeding, setCatsForBreeding] = useState<Cat[]>([]);
  const [userAddedCats, setUserAddedCats] = useState<Cat[]>([]);

  // 🔼 Хендлеры для likedCats
  const addLikedCat = useCallback((cat: Cat) => {
    setLikedCats((prev) =>
      prev.some((c) => c.id === cat.id) ? prev : [...prev, cat],
    );
  }, []);
  const removeLikedCat = useCallback((cat: Cat) => {
    setLikedCats((prev) => prev.filter((c) => c.id !== cat.id));
  }, []);

  // 🔼 Хендлеры для catsForMeeting
  const addMeetingCat = useCallback((cat: Cat) => {
    setCatsForMeeting((prev) =>
      prev.some((c) => c.id === cat.id) ? prev : [...prev, cat],
    );
  }, []);
  const removeMeetingCat = useCallback((cat: Cat) => {
    setCatsForMeeting((prev) => prev.filter((c) => c.id !== cat.id));
  }, []);

  // 🔼 Хендлеры для catsForBreeding
  const addBreedingCat = useCallback((cat: Cat) => {
    setCatsForBreeding((prev) =>
      prev.some((c) => c.id === cat.id) ? prev : [...prev, cat],
    );
  }, []);
  const removeBreedingCat = useCallback((cat: Cat) => {
    setCatsForBreeding((prev) => prev.filter((c) => c.id !== cat.id));
  }, []);

  // 🔼 Хендлеры для userAddedCats
  const addUserAddedCat = useCallback((cat: Cat) => {
    setUserAddedCats((prev) =>
      prev.some((c) => c.id === cat.id) ? prev : [...prev, cat],
    );
  }, []);
  const removeUserAddedCat = useCallback((cat: Cat) => {
    setUserAddedCats((prev) => prev.filter((c) => c.id !== cat.id));
  }, []);

  // Поиск и фильтры
  const displayedCats = useMemo(() => {
    let result = INITIAL_CATS.filter((cat) => isCatMatchFilters(cat, filters));
    if (inputValue) {
      result = result.filter((cat) =>
        cat.name.toLowerCase().startsWith(inputValue.toLowerCase()),
      );
    }
    return result;
  }, [filters, inputValue]);

  // Колбэк для InputSearch
  const handleSearchChange = useCallback(
    (value: string) => setInputValue(value),
    [],
  );

  // Хендлеры модалки
  const handleCatClick = useCallback((cat: Cat) => setSelectedCat(cat), []);
  const handleCloseDetail = useCallback(() => setSelectedCat(null), []);

  return (
    <>
      <ProfileIcon />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <div className="search-container" style={searchСontainerStyle}>
                <InputSearch callback={handleSearchChange} />
              </div>
              <div
                className="cells-grid-wrapper"
                style={{ padding: "16px 24px" }}
              >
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
                        style={{
                          ...baseStyle,
                          backgroundImage: `url(${cat.img})`,
                        }}
                        onClick={() => handleCatClick(cat)}
                      />
                    ))
                  ) : (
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
                  )}
                </div>
              </div>
            </div>
          }
        />
        <Route
          path="/profile"
          element={
            <ProfilePage
              likedCats={likedCats}
              catsForMeeting={catsForMeeting}
              catsForBreeding={catsForBreeding}
              userAddedCats={userAddedCats}
              onRemoveLiked={removeLikedCat}
              onRemoveMeeting={removeMeetingCat}
              onRemoveBreeding={removeBreedingCat}
              onRemoveUserAdded={removeUserAddedCat}
              onCatClick={handleCatClick} // 👈 Передаём хендлер открытия модалки
            />
          }
        />
      </Routes>
      {selectedCat && (
        <CatDetailModal
          cat={selectedCat}
          onClose={handleCloseDetail}
          // 👇 Передаём статус лайка и хендлер
          isLiked={likedCats.some((c) => c.id === selectedCat.id)}
          onToggleLike={(cat) => {
            const isLiked = likedCats.some((c) => c.id === cat.id);
            if (isLiked) {
              removeLikedCat(cat);
            } else {
              addLikedCat(cat);
            }
          }}
        />
      )}
    </>
  );
}
