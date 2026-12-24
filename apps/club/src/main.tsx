import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ToastProvider } from "@/components/splashui/toast/toast";
import "./theme.css";
import { App } from "./app";
import { ClubProvider } from "./store";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ClubProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ClubProvider>
  </StrictMode>,
);
