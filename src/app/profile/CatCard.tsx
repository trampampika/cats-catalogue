// src/app/profile/CatCard.tsx
import type { Cat } from '../types';

// 👇 Вспомогательная функция остаётся здесь — просто и удобно
const getAgeForm = (age: number): string => {
  if (age === 1) return 'год';
  if (age < 5) return 'года';
  return 'лет';
};

export interface CatCardProps {
  cat: Cat;
  onRemove: (cat: Cat) => void;
  onCatClick?: (cat: Cat) => void;
}

export const CatCard: React.FC<CatCardProps> = ({
  cat,
  onRemove,
  onCatClick,
}) => {
  const handleClick = () => onCatClick?.(cat);

  const handleRemoveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(cat);
  };

  return (
    <div
      className={`cat-card ${onCatClick ? 'cat-card--clickable' : ''}`}
      onClick={handleClick}
    >
      <button
        className="cat-card__remove"
        onClick={handleRemoveClick}
        title="Удалить из списка"
        aria-label={`Удалить ${cat.name}`}
        type="button"
      >
        ×
      </button>

      <img src={cat.img} alt={cat.name} className="cat-card__image" loading="lazy" />

      <div className="cat-card__info">
        <h4 className="cat-card__name">{cat.name}</h4>
        <p className="cat-card__meta">🎂 {cat.age} {getAgeForm(cat.age)}</p>
        <p className="cat-card__meta">📍 {cat.city}</p>
        {cat.color && <p className="cat-card__meta">🎨 {cat.color}</p>}
      </div>
    </div>
  );
};