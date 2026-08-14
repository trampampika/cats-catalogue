import { Routes, Route } from "react-router-dom";
import { HomePage } from "../pages/home/HomePage";
import { ProfilePage } from "../pages/profile/ProfilePage";
import { ProfileIcon } from "../shared/ui/ProfileIcon";
import { CatDetailModal } from "../features/cat-detail-modal/CatDetailModal";

export function AppRouter() {
  return (
    <>
      <ProfileIcon />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>

      <CatDetailModal />
    </>
  );
}