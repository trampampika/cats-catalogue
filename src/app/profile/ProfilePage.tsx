import { useNavigate } from "react-router-dom";
import { CatSection } from "./CatSection";
import { MyCatSection } from "./MyCatSection";
import { useCatContext } from "../context/CatContext.tsx";
import "./ProfilePage.css";

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();


  const {
    likedCats,
    catsForMeeting,
    catsForBreeding,
    userAddedCats,
    likedHandlers,
    meetingHandlers,
    breedingHandlers,
    userAddedHandlers,
    handleCatClick,
    handlePublishCat,
    handleUnpublishCat,
  } = useCatContext();

  // 👇 Данные пользователя (в будущем можно получать из контекста/пропсов)
  const firstName = "Иван";
  const lastName = "Иванов";
  const role = "Владелец котов";
  const avatarUrl = "https://i.pravatar.cc/150?img=11";
  const defaultAvatar = "https://via.placeholder.com/150?text=👤";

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

      <div className="profile-page__layout">
        {/* Левый блок (сайдбар) */}
        <div className="profile-page__sidebar">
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

            <div className="form-group form-group--mt">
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

        {/* Правый блок (профиль) */}
        <div className="profile-page">
          <CatSection
            title="Избранные коты"
            icon="❤️"
            cats={likedCats}
            onRemove={likedHandlers.remove}
            onCatClick={handleCatClick}
          />
          <CatSection
            title="Коты для встречи"
            icon="🤝"
            cats={catsForMeeting}
            onRemove={meetingHandlers.remove}
            onCatClick={handleCatClick}
          />
          <CatSection
            title="Коты для разведения"
            icon="🐱"
            cats={catsForBreeding}
            onRemove={breedingHandlers.remove}
            onCatClick={handleCatClick}
          />
          <div>
            <MyCatSection
              title="Мои коты"
              icon="📝"
              cats={userAddedCats}
              onRemove={userAddedHandlers.remove}
              onCatClick={handleCatClick}
              onPublishCat={handlePublishCat}
              onAddUserAdded={userAddedHandlers.add}
              onUnpublishCat={handleUnpublishCat}
            />
          </div>
        </div>
      </div>
    </div>
  );
};