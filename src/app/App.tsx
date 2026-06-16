// App.tsx
import { useState, useMemo, useCallback, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ShelterForm } from "../components/shelterForm/shelter-form.tsx";
import { CatCell } from "../components/catCell/CatCell.tsx";
import { isCatMatchFilters } from "./utils/filterCats.ts";
import { searchContainerStyle } from "../main_style.ts";
import { InputSearch } from "../app/inputSearch.tsx";
import { INITIAL_CATS } from "./data/catGenerator.ts";
import { INITIAL_FILTERS } from "./consts/filters.ts";
import { baseStyle } from "./consts/unsorted_consts.ts";
import { CatDetailModal } from "../components/catDetailModal/CatDetailModal.tsx";
import { ProfilePage } from "./profile/ProfilePage.tsx";
import { ProfileIcon } from "./ProfileIcon.tsx";
import type { ShelterFilters, Cat } from "./types.ts";
import { useCatListHandlers } from "./utils/useCatListHandlers.ts";

import { getFromStorage } from "./utils/useCatListHandlers.ts";

export default function App() {
  // === Фильтры и поиск ===
  const [filters, setFilters] = useState<ShelterFilters>(INITIAL_FILTERS);
  const [inputValue, setInputValue] = useState<string>("");

  // === Модалка с деталями кота ===
  const [selectedCat, setSelectedCat] = useState<Cat | null>(null);

  // === Списки котов в профиле ===
  const [likedCats, setLikedCats] = useState<Cat[]>([]);
  const [catsForMeeting, setCatsForMeeting] = useState<Cat[]>([]);
  const [catsForBreeding, setCatsForBreeding] = useState<Cat[]>([]);
  const [userAddedCats, setUserAddedCats] = useState<Cat[]>(() =>
    getFromStorage<Cat[]>("usersCats", []),
  );

  useEffect(() => {
    localStorage.setItem("usersCats", JSON.stringify(userAddedCats));
  }, [userAddedCats]);

  const [allCats, setAllCats] = useState<Cat[]>(() => [
    ...getFromStorage<Cat[]>("usersCats", []),
    ...INITIAL_CATS,
  ]);

  // === Хендлеры для списков профиля ===
  const likedHandlers = useCatListHandlers(setLikedCats);
  const meetingHandlers = useCatListHandlers(setCatsForMeeting);
  const breedingHandlers = useCatListHandlers(setCatsForBreeding);
  const userAddedHandlers = useCatListHandlers(setUserAddedCats);

  // === Фильтрация и поиск (derived state) ===
  const displayedCats = useMemo(() => {
    let result = allCats.filter((cat) => isCatMatchFilters(cat, filters));

    if (inputValue.trim()) {
      result = result.filter((cat) =>
        cat.name.toLowerCase().includes(inputValue.toLowerCase()),
      );
    }

    return result;
  }, [allCats, filters, inputValue]);

  // === Колбэки ===
  const handleSearchChange = useCallback((value: string) => {
    setInputValue(value);
  }, []);

  const handleCatClick = useCallback((cat: Cat) => {
    setSelectedCat(cat);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedCat(null);
  }, []);

  // === Публикация кота в общем каталоге ===
  const handlePublishCat = useCallback((cat: Cat) => {
    setAllCats((prev) => {
      // Защита от дубликатов по ID
      if (prev.some((existingCat) => existingCat.id === cat.id)) {
        return prev;
      }
      return [ cat,...prev];
    });
  }, []);

  // === Удаление кота из общего каталога (Отмена публикации) ===
  const handleUnpublishCat = useCallback((cat: Cat) => {
    setAllCats((prev) => prev.filter((c) => c.id !== cat.id));
  }, []);
  // === Разметка ===
  return (
    <>
      <ProfileIcon />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <div className="search-container" style={searchContainerStyle}>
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
              onRemoveLiked={likedHandlers.remove}
              onRemoveMeeting={meetingHandlers.remove}
              onRemoveBreeding={breedingHandlers.remove}
              onRemoveUserAdded={userAddedHandlers.remove}
              onAddUserAdded={userAddedHandlers.add}
              onCatClick={handleCatClick}
              onPublishCat={handlePublishCat}
              onUnpublishCat={handleUnpublishCat}
            />
          }
        />
      </Routes>

      {selectedCat && (
        <CatDetailModal
          cat={selectedCat}
          onClose={handleCloseDetail}
          // ❤️ Лайки
          isLiked={likedCats.some((c) => c.id === selectedCat.id)}
          onToggleLike={(cat) => {
            const isLiked = likedCats.some((c) => c.id === cat.id);
            if (isLiked) {
              likedHandlers.remove(cat);
            } else {
              likedHandlers.add(cat);
            }
          }}
          // 🤝 Встречи
          isInMeetingList={catsForMeeting.some((c) => c.id === selectedCat.id)}
          onAddToMeeting={meetingHandlers.add}
          // 🐱 Вязка
          isInBreedingList={catsForBreeding.some(
            (c) => c.id === selectedCat.id,
          )}
          onAddToBreeding={breedingHandlers.add}
        />
      )}
    </>
  );
}
