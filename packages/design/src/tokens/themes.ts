/** The sixteen Base16 colour slots, in order. */
export const BASE16_KEYS = [
  "base00",
  "base01",
  "base02",
  "base03",
  "base04",
  "base05",
  "base06",
  "base07",
  "base08",
  "base09",
  "base0A",
  "base0B",
  "base0C",
  "base0D",
  "base0E",
  "base0F",
] as const;
/** The name of one Base16 colour slot. */
export type Base16Key = (typeof BASE16_KEYS)[number];
/** A named light or dark palette of sixteen hex colours. */
export type Base16Theme = {
  name: string;
  variant: "light" | "dark";
  palette: Record<Base16Key, string>;
};
/** Whether to use the light theme, the dark theme or whichever the system asks for. */
export type AppearanceMode = "light" | "dark" | "system";
/**
 * A person's saved appearance, chosen themes and custom palettes. A null theme means the
 * default.
 */
export type ThemePreferences = {
  appearance: AppearanceMode;
  lightTheme: Base16Theme | null;
  darkTheme: Base16Theme | null;
  customThemes: Base16Theme[];
};
/** Preferences for someone who has not chosen any: follow the system with the default themes. */
export const DEFAULT_PREFERENCES: ThemePreferences = {
  appearance: "system",
  lightTheme: null,
  darkTheme: null,
  customThemes: [],
};
/** Maximum saved custom palettes for each appearance. */
export const MAX_CUSTOM_THEMES = 20;

/**
 * Builds a theme from sixteen hex colours, separated by spaces and without `#`, in
 * `BASE16_KEYS` order.
 */
export function scheme(name: string, variant: Base16Theme["variant"], colors: string): Base16Theme {
  const values = colors.split(" ");
  return {
    name,
    variant,
    palette: Object.fromEntries(
      BASE16_KEYS.map((key, i) => [key, `#${values[i]}`]),
    ) as Base16Theme["palette"],
  };
}

/** The themes that ship with the package: toasty dark, then toasty light. */
export const BUILTIN_THEMES: Base16Theme[] = [
  scheme(
    "toasty dark",
    "dark",
    "241a14 30241c 443528 8a7766 bfae9e f8f0e6 f8f0e6 f8f0e6 f28b7a f0a868 e8c56f a8c48a 8fc4b4 e8822e f5b87a d99a8a",
  ),
  scheme(
    "toasty light",
    "light",
    "f8f0e6 f0e4d4 e0d0bc 8a7766 6b5848 241a14 241a14 241a14 b83242 a2501c 7f5f12 4e7a2c 2a7268 e8822e a85418 9a5a4a",
  ),
];
/** The default light theme, toasty light. */
export const DEFAULT_THEME = BUILTIN_THEMES[1]!;
/** The default dark theme, toasty dark. */
export const DEFAULT_DARK_THEME = BUILTIN_THEMES[0]!;

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Only a bounded name, a mode and sixteen hex colors may cross the CSS boundary. */
export function parseTheme(value: unknown): Base16Theme | null {
  if (
    !record(value) ||
    typeof value.name !== "string" ||
    !value.name.trim() ||
    value.name.length > 80 ||
    /[\u0000-\u001f\u007f]/.test(value.name) ||
    (value.variant !== "light" && value.variant !== "dark") ||
    !record(value.palette)
  )
    return null;
  const palette = {} as Base16Theme["palette"];
  for (const key of BASE16_KEYS) {
    const color = value.palette[key];
    if (typeof color !== "string" || !/^#?[\da-f]{6}$/i.test(color)) return null;
    palette[key] = `#${color.replace(/^#/, "").toLowerCase()}`;
  }
  return { name: value.name.trim(), variant: value.variant as Base16Theme["variant"], palette };
}

/** Validates saved preferences from an untrusted source. Returns null if any part is invalid. */
export function parsePreferences(value: unknown): ThemePreferences | null {
  if (
    !record(value) ||
    !Array.isArray(value.customThemes) ||
    value.customThemes.length > MAX_CUSTOM_THEMES * 2
  )
    return null;
  const customThemes = value.customThemes.map(parseTheme);
  if (customThemes.some((t) => !t)) return null;
  for (const variant of ["light", "dark"]) {
    if (customThemes.filter((theme) => theme!.variant === variant).length > MAX_CUSTOM_THEMES)
      return null;
  }
  if (new Set(customThemes.map((t) => t!.name.toLowerCase())).size !== customThemes.length)
    return null;

  // Preserve an old personal palette, but never migrate public owner or override settings.
  if (value.appearance === undefined) {
    const theme = value.theme === null ? null : parseTheme(value.theme);
    if (value.theme !== null && !theme) return null;
    return {
      appearance: theme?.variant ?? "system",
      lightTheme: theme?.variant === "light" ? theme : null,
      darkTheme: theme?.variant === "dark" ? theme : null,
      customThemes: customThemes as Base16Theme[],
    };
  }
  if (value.appearance !== "light" && value.appearance !== "dark" && value.appearance !== "system")
    return null;
  const lightTheme = value.lightTheme === null ? null : parseTheme(value.lightTheme);
  const darkTheme = value.darkTheme === null ? null : parseTheme(value.darkTheme);
  if (
    (value.lightTheme !== null && (!lightTheme || lightTheme.variant !== "light")) ||
    (value.darkTheme !== null && (!darkTheme || darkTheme.variant !== "dark"))
  )
    return null;
  return {
    appearance: value.appearance as AppearanceMode,
    lightTheme,
    darkTheme,
    customThemes: customThemes as Base16Theme[],
  };
}

/** Picks the theme to show for a person's preferences and the system's appearance. */
export function resolveTheme(
  preferences: ThemePreferences | null,
  systemAppearance: Base16Theme["variant"] = "light",
): Base16Theme {
  const mode = preferences?.appearance ?? "system";
  const appearance = mode === "system" ? systemAppearance : mode;
  return appearance === "dark"
    ? (preferences?.darkTheme ?? DEFAULT_DARK_THEME)
    : (preferences?.lightTheme ?? DEFAULT_THEME);
}

/** The WCAG relative luminance of a `#rrggbb` colour, from 0 for black to 1 for white. */
export function luminance(hex: string): number {
  const rgb = hex
    .slice(1)
    .match(/.{2}/g)!
    .map((v) => {
      const c = parseInt(v, 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
  return rgb[0]! * 0.2126 + rgb[1]! * 0.7152 + rgb[2]! * 0.0722;
}
/** The WCAG contrast ratio between two `#rrggbb` colours, from 1 to 21. */
export function contrast(a: string, b: string): number {
  const [low, high] = [luminance(a), luminance(b)].sort((a, b) => a - b);
  return (high! + 0.05) / (low! + 0.05);
}
/** Blends two hex colours; `amount` is the share of `b`, from 0 to 1. */
export function mix(a: string, b: string, amount: number): string {
  return `#${[1, 3, 5]
    .map((i) =>
      Math.round(
        parseInt(a.slice(i, i + 2), 16) * (1 - amount) + parseInt(b.slice(i, i + 2), 16) * amount,
      )
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}
function ink(background: string): string {
  return contrast("#000000", background) > contrast("#ffffff", background) ? "#000000" : "#ffffff";
}
function readable(color: string, backgrounds: string[], ratio = 4.5): string {
  const target = ink(backgrounds[0]!);
  for (let step = 0; step <= 100; step++) {
    const candidate = mix(color, target, step / 100);
    if (backgrounds.every((bg) => contrast(candidate, bg) >= ratio)) return candidate;
  }
  return target;
}

function contributionRamp(color: string, backgrounds: string[]): string[] {
  const background = backgrounds[0]!;
  let minimum = 1;
  for (let step = 0; step <= 100; step++) {
    const candidate = mix(background, color, step / 100);
    if (backgrounds.every((surface) => contrast(candidate, surface) >= 3)) {
      minimum = step / 100;
      break;
    }
  }
  return Array.from({ length: 4 }, (_, index) =>
    mix(background, color, minimum + ((1 - minimum) * index) / 3),
  );
}

/** Semantic UI and syntax roles share a palette. Text is contrast-corrected, raw swatches are preserved. */
export function themeTokens(theme: Base16Theme): Record<string, string> {
  const p = theme.palette;
  const branded = BUILTIN_THEMES.some(
    (builtin) =>
      builtin.name === theme.name && BASE16_KEYS.every((key) => builtin.palette[key] === p[key]),
  );
  const primary = branded ? p.base0D : p.base0E;
  const bg = p.base00;
  const surface = (color: string, amount: number): string => {
    for (let step = Math.round(amount * 100); step >= 0; step--) {
      const candidate = mix(bg, color, step / 100);
      if (contrast(ink(bg), candidate) >= 4.5) return candidate;
    }
    return bg;
  };
  // Keep component surfaces near the page, even when a scheme's base02 is a midtone.
  const panel = surface(p.base01, 0.65);
  const muted = surface(p.base02, 0.3);
  const hover = surface(p.base02, 0.45);
  const controlSurroundings = [bg, panel, muted, hover];
  const selection = surface(primary, 0.12);
  const statusColors = {
    destructive: p.base08,
    info: p.base0D,
    success: p.base0B,
    warning: p.base0A,
  };
  const statusSurfaces = Object.fromEntries(
    Object.entries(statusColors).map(([role, color]) => [role, surface(color, 0.12)]),
  );
  const codeAdded = surface(p.base0B, 0.12),
    codeRemoved = surface(p.base08, 0.12);
  const codeAddedEmphasis = surface(p.base0B, 0.22),
    codeRemovedEmphasis = surface(p.base08, 0.22);
  const surfaces = [
    bg,
    panel,
    muted,
    hover,
    selection,
    codeAdded,
    codeRemoved,
    codeAddedEmphasis,
    codeRemovedEmphasis,
    ...Object.values(statusSurfaces),
  ];
  const text = readable(p.base05, surfaces);
  const dim = readable(p.base04, surfaces);
  // Small palette-ink tints preserve the theme and keep large fills quiet.
  // Contrast correction belongs to their content, not to the surface hierarchy.
  const controlBase = controlSurroundings.reduce((current, next) =>
    contrast(text, next) < contrast(text, current) ? next : current,
  );
  const segmentedSurface = mix(controlBase, text, 0.04);
  // Light themes lift fields toward white so they read as bright wells; dark themes tint
  // them with a little ink.
  const fieldSurface =
    theme.variant === "light" ? mix(bg, "#ffffff", 0.9) : mix(controlBase, text, 0.06);
  const fieldHover =
    theme.variant === "light" ? mix(fieldSurface, text, 0.04) : mix(controlBase, text, 0.1);
  const controlSurface = mix(controlBase, text, 0.1);
  const controlHover = mix(controlBase, text, 0.14);
  const accent = readable(primary, surfaces, 7);
  const selectedFill = readable(p.base05, [bg, panel, muted, hover], 7);
  const selectedHover = readable(mix(selectedFill, ink(selectedFill), 0.12), [segmentedSurface], 3);
  const primaryForeground = readable(p.base05, [primary]);
  const codeSurfaces = [
    bg,
    panel,
    hover,
    selection,
    codeAdded,
    codeRemoved,
    codeAddedEmphasis,
    codeRemovedEmphasis,
  ];
  const tokens: Record<string, string> = {
    "--bg": bg,
    "--panel": panel,
    "--text": text,
    "--text-dim": dim,
    // Unavailable items: clearly dimmer than secondary text, still legible.
    "--text-disabled": mix(dim, bg, 0.45),
    "--accent": accent,
    "--selected-fill": selectedFill,
    "--selected-text": readable(bg, [selectedFill], 7),
    "--selected-hover": selectedHover,
    "--selected-hover-text": readable(bg, [selectedHover]),
    "--segmented-surface": segmentedSurface,
    "--segmented-text": readable(p.base04, [segmentedSurface]),
    "--segmented-agent-icon": readable(p.base0E, [segmentedSurface]),
    "--field-surface": fieldSurface,
    "--field-hover": fieldHover,
    "--field-text": readable(p.base05, [fieldSurface, fieldHover]),
    "--field-muted": readable(p.base04, [fieldSurface, fieldHover]),
    "--control-surface": controlSurface,
    "--control-surface-text": readable(p.base05, [controlSurface]),
    "--border": "transparent",
    "--border-strong": "transparent",
    // D98: preserve the exact brand fill; small text gets an independently
    // contrast-corrected accent. Custom palettes keep their own identity.
    "--brand-logo": branded ? "#e8822e" : text,
    "--agent-contribution": readable(p.base0E, surfaces),
    "--pr-open": readable(p.base0B, surfaces),
    "--pr-merged": readable(p.base0E, surfaces),
    "--pr-closed": readable(p.base08, surfaces),
    "--pr-draft": dim,
    "--theme-background": bg,
    "--theme-foreground": text,
    "--theme-card": panel,
    "--theme-card-foreground": text,
    "--theme-popover": panel,
    "--theme-popover-foreground": text,
    "--theme-primary": primary,
    "--theme-primary-foreground": primaryForeground,
    "--theme-primary-hover": mix(primary, ink(primaryForeground), 0.08),
    "--theme-secondary": muted,
    "--theme-secondary-foreground": text,
    "--theme-muted": muted,
    "--theme-muted-foreground": dim,
    "--theme-accent": hover,
    "--theme-accent-foreground": text,
    "--theme-border": "transparent",
    "--theme-input": readable(p.base03, [...surfaces, fieldSurface], 3),
    "--theme-ring": accent,
    "--selection": selection,
    "--hover": hover,
    "--control-hover": controlHover,
    "--control-hover-text": readable(p.base05, [controlHover]),
    "--code-added-bg": codeAdded,
    "--code-removed-bg": codeRemoved,
    "--code-added-emphasis": codeAddedEmphasis,
    "--code-removed-emphasis": codeRemovedEmphasis,
    "--surface-ink": ink(bg),
    "--surface-inverse": ink(ink(bg)),
  };
  // Graph lanes: the palette's accents, held to 3:1 against the surfaces a graph crosses,
  // as graphical objects need.
  [p.base0D, p.base0E, p.base0B, p.base09, p.base0C, p.base0A, p.base0F, p.base08].forEach(
    (color, index) => {
      tokens[`--graph-lane-${index + 1}`] = readable(color, [bg, hover], 3);
    },
  );
  const emptyContribution = mix(panel, ink(panel), 0.05);
  tokens["--contribution-empty"] = emptyContribution;
  for (const [source, color] of Object.entries({
    human: accent,
    ai: tokens["--agent-contribution"]!,
  })) {
    contributionRamp(color, [panel, bg, emptyContribution]).forEach((color, index) => {
      tokens[`--contribution-${source}-${index + 1}`] = color;
    });
  }
  for (const [role, color] of Object.entries(statusColors)) {
    tokens[`--theme-${role}-surface`] = statusSurfaces[role]!;
    tokens[`--theme-${role}`] = readable(color, surfaces);
    tokens[`--theme-${role}-foreground`] = ink(tokens[`--theme-${role}`]!);
    tokens[`--theme-${role}-hover`] = mix(
      tokens[`--theme-${role}`]!,
      ink(tokens[`--theme-${role}-foreground`]!),
      0.08,
    );
  }
  tokens["--theme-destructive-text"] = tokens["--theme-destructive"]!;
  for (const key of BASE16_KEYS) tokens[`--${key}`] = p[key];
  for (const [role, color] of Object.entries({
    red: p.base08,
    green: p.base0B,
    yellow: p.base0A,
    blue: p.base0D,
    magenta: p.base0E,
    cyan: p.base0C,
    black: p.base00,
    white: p.base05,
  })) {
    tokens[`--diffs-ansi-${role}`] = readable(color, [bg]);
    tokens[`--diffs-ansi-bright-${role}`] = readable(color, [bg]);
  }
  tokens["--diffs-token-inserted"] = readable(p.base0B, codeSurfaces);
  tokens["--diffs-token-deleted"] = readable(p.base08, codeSurfaces);
  tokens["--diffs-token-changed"] = readable(p.base0A, codeSurfaces);
  for (const [role, color] of Object.entries({
    foreground: p.base05,
    background: bg,
    "token-comment": p.base03,
    "token-string": p.base0B,
    "token-string-expression": p.base0C,
    "token-keyword": p.base0E,
    "token-constant": p.base09,
    "token-parameter": p.base08,
    "token-function": p.base0D,
    "token-punctuation": p.base05,
    "token-link": p.base0C,
  })) {
    tokens[`--diffs-${role}`] = role === "background" ? bg : readable(color, codeSurfaces);
  }
  return tokens;
}
