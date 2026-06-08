// src/app/profile/ProfilePage.tsx
import { useNavigate } from "react-router-dom";
import type { Cat } from "../types";
import { CatSection } from "./CatSection";
import { MyCatSection } from "./MyCatSection";
import "./ProfilePage.css";

export interface ProfilePageProps {
  likedCats: Cat[];
  catsForMeeting: Cat[];
  catsForBreeding: Cat[];
  userAddedCats: Cat[];
  onRemoveLiked: (cat: Cat) => void;
  onRemoveMeeting: (cat: Cat) => void;
  onRemoveBreeding: (cat: Cat) => void;
  onRemoveUserAdded: (cat: Cat) => void;
  onAddUserAdded: (cat: Cat) => void;
  onCatClick?: (cat: Cat) => void;
  onPublishCat?: (cat: Cat) => void;
  onUnpublishCat?: (cat: Cat) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  likedCats,
  catsForMeeting,
  catsForBreeding,
  userAddedCats,
  onRemoveLiked,
  onRemoveMeeting,
  onRemoveBreeding,
  onRemoveUserAdded,
  onAddUserAdded,
  onCatClick,
  onPublishCat,
  onUnpublishCat,
}) => {
  const navigate = useNavigate();

  // 👇 Данные пользователя (в будущем можно получать из контекста/пропсов)
  const firstName = "Иван";
  const lastName = "Иванов";
  const role = "Владелец котов";
  const avatarUrl = "https://i.pravatar.cc/150?img=11"; // Пример ссылки
  const defaultAvatar = "https://via.placeholder.com/150?text=👤";

  const profileSectionHeaderStyle = {
    margin: "0 0 16px 0",
    fontSize: "18px",
    color: "#333",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  return (
    <div className="profile-page">
      <button
        className="profile-page__back-button"
        onClick={() => navigate(-1)}
        aria-label="Назад"
        type="button"
      >
        ← Назад
      </button>
      <h2 className="profile-page__title">👤 Личный кабинет</h2>
      <div
        style={{
          display: "flex",
          gap: "24px",
          margin: "0 auto",
          maxWidth: "100%",
          padding: "20px",
        }}
      >
        {/* Левый блок (сайдбар) */}
        <div style={{ width: "500px", flexShrink: 0, padding: "16px" }}>
          {/* 👇 Карточка пользователя */}
          <div className="user-profile-card">
            <div className="user-profile-card__avatar-wrapper">
              <img
                src={avatarUrl}
                alt={`Фото профиля ${firstName} ${lastName}`}
                className="user-profile-card__avatar"
                onError={(e) => {
                  e.currentTarget.src = defaultAvatar;
                }}
              />
            </div>

            <div className="user-profile-card__info">
              <h3 className="user-profile-card__name">
                {firstName} {lastName}
              </h3>
              <p className="user-profile-card__status">{role}</p>
            </div>
          </div>

          {/* 👇 Поля с именем и фамилией (read-only) */}
          <div className="profile-form">
            <div className="form-group">
              <label htmlFor="firstName">Имя</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={firstName}
                readOnly
                className="profile-input"
              />
            </div>

            <div className="form-group" style={{ marginTop: "12px" }}>
              <label htmlFor="lastName">Фамилия</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={lastName}
                readOnly
                className="profile-input"
              />
            </div>
          </div>
        </div>
        {/* ⬆️ ВОТ ЭТОТ </div> БЫЛ ПРОПУЩЕН В ВАШЕМ КОДЕ ⬆️ */}

        {/* Правый блок (профиль) */}
        <div className="profile-page">

          <CatSection
            title="Избранные коты"
            icon="❤️"
            cats={likedCats}
            onRemove={onRemoveLiked}
            onCatClick={onCatClick}
          />
          <CatSection
            title="Коты для встречи"
            icon="🤝"
            cats={catsForMeeting}
            onRemove={onRemoveMeeting}
            onCatClick={onCatClick}
          />
          <CatSection
            title="Коты для разведения"
            icon="🐱"
            cats={catsForBreeding}
            onRemove={onRemoveBreeding}
            onCatClick={onCatClick}
          />
          <div>
            <MyCatSection
              title="Мои коты"
              icon="📝"
              cats={userAddedCats}
              onRemove={onRemoveUserAdded}
              onCatClick={onCatClick}
              style={profileSectionHeaderStyle}
              onPublishCat={onPublishCat}
              onAddUserAdded={onAddUserAdded}
              onUnpublishCat={onUnpublishCat}
            />
          </div>
        </div>
      </div>{" "}
    </div>
  );
};
