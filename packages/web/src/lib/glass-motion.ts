/**
 * Pointer reactions for glass, after liquidglass.onemorethink.dev:
 * - light: the pointer is a light source anywhere on the page; every glass surface on
 *   screen lights the rim that faces it, brighter the closer it is;
 * - glint: a soft light follows the pointer across the control under it;
 * - pull: held and dragged, a control follows the pointer a little way through a rubber
 *   band, stretches along the pull and springs back like gel when released.
 * Hover and press swell are CSS (glass.css). Cards, menus and fields never move.
 */

/** Surfaces that catch the pointer light. glass.css draws the lit rim for the same list. */
export const LIT_SURFACES = [
  ".glass-surface",
  '[data-slot="menu-popup"]',
  '[data-slot="menu-sub-content"]',
  '[data-slot="select-surface"]',
  '[data-slot="popover-popup"]',
  '[data-slot="autocomplete-surface"]',
  '[data-slot="tooltip-popup"]',
  '[data-slot="dialog-popup"]',
  '[data-slot="alert-dialog-popup"]',
  '[data-slot="button"]:not([data-variant="link"], [data-variant="ghost"])',
  '[data-slot="toggle"]:not([data-slot="toggle-group"] > *)',
  '[data-slot="tabs-list"][data-variant="default"] > [data-slot="tab-indicator"]',
  '[data-slot="toggle-group-indicator"]',
  '[data-slot="input-group"]',
  '[data-slot="select-trigger"]',
  '[data-slot="select-button"]',
  '[data-slot="checkbox"]',
  ':is([data-slot="input-control"], [data-slot="textarea-control"]):not([data-slot="input-group"] *)',
].join(", ");

/** Distance from a surface's edge at which its light has faded out completely. */
const LIGHT_REACH_PX = 280;

/** Full strength over the surface, easing to nothing at LIGHT_REACH_PX from its edge. */
function proximity(distance: number): number {
  const t = Math.min(Math.max(1 - distance / LIGHT_REACH_PX, 0), 1);
  return t * t * (3 - 2 * t);
}

/** Controls that catch the light. */
const GLINT = [
  '[data-slot="button"]:not([data-variant="link"], [data-variant="ghost"])',
  '[data-slot="toggle"]',
  '[data-slot="checkbox"]',
].join(", ");

/** Controls that can be pulled. Items inside segmented tracks stay put. */
const PULL = [
  '[data-slot="button"]:not([data-variant="link"])',
  '[data-slot="toggle"]:not([data-slot="toggle-group"] > *)',
].join(", ");

/** Furthest a control travels, and the stretch it reaches there. */
const MAX_PULL_PX = 10;
const MAX_STRETCH = 0.08;
/** Small controls follow from the press point; wider ones once the pointer leaves them. */
const FOLLOW_FROM_PRESS_PX = 72;

function reducedMotion(): boolean {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function interactive(element: Element | null, selector: string): HTMLElement | null {
  const control = element?.closest<HTMLElement>(selector);
  if (!control || control.matches(":disabled, [data-disabled]")) return null;
  return control;
}

function setGlint(control: HTMLElement, event: PointerEvent): void {
  const box = control.getBoundingClientRect();
  // getBoundingClientRect includes the swell; convert back to the unscaled surface.
  const x = ((event.clientX - box.left) / box.width) * control.offsetWidth;
  const y = ((event.clientY - box.top) / box.height) * control.offsetHeight;
  control.style.setProperty(
    "background-image",
    `radial-gradient(circle at ${x}px ${y}px, var(--glass-glint), transparent 70%)`,
  );
}

function clearGlint(control: HTMLElement): void {
  control.style.removeProperty("background-image");
}

/** Approaches the limit smoothly however far the pointer goes. */
function rubberBand(distance: number): number {
  return Math.sign(distance) * MAX_PULL_PX * (1 - Math.exp(-Math.abs(distance) / 40));
}

type Pull = { control: HTMLElement; pointerId: number; startX: number; startY: number };

/**
 * Keep every on-screen lit surface pointed at the pointer. Surfaces are found as they
 * mount (including portalled menus); only visible ones are updated, once per frame.
 */
function startLight(root: Document): () => void {
  // Without IntersectionObserver (test DOMs, old engines) the light rests at the top.
  if (typeof IntersectionObserver === "undefined") return () => {};
  const visible = new Set<HTMLElement>();
  const tracked = new Set<HTMLElement>();
  let pointer: { x: number; y: number } | null = null;
  let frame = 0;

  const light = (element: HTMLElement) => {
    if (!pointer) {
      element.style.removeProperty("--glass-light-angle");
      element.style.removeProperty("--glass-light-strength");
      return;
    }
    const box = element.getBoundingClientRect();
    const dx = pointer.x - (box.left + box.width / 2);
    const dy = pointer.y - (box.top + box.height / 2);
    // CSS gradient angles start at "to top" and turn clockwise.
    const angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
    // Proximity is measured to the nearest edge, so long toolbars respond along their length.
    const outsideX = Math.max(box.left - pointer.x, 0, pointer.x - box.right);
    const outsideY = Math.max(box.top - pointer.y, 0, pointer.y - box.bottom);
    const strength = proximity(Math.hypot(outsideX, outsideY));
    element.style.setProperty("--glass-light-angle", `${angle.toFixed(1)}deg`);
    element.style.setProperty("--glass-light-strength", strength.toFixed(3));
  };

  const update = () => {
    frame = 0;
    for (const element of visible) light(element);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  const intersections = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (entry.isIntersecting) {
        visible.add(element);
        light(element);
      } else {
        visible.delete(element);
      }
    }
  });

  const scan = () => {
    for (const element of root.querySelectorAll<HTMLElement>(LIT_SURFACES)) {
      if (tracked.has(element)) continue;
      tracked.add(element);
      intersections.observe(element);
    }
    for (const element of tracked) {
      if (element.isConnected) continue;
      intersections.unobserve(element);
      tracked.delete(element);
      visible.delete(element);
    }
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  };
  // Leaving the window rests the light at the top.
  const onLeave = (event: MouseEvent) => {
    if (event.relatedTarget) return;
    pointer = null;
    schedule();
  };

  scan();
  const mutations = new MutationObserver(scan);
  mutations.observe(root.body, { childList: true, subtree: true });
  root.addEventListener("pointermove", onMove, { passive: true });
  root.addEventListener("mouseout", onLeave, { passive: true });
  root.addEventListener("scroll", schedule, { capture: true, passive: true });

  return () => {
    cancelAnimationFrame(frame);
    mutations.disconnect();
    intersections.disconnect();
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("mouseout", onLeave);
    root.removeEventListener("scroll", schedule, { capture: true });
    pointer = null;
    for (const element of tracked) light(element);
  };
}

export function startGlassMotion(root: Document = document): () => void {
  let glinting: HTMLElement | null = null;
  let pull: Pull | null = null;
  const stopLight = startLight(root);
  // Entrance animations, such as a checkbox's mark drawing in, wait for the first
  // interaction so content already on the page does not animate on load.
  const markInteracted = () => {
    root.documentElement.dataset.glassInteracted = "";
  };
  root.addEventListener("pointerdown", markInteracted, { once: true, passive: true });
  root.addEventListener("keydown", markInteracted, { once: true, passive: true });

  const onPointerMove = (event: PointerEvent) => {
    if (pull && event.pointerId === pull.pointerId) {
      movePull(pull, event);
      // The light leans toward the pointer, even past the edge.
      if (pull.control.matches(GLINT)) setGlint(pull.control, event);
      return;
    }
    if (event.pointerType !== "mouse") return;
    const control = interactive(event.target as Element, GLINT);
    if (glinting && glinting !== control) clearGlint(glinting);
    glinting = control;
    if (control) setGlint(control, event);
  };

  const onPointerLeave = (event: PointerEvent) => {
    if (pull?.control === glinting) return;
    if (glinting && !glinting.contains(event.relatedTarget as Node | null)) {
      clearGlint(glinting);
      glinting = null;
    }
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 || event.pointerType === "touch" || reducedMotion()) return;
    const control = interactive(event.target as Element, PULL);
    if (!control) return;
    pull = { control, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY };
    control.dataset.glassPulling = "";
  };

  const movePull = ({ control, startX, startY }: Pull, event: PointerEvent) => {
    const box = control.getBoundingClientRect();
    let dx = event.clientX - startX;
    let dy = event.clientY - startY;
    if (control.offsetWidth > FOLLOW_FROM_PRESS_PX) {
      // Wide controls hold still until the pointer is past their edge.
      dx = event.clientX - Math.min(Math.max(event.clientX, box.left), box.right);
      dy = event.clientY - Math.min(Math.max(event.clientY, box.top), box.bottom);
    }
    const x = rubberBand(dx);
    const y = rubberBand(dy);
    const reach = Math.min(Math.hypot(x, y) / MAX_PULL_PX, 1);
    const along = 1 + MAX_STRETCH * reach;
    const across = 1 - (MAX_STRETCH / 2) * reach;
    const horizontal = Math.abs(x) >= Math.abs(y);
    control.style.setProperty("translate", `${x}px ${y}px`);
    control.style.setProperty("scale", horizontal ? `${along} ${across}` : `${across} ${along}`);
  };

  const endPull = (event: PointerEvent) => {
    if (!pull || event.pointerId !== pull.pointerId) return;
    const { control } = pull;
    pull = null;
    delete control.dataset.glassPulling;
    // Removing the inline values lets the spring transition carry it home.
    control.style.removeProperty("translate");
    control.style.removeProperty("scale");
    if (!control.contains(event.target as Node | null)) {
      clearGlint(control);
      if (glinting === control) glinting = null;
    }
  };

  root.addEventListener("pointermove", onPointerMove, { passive: true });
  root.addEventListener("pointerout", onPointerLeave, { passive: true });
  root.addEventListener("pointerdown", onPointerDown, { passive: true });
  root.addEventListener("pointerup", endPull, { passive: true });
  root.addEventListener("pointercancel", endPull, { passive: true });

  return () => {
    stopLight();
    root.removeEventListener("pointerdown", markInteracted);
    root.removeEventListener("keydown", markInteracted);
    root.removeEventListener("pointermove", onPointerMove);
    root.removeEventListener("pointerout", onPointerLeave);
    root.removeEventListener("pointerdown", onPointerDown);
    root.removeEventListener("pointerup", endPull);
    root.removeEventListener("pointercancel", endPull);
    if (glinting) clearGlint(glinting);
  };
}
