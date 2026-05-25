import { useNavigate } from "react-router-dom";

export const ProfileIcon = () => {
  // 🔽 Вызываем хук внутри компонента
  const navigate = useNavigate();

  return (
    <div>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 24px",
          borderBottom: "1px solid #eee",
          position: "sticky",
          top: 0,
          background: "#ffffff",
          zIndex: 10,
        }}
      >
        <button
          onClick={() => navigate("/profile")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "24px",
            padding: "8px",
            borderRadius: "50%",
            transition: "background 0.2s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#f0f0f0")}
          onMouseOut={(e) => (e.currentTarget.style.background = "none")}
          aria-label="Личный кабинет"
          title="Личный кабинет"
        >
          👤
        </button>
      </header>
    </div>
  );
};