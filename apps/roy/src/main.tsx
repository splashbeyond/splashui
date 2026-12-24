import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./theme.css";
import { App } from "./app";

// The headline is as wide as the page, so it waits a moment for its typeface instead of jumping.
await Promise.race([document.fonts.load('500 1em "Geist Variable"'), new Promise((resolve) => setTimeout(resolve, 800))]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
