import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useCatContext } from "../../app/providers/CatProvider.tsx";
import './CatDetailModal.css';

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

  useEffect(() => {
    if (!selectedCat) return;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && handleCloseDetail();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [handleCloseDetail, selectedCat]);

  if (!selectedCat) return null;
  const cat = selectedCat;

  if (typeof window === "undefined") return null;

  const isLiked = likedCats.some((c) => c.id === cat.id);
  const isInMeetingList = catsForMeeting.some((c) => c.id === cat.id);
  const isInBreedingList = catsForBreeding.some((c) => c.id === cat.id);

  const rawRequestType = Array.isArray(cat.requestType)
    ? cat.requestType.join(", ")
    : cat.requestType || "";

  const reqTypeNormalized = String(rawRequestType).toLowerCase().trim();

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
    <div className="cat-modal-backdrop" onClick={handleCloseDetail}>
      <div className="cat-modal-content" onClick={(e) => e.stopPropagation()}>

        <button
          className="cat-modal-close-btn"
          onClick={handleCloseDetail}
          title="Закрыть"
        >
          ×
        </button>

        <button
          className={`cat-modal-like-btn ${isLiked ? 'liked' : ''}`}
          onClick={(e) => { e.stopPropagation(); handleToggleLike(cat); }}
          title={isLiked ? "Убрать из избранного" : "Добавить в избранное"}
        >
          {isLiked ? "❤️" : "🤍"}
        </button>

        <img
          src={cat.img}
          alt={cat.name}
          className="cat-modal-image"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x350?text=No+Image";
          }}
        />

        <h2 className="cat-modal-title">{cat.name}</h2>

        <div className="cat-modal-info-grid">
          <div><b className="cat-modal-label">Пол:</b> {cat.gender}</div>
          <div><b className="cat-modal-label">Возраст:</b> {cat.age}</div>
          <div><b className="cat-modal-label">Город:</b> {cat.city}</div>
          <div><b className="cat-modal-label">Окрас:</b> {cat.color}</div>
       {(rawRequestType === "Компаньон" && cat.needs !== undefined) && (
  <div>
    <b className="cat-modal-label">Особые потребности:</b> {cat.needs}
  </div>
)}
          {rawRequestType && (
            <div className="cat-modal-full-width">
              <b className="cat-modal-label">Запрос:</b> {rawRequestType}
            </div>
          )}
        </div>

            {cat.description && (
          <p className="cat-modal-description">{cat.description}</p>
        )}

        {(showMeetingButton || showBreedingButton) && (
          <div className="cat-modal-actions-container">
            {showMeetingButton && (
              <button
                className={`cat-modal-action-btn ${isInMeetingList ? 'added' : ''}`}
                onClick={(e) => { e.stopPropagation(); meetingHandlers.add(cat); }}
                disabled={isInMeetingList}
              >
                {isInMeetingList ? "✅ Встреча назначена" : "🤝 Назначить встречу"}
              </button>
            )}

            {showBreedingButton && (
              <button
                className={`cat-modal-action-btn breeding ${isInBreedingList ? 'added' : ''}`}
                onClick={(e) => { e.stopPropagation(); breedingHandlers.add(cat); }}
                disabled={isInBreedingList}
              >
                {isInBreedingList ? "✅ Вязка запрошена" : "🐱 Запросить вязку"}
              </button>
            )}
          </div>
        )}

        <button
          className="cat-modal-close-bottom-btn"
          onClick={handleCloseDetail}
        >
          Закрыть
        </button>
      </div>
    </div>,
    document.body
  );
}