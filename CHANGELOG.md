# Changelog

Every release of `@toasty/design` on [ants.land](https://ants.land/@toasty/design).

## 0.4.1

### Added

- Every export has a description, which editors show on hover.
- The package is licensed under Apache-2.0 and links to its
  [source repository](https://github.com/toastydotsh/design). The fonts keep the SIL
  Open Font License.

### Changed

- The Vite plugin ships the list of modules it pre-bundles, so it no longer reads
  files when the dev server starts.

## 0.4.0

### Added

- `@toasty/design/vite`, a Vite plugin that pre-bundles what the components import.
  The components ship as TypeScript source, which Vite's dependency scan doesn't
  follow, so without it the dev server serves Base UI unbundled and its CommonJS
  dependencies fail to import.

## 0.3.1

### Fixed

- A toggle group's selected fill snaps to its item on resize, as 0.2.0 intended. The
  stylesheet now turns off the slide while the group marks the fill instant.

## 0.3.0

### Added

- `themeTokens` returns eight graph lane colours, `--graph-lane-1` to
  `--graph-lane-8`: the palette's accents, held to 3:1 against the page and hover
  surfaces.
- `mix()` is exported from `@toasty/design/tokens`, to blend two hex colours.

## 0.2.0

### Added

- `scheme()` is exported from `@toasty/design/tokens`, to build a Base16 theme from
  a name, a variant and sixteen colours.

### Changed

- The hover light's radius is the hovered element's largest side, so it spreads
  as far across a wide field or text box as across a button.
- Autocomplete fields light up and take the focus tint as one control, like input
  groups.
- Segmented tracks sit closer around their items.

### Fixed

- A toggle group's selected fill snaps to its item when the group resizes, instead
  of trailing behind.
- Default tabs show the selected tab's fill before the sliding indicator has measured
  them.
- `rounded-2xl` is square, like every other radius.

## 0.1.0

### Added

- First release: tokens and the toasty light and dark themes, Tailwind CSS v4
  styles, Figtree and Manrope, the logos, and React components on Base UI.
