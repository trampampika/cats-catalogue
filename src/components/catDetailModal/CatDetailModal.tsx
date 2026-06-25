import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useCatContext } from "../../app/context/CatContext.tsx";

export function CatDetailModal() {
  const {
    selectedCat,
    likedCats,
    catsForMeeting,
    catsForBreeding,
    handleCloseDetail,
    handleToggleLike,
    meetingHandlers,
    breedingHandlers,
  } = useCatContext();

  // Модалка сама проверяет, нужен ли ей рендеринг
  if (!selectedCat) return null;

  const cat = selectedCat;

  // Обработчик закрытия по Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && handleCloseDetail();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [handleCloseDetail]);

  // SSR-защита
  if (typeof window === "undefined") return null;

  // Вычисляем состояния прямо здесь
  const isLiked = likedCats.some((c) => c.id === cat.id);
  const isInMeetingList = catsForMeeting.some((c) => c.id === cat.id);
  const isInBreedingList = catsForBreeding.some((c) => c.id === cat.id);

  // 🔧 Безопасное извлечение requestType (строка или массив)
  const rawRequestType = Array.isArray(cat.requestType)
    ? cat.requestType.join(", ")
    : cat.requestType || "";

  // Нормализуем для логики: нижний регистр, без пробелов по краям
  const reqTypeNormalized = String(rawRequestType).toLowerCase().trim();

  // 🎨 Стили
  const likeButtonStyle = {
    position: "absolute" as const, top: 8, left: 12, width: 36, height: 36,
    borderRadius: "50%", border: "2px solid #e0e0e0",
    background: isLiked ? "#ffebee" : "#fff", cursor: "pointer",
    fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center",
    transition: "all 0.2s", zIndex: 1,
  } as const;

  const actionButtonStyle = (isActive: boolean, isAdded: boolean) => ({
    flex: 1,
    padding: "10px 12px",
    background: isAdded ? "#e8f5e9" : isActive ? "#4f46e5" : "#e0e0e0",
    color: isAdded ? "#2e7d32" : isActive ? "#fff" : "#999",
    border: `2px solid ${isAdded ? "#4caf50" : isActive ? "#4f46e5" : "#ccc"}`,
    borderRadius: 8,
    cursor: isActive || isAdded ? "pointer" : "not-allowed",
    fontWeight: 600,
    fontSize: 13,
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  } as const);

  // ✅ Гибкая логика отображения кнопок (поддерживает рус/англ/пустые значения)
  const showMeetingButton = 
    reqTypeNormalized === "" ||
    reqTypeNormalized === "meeting" ||
    reqTypeNormalized === "компаньон" ||
    reqTypeNormalized.includes("встреч") ||
    reqTypeNormalized === "for_meeting";

  const showBreedingButton = 
    reqTypeNormalized === "" ||
    reqTypeNormalized === "breeding" ||
    reqTypeNormalized === "вязка" ||
    reqTypeNormalized.includes("разведен") ||
    reqTypeNormalized === "for_breeding";

  return createPortal(
    <div 
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, padding: 20,
      }}
      onClick={handleCloseDetail}
    >
      <div
        style={{
          background: "#fff", borderRadius: 12, padding: 20,
          maxWidth: 500, width: "100%", maxHeight: "90vh", overflow: "auto",
          position: "relative", color: "#111",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 🔴 Кнопка закрытия (крестик) */}
        <button
          onClick={handleCloseDetail}
          style={{
            position: "absolute", top: 8, right: 12, background: "none",
            border: "none", fontSize: 24, cursor: "pointer", color: "#666", zIndex: 1,
            lineHeight: 1, padding: 0, width: 32, height: 32,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
          title="Закрыть"
        >
          ×
        </button>

        {/* ❤️ Кнопка лайка */}
        <button
          onClick={(e) => { e.stopPropagation(); handleToggleLike(cat); }}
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

        {/* 🖼 Изображение кота */}
        <img
          src={cat.img} alt={cat.name}
          style={{ 
            width: 350, height: 350, objectFit: "cover", borderRadius: 8,
            display: "block", margin: "0 auto 16px auto", background: "#f0f0f0",
          }}
          onError={(e) => { 
            (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x350?text=No+Image"; 
          }}
        />
        
        {/* 📋 Информация */}
        <h2 style={{ margin: "0 0 12px", fontSize: 20, textAlign: "center" }}>
          {cat.name}
        </h2>
        
        <div style={{ 
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px",
          fontSize: 14, marginBottom: 16, color: "#333",
        }}>
          <div><b style={{color:"#666"}}>Пол:</b> {cat.gender}</div>
          <div><b style={{color:"#666"}}>Возраст:</b> {cat.age}</div>
          <div><b style={{color:"#666"}}>Город:</b> {cat.city}</div>
          <div><b style={{color:"#666"}}>Окрас:</b> {cat.color}</div>
          <div><b style={{color:"#666"}}>Особые:</b> {cat.specialNeeds ? "Да" : "Нет"}</div>
          {rawRequestType && (
            <div style={{gridColumn: "1/-1"}}>
              <b style={{color:"#666"}}>Запрос:</b> {rawRequestType}
            </div>
          )}
        </div>

        {cat.description && (
          <p style={{margin: "0 0 20px", color: "#333", lineHeight: 1.5}}>
            {cat.description}
          </p>
        )}

        {/* 🔘 Кнопки действия: Встреча / Вязка */}
        {(showMeetingButton || showBreedingButton) && (
          <div style={{ 
            display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" as const 
          }}>
            {showMeetingButton && (
              <button
                onClick={(e) => { e.stopPropagation(); meetingHandlers.add(cat); }}
                style={actionButtonStyle(true, isInMeetingList)}
                disabled={isInMeetingList}
                onMouseEnter={(e) => {
                  if (!isInMeetingList) {
                    e.currentTarget.style.background = "#4338ca";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = isInMeetingList ? "#e8f5e9" : "#4f46e5";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {isInMeetingList ? "✅ Встреча назначена" : "🤝 Назначить встречу"}
              </button>
            )}
            
            {showBreedingButton && (
              <button
                onClick={(e) => { e.stopPropagation(); breedingHandlers.add(cat); }}
                style={actionButtonStyle(true, isInBreedingList)}
                disabled={isInBreedingList}
                onMouseEnter={(e) => {
                  if (!isInBreedingList) {
                    e.currentTarget.style.background = "#7c3aed";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = isInBreedingList ? "#e8f5e9" : "#7c3aed";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {isInBreedingList ? "✅ Вязка запрошена" : "🐱 Запросить вязку"}
              </button>
            )}
          </div>
        )}

        {/* 🔘 Кнопка закрытия внизу */}
        <button
          onClick={handleCloseDetail}
          style={{
            width: "100%", padding: 12, background: "#4f46e5", color: "#fff",
            border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600,
            fontSize: 14, transition: "background 0.2s",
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