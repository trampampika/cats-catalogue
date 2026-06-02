// src/app/profile/ProfilePage.tsx
import { useNavigate } from 'react-router-dom';
import type { Cat } from '../types';
import { CatSection } from './CatSection';
import { MyCatSection } from './MyCatSection';
import './ProfilePage.css';

export interface ProfilePageProps {
  likedCats: Cat[];
  catsForMeeting: Cat[];
  catsForBreeding: Cat[];
  userAddedCats: Cat[];
  onRemoveLiked: (cat: Cat) => void;
  onRemoveMeeting: (cat: Cat) => void;
  onRemoveBreeding: (cat: Cat) => void;
  onRemoveUserAdded: (cat: Cat) => void;
  onCatClick?: (cat: Cat) => void;
  onPublishCat?: (cat: Cat) => void; // ✅ Добавлено: публикация кота в каталоге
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
}) => {
  const navigate = useNavigate();

  const profileSectionHeaderStyle = {
    margin: '0 0 16px 0',
    fontSize: '18px',
    color: '#333',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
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
          onAddUserAdded = {onAddUserAdded}
        />
      </div>
    </div>
  );
};