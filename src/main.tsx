import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { RobotProvider } from "./context/RobotContext";
import "./index.css";

createRoot(document.getElementById("root") as HTMLDivElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <RobotProvider>
        <App />
      </RobotProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
