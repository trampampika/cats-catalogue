import { useNavigate } from "react-router-dom";
import "./ProfileIcon.css";

export const ProfileIcon = () => {
  const navigate = useNavigate();

  return (
    <div>
      <header className="profile-icon-header">
        <button
          onClick={() => navigate("/profile")}
          className="profile-icon-button"
          aria-label="Личный кабинет"
          title="Личный кабинет"
        >
          👤
        </button>
      </header>
    </div>
  );
};