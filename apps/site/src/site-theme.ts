import {
  BUILTIN_THEMES,
  DEFAULT_DARK_THEME,
  DEFAULT_THEME,
  type Base16Theme,
} from "@toasty/design/tokens";

const THEME_KEY = "design-system-theme";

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
