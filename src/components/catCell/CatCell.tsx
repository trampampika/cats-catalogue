import { useState } from "react";
import { getOverlayStyle } from "./overlayStyle";
import type { CatCellProps } from "./CatCellType.ts";

export const CatCell = ({
  style,
  name,
  requestTypes,
  gender,
  age,
  city,
  specialNeeds,
  color,
}: CatCellProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={style}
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
