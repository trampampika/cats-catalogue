import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { searchСontainerStyle, inputStyle } from "./main_style.ts";
import App from "./app/App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div>
      <div className="search-container" style={searchСontainerStyle}>
        <input name="cat-search" type="text" style={inputStyle}/>
      </div>
      <App/>
    </div>
  </StrictMode>,
);
