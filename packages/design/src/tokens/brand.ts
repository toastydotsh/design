/** Core identity: golden toast on a dark crust and a light crumb. */
export const brandColors = {
  toast: "#e8822e",
  crust: "#241a14",
  crumb: "#f8f0e6",
} as const;

/** Font stacks for interface text, display headings and code. */
export const fontFamilies = {
  sans: '"Figtree", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  display: '"Manrope", "Figtree", system-ui, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
} as const;

/** Figtree Medium for body and SemiBold for controls. Manrope Bold for display headings. */
export const fontWeights = {
  body: 500,
  control: 600,
  display: 700,
} as const;

/** Every corner is square. The scale is kept so consumers can still look up a step. */
export const radii = {
  xs: "0",
  sm: "0",
  md: "0",
  lg: "0",
  xl: "0",
} as const;

/** Font sizes for captions, body text and headings. */
export const typeScale = {
  caption: "0.8125rem",
  body: "0.875rem",
  heading: "clamp(1.75rem, 2.5vw, 2.25rem)",
} as const;
