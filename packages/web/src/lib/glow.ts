/** Controls that light up under the mouse. components.css draws the light. */
const GLOWING = '[data-slot="button"], [data-slot="tabs-tab"], [data-slot="toggle"], .glow';

/**
 * Moves the soft hover light to the mouse. components.css draws it at --glow-x and
 * --glow-y, which this sets on the hovered control.
 */
export function startGlow(root: Document = document): () => void {
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const control = (event.target as Element | null)?.closest<HTMLElement>(GLOWING);
    if (!control) return;
    const box = control.getBoundingClientRect();
    control.style.setProperty("--glow-x", `${(event.clientX - box.left).toFixed(1)}px`);
    control.style.setProperty("--glow-y", `${(event.clientY - box.top).toFixed(1)}px`);
  };

  root.addEventListener("pointermove", move, { passive: true });
  return () => root.removeEventListener("pointermove", move);
}
