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
  onUnpublishCat?: (cat: Cat) => void; // 👈 ДОБАВЛЕНО
}

export const CatCard: React.FC<CatCardProps> = ({
  cat,
  onRemove,
  onCatClick,
  onUnpublishCat, // 👈 ДОБАВЛЕНО
}) => {
  const handleClick = () => onCatClick?.(cat);

  const handleRemoveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(cat);
  };

  // 👇 НОВЫЙ обработчик для отмены публикации
const handleUnpublishClick = (e: React.MouseEvent) => {
  e.stopPropagation();
  onUnpublishCat?.(cat);
  onRemove(cat); // 👈 Дополнительно удаляем из "Мои коты"
};

  return (
    <div
      className={`cat-card ${onCatClick ? 'cat-card--clickable' : ''}`}
      onClick={handleClick}
    >
      {/* Кнопка удаления из списка "Мои коты" */}
      <button
        className="cat-card__remove"
        onClick={handleRemoveClick}
        title="Удалить из списка"
        aria-label={`Удалить ${cat.name}`}
        type="button"
      >
        ×
      </button>

      {/* 👇 НОВАЯ кнопка: снять с публикации (показывается только если есть onUnpublishCat) */}
      {onUnpublishCat && (
        <button
          className="cat-card__unpublish"
          onClick={handleUnpublishClick}
          title="Снять с публикации"
          aria-label={`Снять с публикации ${cat.name}`}
          type="button"
        >
          🚫
        </button>
      )}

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