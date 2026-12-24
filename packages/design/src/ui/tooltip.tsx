"use client";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import type React from "react";
import { cn } from "../lib/utils";

/** Creates a handle that connects a tooltip to triggers rendered outside it. */
export const TooltipCreateHandle: typeof TooltipPrimitive.createHandle =
  TooltipPrimitive.createHandle;

/** Shares opening and closing delays between the tooltips inside it. */
export const TooltipProvider: typeof TooltipPrimitive.Provider = TooltipPrimitive.Provider;

/** A short hint shown on hover or focus. Holds the open state and renders no element. */
export const Tooltip: typeof TooltipPrimitive.Root = TooltipPrimitive.Root;

/** Adds a tooltip to one element. Without `content`, it renders the element alone. */
export function TooltipHint({
  children,
  content,
  side = "top",
  disabled = false,
}: {
  children: React.ReactElement;
  content?: React.ReactNode;
  side?: TooltipPrimitive.Positioner.Props["side"];
  disabled?: boolean;
}): React.ReactElement {
  if (!content) return children;
  return (
    <Tooltip disabled={disabled}>
      <TooltipPrimitive.Trigger render={children} />
      <TooltipPopup side={side}>{content}</TooltipPopup>
    </Tooltip>
  );
}

/** The element that shows the tooltip. */
export function TooltipTrigger(props: TooltipPrimitive.Trigger.Props): React.ReactElement {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

/** The tooltip itself, with its portal and positioner included. */
export function TooltipPopup({
  className,
  align = "center",
  sideOffset = 4,
  side = "top",
  anchor,
  children,
  portalProps,
  ...props
}: TooltipPrimitive.Popup.Props & {
  align?: TooltipPrimitive.Positioner.Props["align"];
  side?: TooltipPrimitive.Positioner.Props["side"];
  sideOffset?: TooltipPrimitive.Positioner.Props["sideOffset"];
  anchor?: TooltipPrimitive.Positioner.Props["anchor"];
  portalProps?: TooltipPrimitive.Portal.Props;
}): React.ReactElement {
  return (
    <TooltipPrimitive.Portal {...portalProps}>
      <TooltipPrimitive.Positioner
        align={align}
        anchor={anchor}
        className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom,transform] data-instant:transition-none"
        data-slot="tooltip-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <TooltipPrimitive.Popup
          role="tooltip"
          className={cn(
            "relative flex h-(--popup-height,auto) w-(--popup-width,auto) max-w-[min(24rem,var(--available-width))] origin-(--transform-origin) text-balance [overflow-wrap:anywhere] rounded-md border bg-popover not-dark:bg-clip-padding text-popover-foreground text-xs shadow-md/5 transition-[width,height,scale,opacity] motion-reduce:transition-none before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] data-ending-style:scale-98 data-starting-style:scale-98 data-ending-style:opacity-0 data-starting-style:opacity-0 data-instant:duration-0",
            className,
          )}
          data-slot="tooltip-popup"
          {...props}
        >
          <TooltipPrimitive.Viewport
            className="relative size-full overflow-clip px-(--viewport-inline-padding) py-1 [--viewport-inline-padding:--spacing(2)] data-instant:transition-none **:data-current:data-ending-style:opacity-0 **:data-current:data-starting-style:opacity-0 **:data-previous:data-ending-style:opacity-0 **:data-previous:data-starting-style:opacity-0 **:data-current:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding)-2px)] **:data-previous:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding)-2px)] **:data-previous:truncate **:data-current:opacity-100 **:data-previous:opacity-100 **:data-current:transition-opacity **:data-previous:transition-opacity"
            data-slot="tooltip-viewport"
          >
            {children}
          </TooltipPrimitive.Viewport>
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export {
  /** The unstyled Base UI tooltip parts. */
  TooltipPrimitive,
  TooltipPopup as TooltipContent,
};
