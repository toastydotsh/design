/**
 * Moves the soft hover light on buttons to the mouse. components.css draws it at
 * --glow-x and --glow-y, which this sets on the hovered button.
 */
export function startGlow(root: Document = document): () => void {
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const button = (event.target as Element | null)?.closest<HTMLElement>('[data-slot="button"]');
    if (!button) return;
    const box = button.getBoundingClientRect();
    button.style.setProperty("--glow-x", `${(event.clientX - box.left).toFixed(1)}px`);
    button.style.setProperty("--glow-y", `${(event.clientY - box.top).toFixed(1)}px`);
  };

  root.addEventListener("pointermove", move, { passive: true });
  return () => root.removeEventListener("pointermove", move);
}
