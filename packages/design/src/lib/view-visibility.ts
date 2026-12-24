"use client";

import { createContext } from "react";

// Portalled overlays must follow the visibility of their retained page or panel.
export const ViewVisibilityContext = createContext(true);
