import { useState } from 'react';
import { getOverlayStyle } from './overlayStyle';
export const CatCell = ({
  style,
  name,
  requestTypes,
  gender,
  age,
  city,
  specialNeeds,
  color,
  onClick,
}: CatCellProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{ ...style, cursor: onClick ? "pointer" : "default" }} // 👈 Визуальный курсор
      onClick={onClick} // 🔥 ГЛАВНОЕ ИСПРАВЛЕНИЕ: вешаем обработчик
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={getOverlayStyle(isHovered)}>
        <h3 style={{ margin: "0 0 10px 0" }}>{name}</h3>
        <p style={{ margin: 0 }}>
          {requestTypes} {gender} {city} Возраст: {age} {specialNeeds} {color}
        </p>
      </div>
    </div>
  );
};