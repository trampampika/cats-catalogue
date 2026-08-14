import type { Cat } from "../add-cat-form/types";

const getAgeForm = (age: number): string => {
  if (age === 1) return "год";
  if (age < 5) return "года";
  return "лет";
};

export interface CatCardProps {
  cat: Cat;
  onRemove: (cat: Cat) => void;
  onCatClick?: (cat: Cat) => void;
  onUnpublishCat?: (cat: Cat) => void;
}

export const CatCard: React.FC<CatCardProps> = ({
  cat,
  onRemove,
  onCatClick,
  onUnpublishCat,
}) => {
  const handleClick = () => onCatClick?.(cat);

  const handleRemoveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(cat);
  };

  const handleUnpublishClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUnpublishCat?.(cat);
    onRemove(cat);
  };

  return (
    <div
      className={`cat-card ${onCatClick ? "cat-card--clickable" : ""}`}
      onClick={handleClick}
    >
      {onUnpublishCat && (
        <button
          className="cat-card__remove"
          onClick={handleUnpublishClick}
          title="Снять с публикации"
          aria-label={`Снять с публикации ${cat.name}`}
          type="button"
        >
          🗑️
        </button>
      )}

      {!onUnpublishCat && (
        <button
          className="cat-card__remove"
          onClick={handleRemoveClick}
          title="Удалить кота"
          aria-label={`Удалить кота ${cat.name}`}
          type="button"
        >
          🗑️
        </button>
      )}

      <img
        src={cat.img}
        alt={cat.name}
        className="cat-card__image"
        loading="lazy"
      />

      <div className="cat-card__info">
        <h4 className="cat-card__name">{cat.name}</h4>
        <p className="cat-card__meta">
          🎂 {cat.age} {getAgeForm(cat.age)}
        </p>
        <p className="cat-card__meta">📍 {cat.city}</p>
        {cat.color && <p className="cat-card__meta">🎨 {cat.color}</p>}
      </div>
    </div>
  );
};
