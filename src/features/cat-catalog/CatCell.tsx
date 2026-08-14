import { useState } from 'react';
import { getOverlayStyle } from '../cat-catalog/overlayStyle.ts';
import { useCatContext } from '../../app/providers/CatProvider.tsx';
import type { Cat } from '../../app/types.ts';
import { baseStyle } from '../../features/shelter-form/fields/cityField/consts/unsorted_consts.ts';


interface CatCellProps {
  cat: Cat;
}

export const CatCell = ({ cat }: CatCellProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { handleCatClick } = useCatContext();


  const cellStyle = {
    ...baseStyle,
    backgroundImage: `url(${cat.img})`,
    cursor: "pointer",
  };


  const { name, requestType, gender, age, city, specialNeeds, color } = cat;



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