import { useNavigate } from "react-router-dom";
import "./profileIcon.css";

export const ProfileIcon = () => {
  const navigate = useNavigate();

  return (
    <button
    style={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 1000,
        }}
      onClick={() => navigate("/profile")}
      className="profile-icon-button"
      aria-label="Личный кабинет"
      title="Личный кабинет"
    >
      👤
    </button>
  );
};