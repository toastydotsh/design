import {
  BUILTIN_THEMES,
  DEFAULT_DARK_THEME,
  DEFAULT_THEME,
  type Base16Theme,
} from "@cocodes/tokens";
import { SHAPES, type Shape } from "@cocodes/design-web/lib/shape";

const THEME_KEY = "design-system-theme";
const SHAPE_KEY = "design-system-shape";

export function findTheme(name: string | null): Base16Theme | undefined {
  return BUILTIN_THEMES.find((theme) => theme.name === name);
}

export function savedTheme(): Base16Theme {
  const saved = findTheme(localStorage.getItem(THEME_KEY));
  if (saved) return saved;
  return matchMedia("(prefers-color-scheme: dark)").matches ? DEFAULT_DARK_THEME : DEFAULT_THEME;
}

export function saveTheme(theme: Base16Theme): void {
  localStorage.setItem(THEME_KEY, theme.name);
}

/** The showcase defaults to the pill experiment. */
export function savedShape(): Shape {
  const saved = localStorage.getItem(SHAPE_KEY);
  return SHAPES.find((shape) => shape === saved) ?? "pill";
}

export function saveShape(shape: Shape): void {
  localStorage.setItem(SHAPE_KEY, shape);
}
