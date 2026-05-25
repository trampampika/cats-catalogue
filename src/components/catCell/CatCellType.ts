import type { MouseEventHandler } from "react";

export interface CatCellProps {
  style?: React.CSSProperties;
  age: number;
  name: string;
  requestTypes: string;
  gender: string;
  city: string;
  specialNeeds: string;
  color: string;
    onClick?: MouseEventHandler<HTMLDivElement>;
}