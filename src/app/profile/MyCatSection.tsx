import { useState } from "react";
import { CatCard } from "./CatCard";
import { NewCatAddForm } from './NewCatAddForm';
import "./MyCatSection.css";
import type { CatSectionProps } from './types';

export const MyCatSection: React.FC<CatSectionProps> = ({
  title,
  icon,
  cats,
  onRemove,
  onCatClick,
  onPublishCat,
  onUnpublishCat,
  onAddUserAdded,
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  return (
    <section className="profile-section">
      <h3 className="profile-section__header">
        {icon} {title}
        <span className="profile-section__badge">{cats.length}</span>

        {/* 👇 Кнопка "+" для открытия формы */}
        <button
          type="button"
          className="my-cat-section__add-btn"
          onClick={() => setIsFormOpen(true)}
          title="Добавить кота"
          aria-label="Добавить кота"
        >
          +
        </button>
      </h3>

      {/* 👇 Модальное окно с формой */}
      {isFormOpen && (
        <div
          className="modal-overlay"
          onClick={handleCloseForm}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Кнопка закрытия */}
            <button
              type="button"
              className="modal-close-btn"
              onClick={handleCloseForm}
              aria-label="Закрыть"
            >
              ×
            </button>

            <h3 className="modal-title">
              ➕ Добавить нового кота
            </h3>

            <NewCatAddForm
              onPublishCat={onPublishCat}
              onAddUserAdded={onAddUserAdded}
              onSubmitSuccess={handleCloseForm}
            />
          </div>
        </div>
      )}

      {cats.length > 0 ? (
        <div className="profile-section__grid">
          {cats.map((cat) => (
            <CatCard
              key={cat.id}
              cat={cat}
              onRemove={onRemove}
              onCatClick={onCatClick}
              onUnpublishCat={onUnpublishCat}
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