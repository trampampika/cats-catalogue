import { Controller, useForm } from "react-hook-form";
import { PhotoUploaderModal } from "./PhotoUploaderModal";
import type { Cat } from "../types";

interface NewCatAddFormProps {
  onPublishCat?: (cat: Cat) => void;
  onRemoveCat?: (cat: Cat) => void;
  userAddedCats?: Cat[];
  onAddUserAdded?: (cat: Cat) => void;
}

interface CatFormData {
  photos: Cat | string | null;
  name: string;
  age: number;
  city: string;
  color: string;
  gender: string;
  requestType: string;
  specialNeeds: string;
}

export const NewCatAddForm = ({ onPublishCat, onRemoveCat, userAddedCats = [], onAddUserAdded }: NewCatAddFormProps) => {
  const { control, handleSubmit, register, reset } = useForm<CatFormData>({
    defaultValues: {
      photos: null,
      name: "",
      age: 1,
      city: "",
      color: "",
      gender: "",
      requestType: "Компаньон",
      specialNeeds: "",
    },
  });

  const onSubmit = (data: CatFormData) => {
    console.log('Форма отправлена, данные:', data);
    
    // Извлекаем base64 строку из photos
    let imgData: string | null = null;
    
    if (data.photos) {
      if (typeof data.photos === 'string') {
        // Если photos уже строка (base64)
        imgData = data.photos;
      } else if (typeof data.photos === 'object' && 'img' in data.photos) {
        // Если photos это объект Cat, извлекаем img
        imgData = data.photos.img as string;
      }
    }

    if (!imgData) {
      console.log('Фото не выбрано');
      return;
    }

    // Создаем объект кота из данных формы
    const newCat: Cat = {
      id: `user-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      img: imgData,
      name: data.name || "Без имени",
      age: data.age,
      city: data.city || "Не указан",
      color: data.color || "Не указан",
      gender: data.gender || "Не указан",
      requestType: data.requestType,
      specialNeeds: data.specialNeeds || "Нет",
    };

    console.log('Создан новый кот:', newCat);

    if (onPublishCat) {
      console.log('Вызываем onPublishCat!');
      onPublishCat(newCat);
    }
    
    if (onAddUserAdded) {
      console.log('Вызываем onAddUserAdded!');
      onAddUserAdded(newCat);
    }

    // Сбрасываем форму после успешной отправки
    reset();
  };

  const handleRemoveCat = (cat: Cat) => {
    if (onRemoveCat) {
      onRemoveCat(cat);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Загрузка фото */}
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

        {/* Имя кота */}
        <div style={{ marginTop: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
            Имя кота
          </label>
          <input
            {...register("name")}
            placeholder="Введите имя кота"
            style={{ padding: '8px', width: '100%', border: '1px solid #e2e8f0', borderRadius: '6px' }}
          />
        </div>

        {/* Возраст */}
        <div style={{ marginTop: '12px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
            Возраст
          </label>
          <input
            type="number"
            {...register("age", { valueAsNumber: true })}
            min="0"
            max="30"
            style={{ padding: '8px', width: '100%', border: '1px solid #e2e8f0', borderRadius: '6px' }}
          />
        </div>

        {/* Город */}
        <div style={{ marginTop: '12px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
            Город
          </label>
          <input
            {...register("city")}
            placeholder="Введите город"
            style={{ padding: '8px', width: '100%', border: '1px solid #e2e8f0', borderRadius: '6px' }}
          />
        </div>

        {/* Окрас */}
        <div style={{ marginTop: '12px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
            Окрас
          </label>
          <select
            {...register("color")}
            style={{ padding: '8px', width: '100%', border: '1px solid #e2e8f0', borderRadius: '6px' }}
          >
            <option value="">Выберите окрас</option>
            <option value="Чёрно-белый">Чёрно-белый</option>
            <option value="Рыжий">Рыжий</option>
            <option value="Серый">Серый</option>
            <option value="Чёрный">Чёрный</option>
            <option value="Белый">Белый</option>
            <option value="Трёхцветный">Трёхцветный</option>
          </select>
        </div>

        {/* Пол */}
        <div style={{ marginTop: '12px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
            Пол
          </label>
          <select
            {...register("gender")}
            style={{ padding: '8px', width: '100%', border: '1px solid #e2e8f0', borderRadius: '6px' }}
          >
            <option value="">Выберите пол</option>
            <option value="Мужской">Мужской</option>
            <option value="Женский">Женский</option>
          </select>
        </div>

        {/* Тип запроса */}
        <div style={{ marginTop: '12px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
            Тип запроса
          </label>
          <select
            {...register("requestType")}
            style={{ padding: '8px', width: '100%', border: '1px solid #e2e8f0', borderRadius: '6px' }}
          >
            <option value="Компаньон">Компаньон</option>
            <option value="Племенной">Племенной</option>
            <option value="Для выставки">Для выставки</option>
          </select>
        </div>

        {/* Особые потребности */}
        <div style={{ marginTop: '12px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
            Особые потребности
          </label>
          <select
            {...register("specialNeeds")}
            style={{ padding: '8px', width: '100%', border: '1px solid #e2e8f0', borderRadius: '6px' }}
          >
            <option value="">Нет</option>
            <option value="Специальная диета">Специальная диета</option>
            <option value="Требуется лекарство">Требуется лекарство</option>
            <option value="Ограниченная подвижность">Ограниченная подвижность</option>
            <option value="Вирус лейкоза">Вирус лейкоза</option>
          </select>
        </div>
        
        <button 
          type="submit" 
          style={{ marginTop: '16px', padding: '8px 16px', cursor: 'pointer', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', width: '100%' }}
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