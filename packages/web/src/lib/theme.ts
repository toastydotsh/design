import { themeTokens, type Base16Theme } from "@cocodes/tokens";

/** Apply a theme's semantic tokens to an element, the document root by default. */
export function applyTheme(theme: Base16Theme, root: HTMLElement = document.documentElement): void {
  for (const [key, value] of Object.entries(themeTokens(theme))) {
    root.style.setProperty(key, value);
  }
  root.classList.toggle("dark", theme.variant === "dark");
  root.style.colorScheme = theme.variant;
  root.style.color = "var(--text)";
  root.dataset.theme = theme.name;
}
