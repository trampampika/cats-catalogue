import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ShelterForm } from "../features/shelter-form/shelter-form.tsx";
import { CatList } from "../features/cat-catalog/CatList.tsx";
import { InputSearch } from "../shared/ui/inputSearch.tsx";
import { CatDetailModal } from "../features/cat-detail-modal/CatDetailModal.tsx";
import { ProfilePage } from "../pages/profile/ProfilePage.tsx";
import { ProfileIcon } from "../shared/ui/ProfileIcon.tsx";

export default function App() {
  const [inputValue, setInputValue] = useState("");
  const location = useLocation();

  useEffect(() => {
    setInputValue("");
  }, [location.pathname]);

  return (
    <>
      <ProfileIcon
        style={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 1000,
        }}
      />

      <Routes>
        <Route
          path="/"
          element={
            <div>
              <div>
                <InputSearch
                  value={inputValue}
                  onChange={setInputValue}
                />
                <div className="cells-grid-wrapper">
                  <ShelterForm />
                  <CatList searchQuery={inputValue} />
                </div>
              </div>
            </div>
          }
        />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>

      <CatDetailModal />
    </>
  );
}