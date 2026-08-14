import type { CSSProperties } from 'react';

export const getOverlayStyle = (isHovered: boolean): CSSProperties => ({
  fontSize: "10px",
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: "rgba(255, 255, 255, 0.72)",
  color: "rgba(42, 64, 131, 0.7)",
  padding: "20px",
  boxSizing: "border-box",
  maxHeight: "110%",
  transform: isHovered ? "translateY(0)" : "translateY(100%)",
  transition: "transform 0.3s ease-in-out",
});