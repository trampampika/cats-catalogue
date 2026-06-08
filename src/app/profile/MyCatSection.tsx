import { useState } from "react";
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
  onUnpublishCat?: (cat: Cat) => void;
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
  onUnpublishCat,
  onAddUserAdded,
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  return (
    <section className="profile-section">
      <h3 className="profile-section__header" style={style}>
        {icon} {title}
        <span className="profile-section__badge">{cats.length}</span>

        {/* 👇 Кнопка "+" для открытия формы */}
        <button
          type="button"
          className="my-cat-section__add-btn"
          onClick={() => setIsFormOpen(true)}
          title="Добавить кота"
          aria-label="Добавить кота"
          style={{
            marginLeft: 'auto',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: 'none',
            background: '#3b82f6',
            color: 'white',
            fontSize: '20px',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 4px rgba(59, 130, 246, 0.3)',
          }}
        >
          +
        </button>
      </h3>

      {/* 👇 Модальное окно с формой */}
      {isFormOpen && (
        <div
          className="modal-overlay"
          onClick={handleCloseForm}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '16px',
          }}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: '12px',
              padding: '24px',
              width: '100%',
              maxWidth: '480px',
              maxHeight: '90vh',
              overflowY: 'auto',
              position: 'relative',
            }}
          >
            {/* Кнопка закрытия */}
            <button
              type="button"
              onClick={handleCloseForm}
              aria-label="Закрыть"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'transparent',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: '#64748b',
                lineHeight: 1,
              }}
            >
              ×
            </button>

            <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '18px' }}>
              ➕ Добавить нового кота
            </h3>

            <NewCatAddForm
              onPublishCat={onPublishCat}
              onAddUserAdded={onAddUserAdded}
              onSubmitSuccess={handleCloseForm} // 👈 Автоматическое закрытие после submit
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