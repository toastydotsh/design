import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { applyShape } from "@cocodes/design-web/lib/shape";
import { applyTheme } from "@cocodes/design-web/lib/theme";
import { App } from "./app";
import { savedShape, savedTheme } from "./site-preferences";
import "./styles.css";

// Theme and shape before first render, so controls don't fade or morph in.
applyTheme(savedTheme());
applyShape(savedShape());

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
