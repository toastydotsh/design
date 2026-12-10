/** Corner treatment for controls and surfaces. "rounded" is the default radius set. */
export type Shape = "pill" | "rounded";

export const SHAPES: Shape[] = ["pill", "rounded"];

export function applyShape(shape: Shape, root: HTMLElement = document.documentElement): void {
  if (shape === "rounded") delete root.dataset.shape;
  else root.dataset.shape = shape;
}
