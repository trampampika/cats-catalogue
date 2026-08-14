import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App.tsx";
import { CatProvider } from "./app/providers/CatProvider.tsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <CatProvider>
        <App />
      </CatProvider>
    </BrowserRouter>
  </React.StrictMode>
);