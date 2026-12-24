"use client";

import * as React from "react";

type HighlightState = {
  left: number;
  top: number;
  width: number;
  height: number;
  visible: boolean;
  /** Appearing after being hidden: jump into place instead of sliding from the last row. */
  instant: boolean;
  destructive: boolean;
  disabled: boolean;
};

/** Highlight hand-offs clear the old row before marking the new one; bridge the gap. */
const HIDE_DELAY_MS = 80;

const HIDDEN: HighlightState = {
  left: 0,
  top: 0,
  width: 0,
  height: 0,
  visible: false,
  instant: true,
  destructive: false,
  disabled: false,
};

/** Layout offset of row inside container, unaffected by the popup's scale animation. */
function offsetWithin(row: HTMLElement, container: HTMLElement) {
  let left = 0;
  let top = 0;
  let element: HTMLElement | null = row;
  while (element && element !== container) {
    left += element.offsetLeft;
    top += element.offsetTop;
    element = element.offsetParent as HTMLElement | null;
  }
  return element === container ? { left, top } : null;
}

/**
 * One fill that slides to the highlighted row, like the tab and toggle indicators.
 * Render it as a child of the list's scroll container, which must be positioned.
 */
export function SlidingHighlight({ rows }: { rows: string }): React.ReactElement {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [state, setState] = React.useState<HighlightState>(HIDDEN);

  React.useLayoutEffect(() => {
    const container = ref.current?.parentElement;
    if (!container) return;
    let wasVisible = false;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const hide = () => {
      wasVisible = false;
      setState((current) => ({ ...current, visible: false }));
    };

    const measure = () => {
      // Disabled rows still take the keyboard highlight, so the position stays visible.
      const row = container.querySelector<HTMLElement>(`:is(${rows})[data-highlighted]`);
      const offset = row && offsetWithin(row, container);
      if (!row || !offset) {
        if (wasVisible && hideTimer === undefined) {
          hideTimer = setTimeout(() => {
            hideTimer = undefined;
            hide();
          }, HIDE_DELAY_MS);
        }
        return;
      }
      clearTimeout(hideTimer);
      hideTimer = undefined;
      setState({
        ...offset,
        width: row.offsetWidth,
        height: row.offsetHeight,
        visible: true,
        instant: !wasVisible,
        destructive: row.dataset.variant === "destructive",
        disabled: row.hasAttribute("data-disabled"),
      });
      wasVisible = true;
    };

    measure();
    const mutations = new MutationObserver(measure);
    mutations.observe(container, {
      attributes: true,
      attributeFilter: ["data-highlighted"],
      childList: true,
      subtree: true,
    });
    // Environments without ResizeObserver still track highlight changes, just not resizes.
    const resizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    resizes?.observe(container);
    return () => {
      clearTimeout(hideTimer);
      mutations.disconnect();
      resizes?.disconnect();
    };
  }, [rows]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 -z-10"
      data-destructive={state.destructive ? "" : undefined}
      data-disabled={state.disabled ? "" : undefined}
      data-instant={state.instant ? "" : undefined}
      data-slot="sliding-highlight"
      data-visible={state.visible ? "" : undefined}
      style={{
        width: state.width,
        height: state.height,
        translate: `${state.left}px ${state.top}px`,
      }}
    />
  );
}
