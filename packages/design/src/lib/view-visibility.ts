"use client";

import { createContext } from "react";

/** Whether the page or panel around a component is showing. Portalled overlays follow it. */
export const ViewVisibilityContext = createContext(true);
