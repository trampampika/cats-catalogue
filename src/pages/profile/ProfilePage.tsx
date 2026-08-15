import { useNavigate } from "react-router-dom";
import { CatSection } from "./my-cats/CatSection.tsx";
import { MyCatSection } from "./my-cats/MyCatSection.tsx";
import { useCatContext } from "../../app/providers/CatProvider.tsx";
import freddieAvatar from "../../assets/images/profileAvatar/freddie-mercury-cats.jpg";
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

  const firstName = "Иван";
  const lastName = "Иванов";
  const role = "Владелец котов";
  const avatarUrl = freddieAvatar;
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
      <div className="profile-page__layout">
        <div className="profile-page__sidebar">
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

          <div className="profile-form">
            <div className="form-group">
              <div />
            </div>
            <div className="card-minimal">
              <div className="info-row">
                <span className="label">Дата рождения:</span>
                <span>8 марта 1991</span>
              </div>
              <div className="info-row">
                <span className="label">Телефон:</span>
                <span>+7 999 999 999</span>
              </div>
              <div className="info-row">
                <span className="label">Email:</span>
                <span>Ivan Ivanov</span>
              </div>
              <div className="info-row">
                <span className="label">Адрес:</span>
                <span>Babulya Home 1</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-page">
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
        </div>
      </div>
    </div>
  );
};
