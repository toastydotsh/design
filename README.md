# toasty design system

Shared design tokens and components for toasty products. Web is the first
platform; iOS, Android and other targets will consume the same tokens.

## Layout

| Path              | Package               | Contents                                                          |
| ----------------- | --------------------- | ----------------------------------------------------------------- |
| `packages/tokens` | `@toasty/tokens`      | Brand colors, type, radii, Base16 themes and semantic roles       |
| `packages/web`    | `@toasty/design-web`  | React components on Base UI, Tailwind CSS v4 styles, fonts, logos |
| `apps/site`       | `@toasty/design-site` | Showcase site that renders every foundation and component         |

## Run locally

Requires [Bun](https://bun.sh).

```sh
bun install
bun run dev
```

The site opens at http://127.0.0.1:5180. Set `PORT` to change it. Use the theme
picker in the sidebar to check components against every built-in palette.

## Checks

```sh
bun run typecheck
bun run format:check
bun run build
```

## Deploy

The showcase site runs on Cloudflare Workers at https://design.toasty.sh.
`apps/site/cloudflare.config.ts` sets the Worker name, account and domain.

```sh
bun run deploy
```

This builds the site with the Cloudflare Vite plugin and deploys it with the
[`cf` CLI](https://www.npmjs.com/package/cf). Sign in first with
`bunx cf auth login`.

## Using the web package

Import the stylesheet once from a Tailwind CSS v4 entry, then import components
by path:

```css
@import "@toasty/design-web/styles.css";
```

```tsx
import { Button } from "@toasty/design-web/ui/button";
import { applyTheme } from "@toasty/design-web/lib/theme";
import { DEFAULT_THEME } from "@toasty/tokens";

applyTheme(DEFAULT_THEME);
```

## Principles

- Toast `#e8822e`, Crust `#241a14` and Crumb `#f8f0e6` are the identity colors.
  Small text and button foregrounds use contrast-corrected roles from
  `themeTokens`, because the exact toast orange does not reach 4.5:1.
- Figtree is the interface family: Medium for body text, SemiBold for controls
  and subheadings. Manrope Bold sets sentence-case display headings.
- Glass is for layers that float: menus, popovers, tooltips and dialogs are
  frosted glass, sliding selection pills are semi-transparent lenses, outline and
  secondary buttons are clear glass, and brand buttons are tinted glass. Fields,
  cards and reading surfaces stay solid; in light themes fields are white wells. `glass.css` owns the material, and
  `prefers-reduced-transparency` swaps it for solid fills.
- `startRefraction()` from `@toasty/design-web/lib/refraction` bends content at
  glass edges in Chromium browsers, using a displacement map drawn for each
  surface's size and radius. Other browsers, reduced transparency and forced
  colors keep the frosted CSS glass.
- Fields and panes are flat. Filled buttons lift slightly with
  `--shadow-control` and settle when pressed or disabled. Cards use
  `--shadow-card` and overlays the strongest, `--shadow-overlay`. Focus outlines,
  selection and validation cues stay visible in every theme and in forced colors.
- Glass reacts to the pointer (`startGlassMotion()` from
  `@toasty/design-web/lib/glass-motion`). The pointer is a light source: glass
  surfaces and fields within about 280px light the rim facing it. A glint follows
  the pointer across a control, buttons swell on hover and press, and a held
  button can be pulled a few pixels before springing back. Checkboxes are tinted
  glass that pops in while the mark draws itself; only checks made after the first
  interaction animate. Reduced motion keeps the light and glint but drops the
  swell, pull and entrance animations.
- Unavailable items keep full opacity but use the `--text-disabled` theme role, so
  a disabled tab, row or option reads differently from an available one. Disabled
  checkboxes and fields are hollow outlines, and checkbox labels dim with them.
- Selection moves instead of fading: segmented tabs, toggle groups and the
  highlight in menus and selects slide one shared fill to the new item.
- Use the logo SVGs. Do not recreate the wordmark in live text. The toast slice
  logos are placeholders until final artwork is ready.
- Shapes are pills. Controls, segmented tracks, badges and menu rows are full
  pills; multiline fields and popups use a 20px radius, and cards, dialogs and
  alerts use 24px. Nested corners are concentric: an inner radius is the outer
  radius minus the gap between them, so menu and select rows share their popup's
  curve. `packages/web/src/styles/shape.css` owns these radii.

## Fonts

Figtree and Manrope are distributed under the SIL Open Font License; see
`OFL.txt` in each folder under `packages/web/assets/fonts`. Both are the
variable Latin and Latin Extended subsets from Fontsource (Figtree 5.3.1,
Manrope 5.3.2).
