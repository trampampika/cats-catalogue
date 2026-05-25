// ProfilePage.tsx
import { useNavigate } from 'react-router-dom';
import type { Cat } from '../types';

interface ProfilePageProps {
  // Списки котов
  likedCats: Cat[];
  catsForMeeting: Cat[];
  catsForBreeding: Cat[];
  userAddedCats: Cat[];

  // Хендлеры удаления
  onRemoveLiked: (cat: Cat) => void;
  onRemoveMeeting: (cat: Cat) => void;
  onRemoveBreeding: (cat: Cat) => void;
  onRemoveUserAdded: (cat: Cat) => void;

  // 👇 Новый проп: клик по карточке кота
  onCatClick?: (cat: Cat) => void;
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
  onCatClick, // 👈 принимаем
}) => {
  const navigate = useNavigate();

  // ... (все стили без изменений) ...
  const sectionStyle = { marginBottom: '32px', padding: '20px', background: '#fff', borderRadius: '12px', border: '1px solid #e0e0e0' } as const;
  const headerStyle = { margin: '0 0 16px 0', fontSize: '18px', color: '#333', display: 'flex', alignItems: 'center', gap: '8px' } as const;
  const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px' } as const;
  
  const cardStyle = {
    position: 'relative' as const,
    background: '#f9f9f9',
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid #eee',
    transition: 'transform 0.2s',
    cursor: onCatClick ? 'pointer' : 'default', // 👈 курсор-рука, если можно кликнуть
  } as const;

  const imageStyle = { width: '100%', height: '140px', objectFit: 'cover' as const, display: 'block' } as const;
  const infoStyle = { padding: '8px' } as const;
  const nameStyle = { margin: '0 0 4px 0', fontSize: '14px', fontWeight: 600, color: '#333', whiteSpace: 'nowrap' as const, overflow: 'hidden', textOverflow: 'ellipsis' } as const;
  const metaStyle = { fontSize: '12px', color: '#666', margin: '2px 0' } as const;
  
  const removeButtonStyle = {
    position: 'absolute' as const, top: '4px', right: '4px', width: '28px', height: '28px',
    borderRadius: '50%', border: 'none', background: 'rgba(255, 255, 255, 0.9)',
    cursor: 'pointer', fontSize: '16px', lineHeight: '1', display: 'flex',
    alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s',
  } as const;

  const emptyStyle = { padding: '24px', textAlign: 'center' as const, color: '#999', fontSize: '14px', background: '#fafafa', borderRadius: '8px', border: '1px dashed #ddd' } as const;
  const badgeStyle = { display: 'inline-block', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 600, background: '#e3f2fd', color: '#1976d2', marginLeft: '8px' } as const;

  // 👇 Карточка кота с обработкой клика
  const CatCard = ({ cat, onRemove }: { cat: Cat; onRemove: (cat: Cat) => void }) => (
    <div 
      style={cardStyle}
      onClick={() => onCatClick?.(cat)} // 👈 Клик по карточке
      onMouseEnter={(e) => { if (onCatClick) e.currentTarget.style.transform = 'translateY(-4px)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(cat); }} // 👈 Стоп-пропагация для кнопки удаления
        style={removeButtonStyle}
        title="Удалить из списка"
        onMouseEnter={(e) => (e.currentTarget.style.background = '#ffebee')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)')}
      >
        ×
      </button>
      <img src={cat.img} alt={cat.name} style={imageStyle} />
      <div style={infoStyle}>
        <h4 style={nameStyle}>{cat.name}</h4>
        <p style={metaStyle}>🎂 {cat.age} {cat.age === 1 ? 'год' : cat.age < 5 ? 'года' : 'лет'}</p>
        <p style={metaStyle}>📍 {cat.city}</p>
        {cat.color && <p style={metaStyle}>🎨 {cat.color}</p>}
      </div>
    </div>
  );

  // Секция со списком (без изменений, кроме передачи onCatClick)
  const CatSection = ({
    title, icon, cats, onRemove,
  }: {
    title: string; icon: string; cats: Cat[]; onRemove: (cat: Cat) => void;
  }) => (
    <div style={sectionStyle}>
      <h3 style={headerStyle}>
        {icon} {title}
        <span style={badgeStyle}>{cats.length}</span>
      </h3>
      {cats.length > 0 ? (
        <div style={gridStyle}>
          {cats.map((cat) => (
            <CatCard key={cat.id} cat={cat} onRemove={onRemove} />
          ))}
        </div>
      ) : (
        <div style={emptyStyle}>
          {icon} Пока нет котов в этой категории
        </div>
      )}
    </div>
  );

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <button
        onClick={() => navigate(-1)}
        style={{ marginBottom: '24px', padding: '8px 16px', background: '#f0f0f0', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}
      >
        ← Назад
      </button>

      <h2 style={{ margin: '0 0 24px 0', fontSize: '24px' }}>👤 Личный кабинет</h2>

      <CatSection title="Избранные коты" icon="❤️" cats={likedCats} onRemove={onRemoveLiked} />
      <CatSection title="Коты для встречи" icon="🤝" cats={catsForMeeting} onRemove={onRemoveMeeting} />
      <CatSection title="Коты для разведения" icon="🐱" cats={catsForBreeding} onRemove={onRemoveBreeding} />
      <CatSection title="Мои коты" icon="📝" cats={userAddedCats} onRemove={onRemoveUserAdded} />
    </div>
  );
};