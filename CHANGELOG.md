# Changelog

Every release of `@toasty/design` on [ants.land](https://ants.land/@toasty/design).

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
