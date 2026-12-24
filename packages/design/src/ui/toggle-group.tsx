"use client";

import type { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";
import { segmentedControlItemSizeClassNames } from "../lib/segmented-control";
import { cn } from "../lib/utils";
import { Separator } from "./separator";
import { Toggle as ToggleComponent, type toggleVariants } from "./toggle";

/** The variant and size a toggle group passes to its items. */
export const ToggleGroupContext: React.Context<VariantProps<typeof toggleVariants>> =
  React.createContext<VariantProps<typeof toggleVariants>>({
    size: "default",
    variant: "default",
  });

type IndicatorBox = {
  left: number;
  top: number;
  width: number;
  height: number;
  /** Set when a resize moved the item: the fill follows at once instead of sliding. */
  instant: boolean;
};

/** Track the single pressed item so one shared fill can slide between items. */
function usePressedItemBox(
  group: React.RefObject<HTMLElement | null>,
  enabled: boolean,
): IndicatorBox | null {
  const [box, setBox] = React.useState<IndicatorBox | null>(null);

  React.useLayoutEffect(() => {
    const element = group.current;
    if (!enabled || !element) {
      setBox(null);
      return;
    }

    const measure = (instant: boolean) => {
      const pressed = element.querySelectorAll<HTMLElement>(
        ':scope > [data-slot="toggle"][data-pressed]',
      );
      // Multiple selection keeps per-item fills; there is no single position to slide to.
      if (pressed.length !== 1) {
        setBox(null);
        return;
      }
      const item = pressed[0]!;
      const next = {
        left: item.offsetLeft,
        top: item.offsetTop,
        width: item.offsetWidth,
        height: item.offsetHeight,
        instant,
      };
      setBox((current) =>
        current &&
        current.left === next.left &&
        current.top === next.top &&
        current.width === next.width &&
        current.height === next.height &&
        current.instant === next.instant
          ? current
          : next,
      );
    };

    measure(true);
    const mutations = new MutationObserver(() => measure(false));
    mutations.observe(element, {
      attributes: true,
      attributeFilter: ["data-pressed"],
      childList: true,
      subtree: true,
    });
    // Environments without ResizeObserver still track selection changes, just not resizes.
    // A resize, such as the sidebar opening, snaps the fill so it never trails its item.
    const resizes =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => measure(true));
    resizes?.observe(element);
    return () => {
      mutations.disconnect();
      resizes?.disconnect();
    };
  }, [group, enabled]);

  return box;
}

/** A set of toggles. In the default variant, one shared fill slides to the pressed item. */
export function ToggleGroup({
  className,
  variant = "default",
  size = "default",
  orientation = "horizontal",
  children,
  ref,
  ...props
}: ToggleGroupPrimitive.Props & VariantProps<typeof toggleVariants>): React.ReactElement {
  const groupRef = React.useRef<HTMLDivElement | null>(null);
  const indicator = usePressedItemBox(groupRef, variant === "default");
  const setRefs = React.useCallback(
    (element: HTMLDivElement | null) => {
      groupRef.current = element;
      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    },
    [ref],
  );

  return (
    <ToggleGroupPrimitive
      ref={setRefs}
      className={cn(
        "relative z-0 flex w-fit *:focus-visible:z-10 dark:*:[[data-slot=separator]:has(+[data-slot=toggle]:hover)]:before:bg-input/64 dark:*:[[data-slot=separator]:has(+[data-slot=toggle][data-pressed])]:before:bg-input dark:*:[[data-slot=toggle]:hover+[data-slot=separator]]:before:bg-input/64 dark:*:[[data-slot=toggle][data-pressed]+[data-slot=separator]]:before:bg-input",
        orientation === "horizontal"
          ? "*:pointer-coarse:after:min-w-auto"
          : "*:pointer-coarse:after:min-h-auto",
        variant === "default"
          ? "items-center gap-0.5 rounded-lg p-1"
          : orientation === "horizontal"
            ? "*:not-first:rounded-s-none *:not-last:rounded-e-none *:not-first:border-s-0 *:not-last:border-e-0 *:not-first:not-data-[slot=separator]:before:-start-[0.5px] *:not-last:not-data-[slot=separator]:before:-end-[0.5px] *:not-first:before:rounded-s-none *:not-last:before:rounded-e-none"
            : "flex-col *:not-first:rounded-t-none *:not-last:rounded-b-none *:not-first:border-t-0 *:not-last:border-b-0 *:not-first:not-data-[slot=separator]:before:-top-[0.5px] *:not-last:not-data-[slot=separator]:before:-bottom-[0.5px] *:not-first:before:rounded-t-none *:not-last:before:rounded-b-none *:data-[slot=toggle]:not-last:before:hidden dark:*:last:before:hidden dark:*:first:before:block",
        className,
      )}
      data-indicator={indicator ? "" : undefined}
      data-size={size}
      data-slot="toggle-group"
      data-variant={variant}
      orientation={orientation}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ size, variant }}>
        {children}
      </ToggleGroupContext.Provider>
      {indicator && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 -z-10 rounded-md bg-[var(--selected-fill)] transition-[width,height,translate,background-color]"
          data-slot="toggle-group-indicator"
          data-instant={indicator.instant ? "" : undefined}
          style={{
            width: indicator.width,
            height: indicator.height,
            translate: `${indicator.left}px ${indicator.top}px`,
          }}
        />
      )}
    </ToggleGroupPrimitive>
  );
}

/** One toggle in the group. The group's variant and size take precedence over its own. */
export function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>): React.ReactElement {
  const context = React.useContext(ToggleGroupContext);

  const resolvedVariant = context.variant || variant;
  const resolvedSize = context.size || size;
  // Items in the default group share the segmented-control shape used by tabs.
  const segmented =
    resolvedVariant === "default" &&
    cn(
      "rounded-md before:rounded-[calc(var(--radius-md)-1px)]",
      segmentedControlItemSizeClassNames[resolvedSize ?? "default"],
    );

  return (
    <ToggleComponent
      className={cn(segmented, className)}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      size={resolvedSize}
      variant={resolvedVariant}
      {...props}
    >
      {children}
    </ToggleComponent>
  );
}

/** A line between items of a group, vertical by default. */
export function ToggleGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: {
  className?: string;
} & React.ComponentProps<typeof Separator>): React.ReactElement {
  return (
    <Separator
      className={cn(
        "pointer-events-none relative bg-input before:absolute before:inset-0 dark:before:bg-input/32",
        className,
      )}
      orientation={orientation}
      {...props}
    />
  );
}

export {
  /** The unstyled Base UI toggle group. */
  ToggleGroupPrimitive,
};
