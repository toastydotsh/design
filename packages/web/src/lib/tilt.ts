/**
 * Tilts buttons and `.tilt` elements toward the mouse. components.css lifts them on hover
 * and turns --tilt-x and --tilt-y into a 3D rotation; reduced motion drops both.
 */

/** Elements that lift and tilt. Ghost and link buttons have no surface to lift. */
const TILTABLE = [
  ".tilt",
  '[data-slot="button"]:not([data-variant="ghost"], [data-variant="link"], :disabled, [data-disabled])',
].join(", ");

/** Largest tilt toward the pointer, in degrees: leaning up and down (around the x axis)
    and side to side (around the y axis). Side to side reads better, so it leans further. */
const MAX_TILT_X = 10;
const MAX_TILT_Y = 18;

/** Start tilting under root. Returns a function that stops and flattens everything. */
export function startTilt(root: Document = document): () => void {
  let current: HTMLElement | null = null;

  const flatten = () => {
    current?.style.removeProperty("--tilt-x");
    current?.style.removeProperty("--tilt-y");
    current = null;
  };

  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const target = (event.target as Element | null)?.closest<HTMLElement>(TILTABLE) ?? null;
    if (target !== current) flatten();
    if (!target) return;

    current = target;
    const box = target.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    target.style.setProperty("--tilt-x", `${(-y * MAX_TILT_X * 2).toFixed(2)}deg`);
    target.style.setProperty("--tilt-y", `${(x * MAX_TILT_Y * 2).toFixed(2)}deg`);
  };

  root.addEventListener("pointermove", move, { passive: true });
  root.documentElement.addEventListener("pointerleave", flatten);
  return () => {
    root.removeEventListener("pointermove", move);
    root.documentElement.removeEventListener("pointerleave", flatten);
    flatten();
  };
}
