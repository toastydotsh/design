# toasty design system

Shared design tokens and components for toasty products. Web is the first
platform; iOS, Android and other targets will consume the same tokens.

## Layout

| Path              | Package               | Contents                                                                                 |
| ----------------- | --------------------- | ---------------------------------------------------------------------------------------- |
| `packages/design` | `@toasty/design`      | Tokens, Base16 themes, Tailwind CSS v4 styles, fonts, logos, React components on Base UI |
| `apps/site`       | `@toasty/design-site` | Showcase site that renders every foundation and component                                |

`@toasty/design/tokens` holds the platform-neutral part: brand colors, type, radii,
and the toasty light and dark Base16 themes with contrast-corrected semantic
roles. `themeTokens(theme)` returns CSS custom properties for the web; native
platforms should consume the same palettes and derive the same roles.

## Run locally

Requires [Bun](https://bun.sh).

```sh
bun install
bun run dev
```

The site opens at http://127.0.0.1:5180. Set `PORT` to change it. Use the theme
picker in the sidebar to check components in toasty light and toasty dark.

## Checks

```sh
bun run typecheck
bun run format:check
bun run vite-imports:check
bun run build
```

Run `bun run vite-imports` after a component starts or stops importing a module, to
update the list the Vite plugin pre-bundles.

## Deploy

The showcase site runs on Cloudflare Workers at https://design.toasty.sh.
`apps/site/cloudflare.config.ts` sets the Worker name, account and domain.

```sh
bun run deploy
```

This builds the site with the Cloudflare Vite plugin and deploys it with the
[`cf` CLI](https://www.npmjs.com/package/cf). Sign in first with
`bunx cf auth login`.

## Publish

Bump `version` in `packages/design/package.json` and add the release to
[CHANGELOG.md](CHANGELOG.md), with what was added, changed, fixed or removed.
Then run `sh scripts/publish.sh` after signing in to ants.land once with
`ant login`. It packs a copy of only the package's files, since `ant publish`
packs the whole directory it runs in. Pass `--dry-run` to check the payload.

## Use it

`@toasty/design` is published to [ants.land](https://ants.land/@toasty/design).
Point the `@toasty` scope at its registry in the site's `.npmrc`, then add it:

```ini
@toasty:registry=https://npm.ants.land
```

```sh
bun add @toasty/design
```

It needs `react`, `react-dom`, `@base-ui/react` and `tailwindcss` from the site.
The components are TypeScript source, so the site's bundler compiles them. With Vite,
add the package's plugin so the dev server pre-bundles what they import:

```ts
import toastyDesign from "@toasty/design/vite";

export default defineConfig({ plugins: [react(), tailwindcss(), toastyDesign()] });
```

Tailwind CSS needs to scan the components for their classes. `styles.css` does this
for its own directory; if the site builds its stylesheet without importing it, add
`@source` for `node_modules/@toasty/design/src`.

Import the stylesheet once from a Tailwind CSS v4 entry, then import components
by path:

```css
@import "@toasty/design/styles.css";
```

```tsx
import { Button } from "@toasty/design/ui/button";
import { applyTheme } from "@toasty/design/lib/theme";
import { DEFAULT_THEME } from "@toasty/design/tokens";

applyTheme(DEFAULT_THEME);
```

## Principles

- Toast `#e8822e`, Crust `#241a14` and Crumb `#f8f0e6` are the identity colors.
  Small text and button foregrounds use contrast-corrected roles from
  `themeTokens`, because the exact toast orange does not reach 4.5:1.
- Figtree is the interface family: Medium for body text, SemiBold for controls
  and subheadings. Manrope Bold sets sentence-case display headings.
- Everything is flat and solid: no translucency, blur or highlights. Controls,
  fields and panes have no shadow; in light themes fields are white wells. Cards
  use `--shadow-card` and overlays the strongest, `--shadow-overlay`.
- Focus and selection show as fills, never outlines or rings: a focused control
  tints itself with its own text colour, and selected items take the selected fill.
  Forced colors fall back to a system outline. Validation keeps its red boundary.
- A soft, wide light follows the mouse across hovered buttons, tabs, toggles, fields,
  select and menu rows and `.glow` elements, between the fill and the label. Its radius
  is the element's largest side, so it spreads as far across a wide field as across a
  button. Call `startGlow()` from `@toasty/design/lib/glow` once.
- `.tilt` elements lift on hover and their `.tilt-surface` leans toward the mouse,
  more side to side than up and down; text stays flat so it stays sharp. Call
  `startTilt()` from `@toasty/design/lib/tilt` once. Reduced motion keeps only
  the hover shadow.
- Unavailable items keep full opacity but use the `--text-disabled` theme role, so
  a disabled tab, row or option reads differently from an available one. Disabled
  checkboxes and fields are hollow outlines, and checkbox labels dim with them.
- Selection moves instead of fading: segmented tabs, toggle groups and the
  highlight in menus and selects slide one shared fill to the new item.
- A row that does not fit, such as tabs in a narrow bar, scrolls sideways instead
  of wrapping or squeezing. Wrap it in `.scroll-fade-inline`: it fades out at
  whichever edge still has content past it.
- Use the logo SVGs. Do not recreate the wordmark in live text. The toast icon
  keeps its own colours on every theme; the wordmark takes `--brand-logo`.
- Every corner is square: controls, fields, popups, cards, dialogs and the
  indicators inside them. `packages/design/src/styles/shape.css` owns this and
  overrides the radii built into each component.

## License

`@toasty/design` is licensed under [Apache-2.0](LICENSE), except for its fonts.
Figtree and Manrope are distributed under the SIL Open Font License; see
`OFL.txt` in each folder under `packages/design/assets/fonts`. Both are the
variable Latin and Latin Extended subsets from Fontsource (Figtree 5.3.1,
Manrope 5.3.2).
