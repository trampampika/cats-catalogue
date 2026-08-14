import { useNavigate } from "react-router-dom";
import "./profileIcon.css";

export const ProfileIcon = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/profile")}
      className="profile-icon-button"
      aria-label="Личный кабинет"
      title="Личный кабинет"
    >
      👤
    </button>
  );
};