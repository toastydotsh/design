import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { startGlow } from "@toasty/design-web/lib/glow";
import { applyTheme } from "@toasty/design-web/lib/theme";
import { startTilt } from "@toasty/design-web/lib/tilt";
import { App } from "./app";
import { savedTheme } from "./site-theme";
import "./styles.css";

// Theme before first render, so controls don't fade in from unthemed colors.
applyTheme(savedTheme());
startTilt();
startGlow();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
