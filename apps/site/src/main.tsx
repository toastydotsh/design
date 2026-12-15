import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { startGlassMotion } from "@toasty/design-web/lib/glass-motion";
import { startRefraction } from "@toasty/design-web/lib/refraction";
import { applyTheme } from "@toasty/design-web/lib/theme";
import { App } from "./app";
import { savedTheme } from "./site-theme";
import "./styles.css";

// Theme before first render, so controls don't fade in from unthemed colors.
applyTheme(savedTheme());
startRefraction();
startGlassMotion();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
