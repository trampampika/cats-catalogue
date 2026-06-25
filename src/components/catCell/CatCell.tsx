import { useState } from 'react';
import { getOverlayStyle } from './overlayStyle';
import { useCatContext } from '../../app/context/CatContext.tsx';
import type { Cat } from '../../app/types.ts';
import { baseStyle } from '../../app/consts/unsorted_consts.ts';

interface CatCellProps {
  cat: Cat;
}

export const CatCell = ({ cat }: CatCellProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { handleCatClick } = useCatContext();

  // Вычисляем стили внутри компонента
  const cellStyle = {
    ...baseStyle,
    backgroundImage: `url(${cat.img})`,
    cursor: "pointer",
  };

  // Деструктурируем поля кота для отображения
  const { name, requestType, gender, age, city, specialNeeds, color } = cat;

  // Форматируем requestType (может быть строкой или массивом)
  const requestTypesDisplay = Array.isArray(requestType)
    ? requestType.join(", ")
    : requestType || "";

  return (
    <div
      style={cellStyle}
      onClick={() => handleCatClick(cat)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={getOverlayStyle(isHovered)}>
        <h3 style={{ margin: "0 0 10px 0" }}>{name}</h3>
        <p style={{ margin: 0 }}>
          {requestTypesDisplay} {gender} {city} Возраст: {age} {specialNeeds} {color}
        </p>
      </div>
    </div>
  );
};