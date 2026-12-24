/** Controls that light up under the mouse. components.css draws the light. */
const GLOWING = [
  '[data-slot="button"]',
  '[data-slot="tabs-tab"]',
  '[data-slot="toggle"]',
  '[data-slot="select-trigger"]',
  '[data-slot="select-item"]',
  '[data-slot="menu-item"]',
  '[data-slot="menu-checkbox-item"]',
  '[data-slot="menu-radio-item"]',
  '[data-slot="menu-sub-trigger"]',
  '[data-slot="checkbox"]',
  '[data-slot="input-group"]',
  '[data-slot="autocomplete-input-group"]',
  // A field inside an input group lights the whole group instead.
  ':is([data-slot="input-control"], [data-slot="textarea-control"]):not([data-slot="input-group"] *, [data-slot="autocomplete-input-group"] *)',
  ".glow",
].join(", ");

/**
 * Moves the soft hover light to the mouse and sizes it to the hovered control.
 * components.css draws it at --glow-x and --glow-y with radius --glow-size, the
 * control's largest side, so a wide field gets as soft a light as a small button.
 */
export function startGlow(root: Document = document): () => void {
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const control = (event.target as Element | null)?.closest<HTMLElement>(GLOWING);
    if (!control) return;
    const box = control.getBoundingClientRect();
    control.style.setProperty("--glow-x", `${(event.clientX - box.left).toFixed(1)}px`);
    control.style.setProperty("--glow-y", `${(event.clientY - box.top).toFixed(1)}px`);
    control.style.setProperty("--glow-size", `${Math.max(box.width, box.height).toFixed(1)}px`);
  };

  root.addEventListener("pointermove", move, { passive: true });
  return () => root.removeEventListener("pointermove", move);
}
