import React, { useState, useEffect, useRef, type ChangeEvent } from "react";
import type { Cat } from "../types";
import { INITIAL_CATS } from "../data/catGenerator";
import "./PhotoUploader.css"; // ✅ Правильный импорт CSS файла

const STORAGE_KEY = "app_user_photo_700x700";
const TARGET_SIZE = 700;
const JPEG_QUALITY = 0.85;

const createUserCat = (img: string, name = "Новый кот"): Cat => {
  const template = INITIAL_CATS[0];
  return {
    ...template,
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    img,
  };
};

const resizeImageTo700 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const canvas = document.createElement("canvas");
      canvas.width = TARGET_SIZE;
      canvas.height = TARGET_SIZE;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas API недоступен"));

      const scale = Math.max(TARGET_SIZE / img.width, TARGET_SIZE / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      const x = (TARGET_SIZE - w) / 2;
      const y = (TARGET_SIZE - h) / 2;

      ctx.drawImage(img, x, y, w, h);
      resolve(canvas.toDataURL("image/jpeg", JPEG_QUALITY));
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Не удалось прочитать изображение"));
    };

    img.src = objectUrl;
  });
};

export interface PhotoUploaderModalProps {
  value?: Cat | null;
  onChange?: (cat: Cat | null) => void;
}

export const PhotoUploaderModal: React.FC<PhotoUploaderModalProps> = ({
  onChange,
}) => {
  const [imageData, setImageData] = useState<string | null>(null);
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
      const e = err as Error | DOMException;
      if (e instanceof DOMException && e.name === "QuotaExceededError") {
        setError("Хранилище переполнено");
      } else {
        setError(e.message || "Ошибка обработки");
      }
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const clearPhoto = () => {
    localStorage.removeItem(STORAGE_KEY);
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
