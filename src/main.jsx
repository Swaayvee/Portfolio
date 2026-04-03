import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import AppRoutes from "./routes/Routes";
import MainTemplate from "./components/template/MainTemplate";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <MainTemplate>
          <AppRoutes />
      </MainTemplate>
    </BrowserRouter>
  </StrictMode>
);
