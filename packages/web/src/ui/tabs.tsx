"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { useRender } from "@base-ui/react/use-render";
import * as React from "react";
import {
  type SegmentedControlSize,
  segmentedControlItemLayoutClassName,
  segmentedControlItemSizeClassNames,
} from "../lib/segmented-control";
import { cn } from "../lib/utils";
import { ViewVisibilityContext } from "../lib/view-visibility";

type TabsVariant = "default" | "underline";
type TabsSize = SegmentedControlSize;

const TabsListContext: React.Context<TabsSize> = React.createContext<TabsSize>("default");

export function Tabs({ className, ...props }: TabsPrimitive.Root.Props): React.ReactElement {
  return (
    <TabsPrimitive.Root
      className={cn("flex flex-col gap-2 data-[orientation=vertical]:flex-row", className)}
      data-slot="tabs"
      {...props}
    />
  );
}

export function TabsList({
  variant = "default",
  size = "default",
  className,
  children,
  ...props
}: TabsPrimitive.List.Props & {
  size?: TabsSize;
  variant?: TabsVariant;
}): React.ReactElement {
  return (
    <TabsPrimitive.List
      className={cn(
        "relative z-0 flex w-fit items-center justify-center gap-x-0.5 text-muted-foreground",
        "data-[orientation=vertical]:flex-col",
        variant === "default"
          ? "rounded-lg bg-muted p-0.5 text-muted-foreground"
          : "data-[orientation=vertical]:px-1 data-[orientation=horizontal]:py-1 *:data-[slot=tabs-tab]:hover:text-foreground",
        className,
      )}
      data-size={size}
      data-slot="tabs-list"
      data-variant={variant}
      {...props}
    >
      <TabsListContext.Provider value={size}>{children}</TabsListContext.Provider>
      {variant === "underline" ? (
        <TabsPrimitive.Indicator
          className="absolute bottom-0 left-0 z-10 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) -translate-y-(--active-tab-bottom) bg-primary transition-[width,translate] data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:translate-y-px data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:-translate-x-px"
          data-slot="tab-indicator"
        />
      ) : (
        // The selected fill slides between tabs instead of fading per tab.
        <TabsPrimitive.Indicator
          className="absolute top-0 left-0 -z-10 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) rounded-md bg-[var(--selected-fill)] transition-[width,height,translate,background-color]"
          data-slot="tab-indicator"
        />
      )}
    </TabsPrimitive.List>
  );
}

export function TabsTab({
  className,
  size,
  ...props
}: TabsPrimitive.Tab.Props & {
  size?: TabsSize;
}): React.ReactElement {
  const contextSize: TabsSize = React.useContext(TabsListContext);
  const resolvedSize: TabsSize = size ?? contextSize;

  return (
    <TabsPrimitive.Tab
      className={cn(
        "relative flex shrink-0 grow cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-transparent font-medium text-base outline-none transition-[color,background-color,box-shadow] hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring data-disabled:pointer-events-none data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-active:text-foreground data-disabled:opacity-64 sm:text-sm",
        segmentedControlItemLayoutClassName,
        segmentedControlItemSizeClassNames[resolvedSize],
        className,
      )}
      data-size={resolvedSize}
      data-slot="tabs-tab"
      {...props}
    />
  );
}

function RetainedPanel({
  elementProps,
  state,
  render,
  eager,
}: {
  elementProps: React.HTMLAttributes<HTMLDivElement>;
  state: TabsPrimitive.Panel.State;
  render: TabsPrimitive.Panel.Props["render"];
  eager: boolean;
}): React.ReactElement {
  const visible = React.useContext(ViewVisibilityContext);
  const [visited, setVisited] = React.useState(eager || !state.hidden);
  if (!state.hidden && !visited) setVisited(true);
  return useRender({
    defaultTagName: "div",
    render,
    state: { ...state },
    props: {
      ...elementProps,
      children: visited ? (
        <ViewVisibilityContext.Provider value={visible && !state.hidden}>
          {elementProps.children}
        </ViewVisibilityContext.Provider>
      ) : null,
    },
  });
}

export function TabsPanel({
  className,
  keepMounted,
  render,
  ...props
}: TabsPrimitive.Panel.Props): React.ReactElement {
  return (
    <TabsPrimitive.Panel
      // Base UI panels are keyboard-focusable, so keep a visible focus indicator.
      className={cn(
        "flex-1 outline-none focus-visible:ring-2 focus-visible:ring-ring [&[hidden]]:hidden",
        className,
      )}
      data-slot="tabs-content"
      keepMounted={keepMounted ?? true}
      render={
        keepMounted !== false
          ? (elementProps, state) => (
              <RetainedPanel
                key={props.value}
                elementProps={elementProps}
                state={state}
                render={render}
                eager={keepMounted === true}
              />
            )
          : render
      }
      {...props}
    />
  );
}

export {
  TabsPrimitive,
  TabsTab as TabsTrigger,
  TabsPanel as TabsContent,
  type TabsSize,
  type TabsVariant,
};
