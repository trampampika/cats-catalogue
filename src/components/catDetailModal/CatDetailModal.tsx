// CatDetailModal.tsx
import { useEffect } from "react";
import { createPortal } from "react-dom";
import type { Cat } from "../types"; // 👈 Импорт из вашего types.ts

interface CatDetailModalProps {
  cat: Cat;
  onClose: () => void;
  isLiked?: boolean;              // 👈 Опционально: уже лайкнут?
  onToggleLike?: (cat: Cat) => void; // 👈 Опционально: переключить лайк
}

export function CatDetailModal({ 
  cat, 
  onClose, 
  isLiked = false, 
  onToggleLike 
}: CatDetailModalProps) {
  
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (typeof window === "undefined") return null;

  // 🔧 Безопасное преобразование requestType в строку
  const requestTypeDisplay = Array.isArray(cat.requestType)
    ? cat.requestType.join(", ")
    : cat.requestType || "";

  // 🎨 Стили для кнопки лайка
  const likeButtonStyle = {
    position: "absolute" as const,
    top: 8,
    left: 12,
    width: 36,
    height: 36,
    borderRadius: "50%",
    border: "2px solid #e0e0e0",
    background: isLiked ? "#ffebee" : "#fff",
    cursor: "pointer",
    fontSize: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s",
    zIndex: 1,
  };

  return createPortal(
    <div 
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          padding: 20,
          maxWidth: 500,
          width: "100%",
          maxHeight: "90vh",
          overflow: "auto",
          position: "relative",
          color: "#111",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 🔴 Кнопка закрытия */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 8,
            right: 12,
            background: "none",
            border: "none",
            fontSize: 24,
            cursor: "pointer",
            color: "#666",
            zIndex: 1,
          }}
          title="Закрыть"
        >
          ×
        </button>

        {/* ❤️ Кнопка лайка (показывается только если передан хендлер) */}
        {onToggleLike && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike(cat);
            }}
            style={likeButtonStyle}
            title={isLiked ? "Убрать из избранного" : "Добавить в избранное"}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = isLiked ? "#c62828" : "#f44336";
              e.currentTarget.style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#e0e0e0";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {isLiked ? "❤️" : "🤍"}
          </button>
        )}

        {/* 🖼 Изображение */}
        <img
          src={cat.img}
          alt={cat.name}
          style={{ 
            width: 350, 
            height: 350, 
            objectFit: "cover", 
            borderRadius: 8, 
            display: "block",
            margin: "0 auto 16px auto",
            background: "#f0f0f0",
          }}
          onError={(e) => { 
            (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x350?text=No+Image"; 
          }}
        />
        
        {/* 📋 Информация о коте */}
        <h2 style={{ margin: "0 0 12px", fontSize: 20, textAlign: "center" }}>
          {cat.name}
        </h2>
        
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "1fr 1fr", 
          gap: "8px 12px", 
          fontSize: 14, 
          marginBottom: 16,
          color: "#333",
        }}>
          <div><b style={{color:"#666"}}>Пол:</b> {cat.gender}</div>
          <div><b style={{color:"#666"}}>Возраст:</b> {cat.age}</div>
          <div><b style={{color:"#666"}}>Город:</b> {cat.city}</div>
          <div><b style={{color:"#666"}}>Окрас:</b> {cat.color}</div>
          <div><b style={{color:"#666"}}>Особые:</b> {cat.specialNeeds ? "Да" : "Нет"}</div>
          {requestTypeDisplay && (
            <div style={{gridColumn: "1/-1"}}>
              <b style={{color:"#666"}}>Запрос:</b> {requestTypeDisplay}
            </div>
          )}
        </div>

        {cat.description && (
          <p style={{margin: "0 0 20px", color: "#333", lineHeight: 1.5}}>
            {cat.description}
          </p>
        )}

        {/* 🔘 Кнопка закрытия внизу */}
        <button
          onClick={onClose}
          style={{
            width: "100%",
            padding: 12,
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 600,
            fontSize: 14,
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "#4338ca"}
          onMouseLeave={(e) => e.currentTarget.style.background = "#4f46e5"}
        >
          Закрыть
        </button>
      </div>
    </div>,
    document.body
  );
}