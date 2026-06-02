import { Controller, useForm } from "react-hook-form";
import { PhotoUploaderModal } from "./PhotoUploaderModal";
import type { Cat } from "../types";

interface NewCatAddFormProps {
  onPublishCat?: (cat: Cat) => void;
  onRemoveCat?: (cat: Cat) => void;
  userAddedCats?: Cat[]; // Список котов, добавленных пользователем
}

export const NewCatAddForm = ({ onPublishCat, onRemoveCat, userAddedCats = [] }: NewCatAddFormProps) => {
  const { control, handleSubmit } = useForm<{ photos: Cat | null }>({
    defaultValues: {
      photos: null,
    },
  });

  const onSubmit = (data: { photos: Cat | null }) => {
    console.log('Форма отправлена, данные:', data);
    
    if (data.photos && onPublishCat) {
      console.log('Вызываем onPublishCat!');
      onPublishCat(data.photos);
    } else {
      console.log('Фото не выбрано или onPublishCat не передан');
    }
  };

  const handleRemoveCat = (cat: Cat) => {
    if (onRemoveCat) {
      onRemoveCat(cat);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="photos"
          control={control}
          render={({ field }) => (
            <PhotoUploaderModal 
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />

        <select style={{ marginTop: '16px', padding: '8px', width: '100%' }}>
          <option value="">Выберите категорию</option>
          <option value="funny">Смешные</option>
          <option value="cute">Милые</option>
          <option value="sleepy">Сонные</option>
        </select>

        <select style={{ marginTop: '8px', padding: '8px', width: '100%' }}>
          <option value="">Выберите настроение</option>
          <option value="happy">Счастливый</option>
          <option value="grumpy">Сердитый</option>
          <option value="curious">Любопытный</option>
        </select>

        <select style={{ marginTop: '8px', padding: '8px', width: '100%' }}>
          <option value="">Выберите размер</option>
          <option value="small">Маленький</option>
          <option value="medium">Средний</option>
          <option value="large">Большой</option>
        </select>
        
        <button 
          type="submit" 
          style={{ marginTop: '16px', padding: '8px 16px', cursor: 'pointer' }}
        >
          Опубликовать кота
        </button>
      </form>

      {/* Список добавленных котов с кнопками удаления */}
      {userAddedCats.length > 0 && (
        <div style={{ marginTop: '24px' }}>
          <h4 style={{ marginBottom: '12px', fontSize: '14px', color: '#64748b' }}>
            Ваши коты ({userAddedCats.length})
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {userAddedCats.map((cat) => (
              <div 
                key={cat.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '8px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  background: '#f8fafc'
                }}
              >
                <img 
                  src={cat.img} 
                  alt={cat.name}
                  style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }}
                />
                <span style={{ flex: 1, fontSize: '14px', fontWeight: 500 }}>{cat.name}</span>
                <button
                  onClick={() => handleRemoveCat(cat)}
                  style={{
                    padding: '4px 12px',
                    background: '#fee2e2',
                    color: '#dc2626',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 500
                  }}
                >
                  Удалить
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};