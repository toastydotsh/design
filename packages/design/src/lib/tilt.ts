/**
 * Tilts `.tilt` elements toward the mouse. The hovered element gets data-tilting, --tilt-x
 * and --tilt-y; components.css lifts it and tilts its `.tilt-surface`.
 */

/** Largest tilt toward the pointer, in degrees: leaning up and down (around the x axis)
    and side to side (around the y axis). Side to side reads better, so it leans further. */
const MAX_TILT_X = 10;
const MAX_TILT_Y = 18;

/** Start tilting under root. Returns a function that stops and flattens everything. */
export function startTilt(root: Document = document): () => void {
  let current: HTMLElement | null = null;

  const flatten = () => {
    if (!current) return;
    delete current.dataset.tilting;
    for (const property of ["--tilt-x", "--tilt-y"]) {
      current.style.removeProperty(property);
    }
    current = null;
  };

  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const target = (event.target as Element | null)?.closest<HTMLElement>(".tilt") ?? null;
    if (target !== current) flatten();
    if (!target) return;

    if (!current) {
      current = target;
      target.dataset.tilting = "";
    }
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
