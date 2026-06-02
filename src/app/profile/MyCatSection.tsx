// src/app/profile/MyCatSection.tsx
import type { Cat } from "../types";
import { CatCard } from "./CatCard";
import { NewCatAddForm } from './NewCatAddForm';

export interface MyCatSectionProps {
  title: string;
  icon: string;
  cats: Cat[];
  onRemove: (cat: Cat) => void;
  onCatClick?: (cat: Cat) => void;
  style?: React.CSSProperties;
  onPublishCat?: (cat: Cat) => void;
  onAddUserAdded?: (cat: Cat) => void;
}

export const MyCatSection: React.FC<MyCatSectionProps> = ({
  title,
  icon,
  cats,
  onRemove,
  onCatClick,
  style,
  onPublishCat,
  onAddUserAdded
}) => {
  console.log('MyCatSection cats:', cats); // ✅ Логирование массива котов
  
  return (
    <section className="profile-section">
      <h3 className="profile-section__header" style={style}>
        {icon} {title}
        <span className="profile-section__badge">{cats.length}</span>
        <NewCatAddForm onPublishCat={onPublishCat} onAddUserAdded = {onAddUserAdded}/>
      </h3>

      {cats.length > 0 ? (
        <div className="profile-section__grid">
          {cats.map((cat) => (
            <CatCard
              key={cat.id}
              cat={cat}
              onRemove={onRemove}
              onCatClick={onCatClick}
            />
          ))}
        </div>
      ) : (
        <div className="profile-section__empty">
          {icon} Пока нет котов в этой категории
        </div>
      )}
    </section>
  );
};