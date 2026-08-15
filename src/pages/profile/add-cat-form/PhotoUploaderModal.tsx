import React, { useState, useEffect, useRef, type ChangeEvent } from "react";
import type { Cat } from "../../../app/types";
import {
  IMAGE_CONSTANTS,
  createUserCat,
  resizeImageTo700,
  handleImageError,
} from "./imageHelpers";
import "./PhotoUploader.css";

export interface PhotoUploaderModalProps {
  value?: Cat | string | null;
  onChange?: (value: Cat | string | null) => void;
}

export const PhotoUploaderModal: React.FC<PhotoUploaderModalProps> = ({
  value,
  onChange,
}) => {
  const [imageData, setImageData] = useState<string | null>(() => {
    if (!value) return null;
    if (typeof value === "string") return value;
    if (typeof value === "object" && "img" in value) return value.img;
    return null;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isModalOpen) setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Разрешены только изображения");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const resizedBase64 = await resizeImageTo700(file);
      setImageData(resizedBase64);

      const newCat = createUserCat(resizedBase64);
      if (onChange) {
        onChange(newCat);
      }

      setIsModalOpen(false);
    } catch (err) {
      setError(handleImageError(err));
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const clearPhoto = () => {
    localStorage.removeItem(IMAGE_CONSTANTS.STORAGE_KEY);
    setImageData(null);
    setError(null);

    if (onChange) {
      onChange(null);
    }
  };

  return (
    <div className="photo-uploader-root">
      <div
        className="photo-container"
        onClick={() => setIsModalOpen(true)}
        role="button"
        tabIndex={0}
      >
        {imageData ? (
          <img src={imageData} alt="Загруженное фото" />
        ) : (
          <div className="photo-placeholder">+</div>
        )}
      </div>

      {isModalOpen && (
        <div
          className="modal-overlay"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Загрузить фото</h3>
              <button
                className="close-btn"
                onClick={() => setIsModalOpen(false)}
                aria-label="Закрыть"
              >
                ×
              </button>
            </div>

            <label className="upload-zone">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                ref={fileInputRef}
                disabled={isProcessing}
                style={{ display: "none" }}
              />
              <span>
                {isProcessing
                  ? "⚙️ Обработка..."
                  : "📁 Нажмите для выбора файла"}
              </span>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
                Автоматически обрежется до 700×700 px
              </div>
            </label>

            {imageData && (
              <img className="preview-img" src={imageData} alt="Превью" />
            )}
            <div className="error-text">{error}</div>

            <div className="btn-group">
              <button
                className="btn btn-secondary"
                onClick={() => setIsModalOpen(false)}
              >
                Отмена
              </button>
              {imageData && (
                <button className="btn btn-danger" onClick={clearPhoto}>
                  Удалить
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};