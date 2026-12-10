/** Core identity from the September 2026 brand handoff. */
export const brandColors = {
  electricViolet: "#8758ff",
  eerieBlack: "#181818",
  whiteSmoke: "#f2f2f2",
} as const;

export const fontFamilies = {
  sans: '"Geologica", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  display: '"Manrope", "Geologica", system-ui, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
} as const;

/** Geologica Medium for body and SemiBold for controls. Manrope Bold for display headings. */
export const fontWeights = {
  body: 500,
  control: 600,
  display: 700,
} as const;

export const radii = {
  xs: "0.1875rem",
  sm: "0.25rem",
  md: "0.375rem",
  lg: "0.5rem",
  xl: "0.75rem",
} as const;

export const typeScale = {
  caption: "0.8125rem",
  body: "0.875rem",
  heading: "clamp(1.75rem, 2.5vw, 2.25rem)",
} as const;
