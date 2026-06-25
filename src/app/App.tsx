import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { ShelterForm } from "../components/shelterForm/shelter-form.tsx";
import { CatList } from "./CatList.tsx";
import { InputSearch } from "../app/inputSearch.tsx";
import { CatDetailModal } from "../components/catDetailModal/CatDetailModal.tsx";
import { ProfilePage } from "./profile/ProfilePage.tsx";
import { ProfileIcon } from "./ProfileIcon.tsx";

export default function App() {
  const [inputValue, setInputValue] = useState("");

  return (
    <>
      <ProfileIcon />

      <Routes>
        <Route
          path="/"
          element={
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
          }
        />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>

      <CatDetailModal />
    </>
  );
}