// src/app/profile/CatSection.tsx
import type { Cat } from '../types';
import { CatCard } from './CatCard';

export interface CatSectionProps {
  title: string;
  icon: string;
  cats: Cat[];
  onRemove: (cat: Cat) => void;
  onCatClick?: (cat: Cat) => void;
}

export const CatSection: React.FC<CatSectionProps> = ({
  title,
  icon,
  cats,
  onRemove,
  onCatClick,
}) => (
  <section className="profile-section">
    <h3 className="profile-section__header">
      {icon} {title}
      <span className="profile-section__badge">{cats.length}</span>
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