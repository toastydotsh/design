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
export type Base16Key = (typeof BASE16_KEYS)[number];
export type Base16Theme = {
  name: string;
  variant: "light" | "dark";
  palette: Record<Base16Key, string>;
};
export type AppearanceMode = "light" | "dark" | "system";
export type ThemePreferences = {
  appearance: AppearanceMode;
  lightTheme: Base16Theme | null;
  darkTheme: Base16Theme | null;
  customThemes: Base16Theme[];
};
export const DEFAULT_PREFERENCES: ThemePreferences = {
  appearance: "system",
  lightTheme: null,
  darkTheme: null,
  customThemes: [],
};
/** Maximum saved custom palettes for each appearance. */
export const MAX_CUSTOM_THEMES = 20;

function scheme(name: string, variant: Base16Theme["variant"], colors: string): Base16Theme {
  const values = colors.split(" ");
  return {
    name,
    variant,
    palette: Object.fromEntries(
      BASE16_KEYS.map((key, i) => [key, `#${values[i]}`]),
    ) as Base16Theme["palette"],
  };
}

// Base16 community palettes. Attribution and source links: ../README.md.
export const BUILTIN_THEMES: Base16Theme[] = [
  scheme(
    "co.codes dark",
    "dark",
    "181818 292929 414141 808080 b5b5b5 f2f2f2 f2f2f2 f2f2f2 f28b8b e5b18a e4c77d 94cba3 91c9c5 8758ff bca4ff d5a3be",
  ),
  scheme(
    "co.codes light",
    "light",
    "f2f2f2 e9e9e9 d6d6d6 808080 626262 181818 181818 181818 b83242 97502c 806019 287948 267374 8758ff 7041cc 985775",
  ),
  scheme(
    "Gruvbox dark",
    "dark",
    "282828 3c3836 504945 665c54 bdae93 d5c4a1 ebdbb2 fbf1c7 fb4934 fe8019 fabd2f b8bb26 8ec07c 83a598 d3869b d65d0e",
  ),
  scheme(
    "Gruvbox light",
    "light",
    "fbf1c7 ebdbb2 d5c4a1 bdae93 665c54 504945 3c3836 282828 9d0006 af3a03 b57614 79740e 427b58 076678 8f3f71 d65d0e",
  ),
  scheme(
    "Solarized dark",
    "dark",
    "002b36 073642 586e75 657b83 839496 93a1a1 eee8d5 fdf6e3 dc322f cb4b16 b58900 859900 2aa198 268bd2 6c71c4 d33682",
  ),
  scheme(
    "Solarized light",
    "light",
    "fdf6e3 eee8d5 93a1a1 839496 657b83 586e75 073642 002b36 dc322f cb4b16 b58900 859900 2aa198 268bd2 6c71c4 d33682",
  ),
  scheme(
    "Nord",
    "dark",
    "2e3440 3b4252 434c5e 4c566a d8dee9 e5e9f0 eceff4 8fbcbb bf616a d08770 ebcb8b a3be8c 88c0d0 81a1c1 b48ead 5e81ac",
  ),
  scheme(
    "Dracula",
    "dark",
    "282936 3a3c4e 4d4f68 626483 62d6e8 e9e9f4 f1f2f8 f7f7fb ea51b2 b45bcf 00f769 ebff87 a1efe4 62d6e8 b45bcf 00f769",
  ),
  scheme(
    "One dark",
    "dark",
    "282c34 353b45 3e4451 545862 565c64 abb2bf b6bdca c8ccd4 e06c75 d19a66 e5c07b 98c379 56b6c2 61afef c678dd be5046",
  ),
  scheme(
    "Tomorrow night",
    "dark",
    "1d1f21 282a2e 373b41 969896 b4b7b4 c5c8c6 e0e0e0 ffffff cc6666 de935f f0c674 b5bd68 8abeb7 81a2be b294bb a3685a",
  ),
  scheme(
    "Tomorrow",
    "light",
    "ffffff e0e0e0 d6d6d6 8e908c 969896 4d4d4c 282a2e 1d1f21 c82829 f5871f eab700 718c00 3e999f 4271ae 8959a8 a3685a",
  ),
  scheme(
    "Monokai",
    "dark",
    "272822 383830 49483e 75715e a59f85 f8f8f2 f5f4f1 f9f8f5 f92672 fd971f f4bf75 a6e22e a1efe4 66d9ef ae81ff cc6633",
  ),
  scheme(
    "Ocean",
    "dark",
    "2b303b 343d46 4f5b66 65737e a7adba c0c5ce dfe1e8 eff1f5 bf616a d08770 ebcb8b a3be8c 96b5b4 8fa1b3 b48ead ab7967",
  ),
  scheme(
    "Eighties",
    "dark",
    "2d2d2d 393939 515151 747369 a09f93 d3d0c8 e8e6df f2f0ec f2777a f99157 ffcc66 99cc99 66cccc 6699cc cc99cc d27b53",
  ),
  scheme(
    "Mocha",
    "dark",
    "3b3228 534636 645240 7e705a b8afad d0c8c6 e9e1dd f5eeeb cb6077 d28b71 f4bc87 beb55b 7bbda4 8ab3b5 a89bb9 bb9584",
  ),
  scheme(
    "Material",
    "dark",
    "263238 2e3c43 314549 546e7a b2ccd6 eeffff eeffff ffffff f07178 f78c6c ffcb6b c3e88d 89ddff 82aaff c792ea ff5370",
  ),
  scheme(
    "Palenight",
    "dark",
    "292d3e 444267 32374d 676e95 8796b0 959dcb 959dcb ffffff f07178 f78c6c ffcb6b c3e88d 89ddff 82aaff c792ea ff5370",
  ),
  scheme(
    "Catppuccin mocha",
    "dark",
    "1e1e2e 181825 313244 45475a 585b70 cdd6f4 f5e0dc b4befe f38ba8 fab387 f9e2af a6e3a1 94e2d5 89b4fa cba6f7 f2cdcd",
  ),
  scheme(
    "Catppuccin latte",
    "light",
    "eff1f5 e6e9ef ccd0da bcc0cc acb0be 4c4f69 dc8a78 7287fd d20f39 fe640b df8e1d 40a02b 179299 1e66f5 8839ef dd7878",
  ),
  scheme(
    "Rose pine",
    "dark",
    "191724 1f1d2e 26233a 6e6a86 908caa e0def4 e0def4 524f67 eb6f92 f6c177 eb6f92 31748f 9ccfd8 c4a7e7 f6c177 524f67",
  ),
  scheme(
    "One light",
    "light",
    "fafafa f0f0f1 e5e5e6 a0a1a7 696c77 383a42 202227 090a0b ca1243 d75f00 c18401 50a14f 0184bc 4078f2 a626a4 986801",
  ),
  scheme(
    "Rose pine dawn",
    "light",
    "faf4ed fffaf3 f2e9de 9893a5 797593 575279 575279 cecacd b4637a ea9d34 d7827e 286983 56949f 907aa9 ea9d34 cecacd",
  ),
  scheme(
    "Atelier Lakeside light",
    "light",
    "ebf8ff c1e4f6 7ea2b4 7195a8 5a7b8c 516d7b 1f292e 161b1d d22d72 935c25 8a8a0f 568c3b 2d8f6f 257fad 6b6bb8 b72dd2",
  ),
  scheme(
    "Ayu light",
    "light",
    "f8f9fa edeff1 d2d4d8 a0a6ac 8a9199 5c6166 4e5257 404447 f07171 fa8d3e f2ae49 6cbf49 4cbf99 399ee6 a37acc e6ba7e",
  ),
  scheme(
    "Everforest light",
    "light",
    "fdf6e3 f4f0d9 e6e2cc 939f91 829181 5c6a72 475258 2d353b f85552 f57d26 dfa000 8da101 35a77c 3a94c5 df69ba 829181",
  ),
  scheme(
    "Flexoki light",
    "light",
    "fffcf0 f2f0e5 e6e4d9 cecdc3 9f9d96 403e3c 282726 100f0f af3029 bc5215 ad8301 66800b 24837b 205ea6 5e409d a02f6f",
  ),
  scheme(
    "Material lighter",
    "light",
    "fafafa e7eaec cceae7 ccd7da 8796b0 80cbc4 43a39a 000000 ff5370 f76d47 ffb62c 91b859 39adb5 6182b8 7c4dff e53935",
  ),
  scheme(
    "PaperColor light",
    "light",
    "eeeeee c4c4c4 9e9e9e 858585 6b6b6b 5e5e5e 525252 444444 d70000 d75f00 d75f00 008700 0087af 005f87 8700af af0000",
  ),
  scheme(
    "Selenized light",
    "light",
    "fbf3db ece3cc d5cdb6 909995 909995 53676d 3a4d53 3a4d53 cc1729 bc5819 a78300 428b00 00978a 006dce 825dc0 c44392",
  ),
  scheme(
    "Tokyo night light",
    "light",
    "d5d6db cbccd1 dfe0e5 9699a3 4c505e 343b59 1a1b26 1a1b26 343b58 965027 166775 485e30 3e6968 34548a 5a4a78 8c4351",
  ),
];
export const DEFAULT_THEME = BUILTIN_THEMES[1]!;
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
export function contrast(a: string, b: string): number {
  const [low, high] = [luminance(a), luminance(b)].sort((a, b) => a - b);
  return (high! + 0.05) / (low! + 0.05);
}
function mix(a: string, b: string, amount: number): string {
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
  const branded = BUILTIN_THEMES.slice(0, 2).some(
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
    "--brand-logo": branded ? "#8758ff" : text,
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
