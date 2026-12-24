"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { XIcon } from "lucide-react";
import { useContext, type ReactElement } from "react";
import type React from "react";
import { cn } from "../lib/utils";
import { ViewVisibilityContext } from "../lib/view-visibility";
import { Button } from "./button";

/** Creates a handle that connects a dialog to triggers rendered outside it. */
export const DialogCreateHandle: typeof DialogPrimitive.createHandle = DialogPrimitive.createHandle;

/** A window over the page. Holds the open state and renders no element. */
export const Dialog: typeof DialogPrimitive.Root = DialogPrimitive.Root;

/**
 * Renders the dialog outside its parent, in the document body by default. Renders nothing
 * while the tab panel that contains it is hidden.
 */
export function DialogPortal(props: DialogPrimitive.Portal.Props): ReactElement | null {
  const visible = useContext(ViewVisibilityContext);
  return visible ? <DialogPrimitive.Portal {...props} /> : null;
}

/** The button that opens the dialog. */
export function DialogTrigger(props: DialogPrimitive.Trigger.Props): React.ReactElement {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

/** A button that closes the dialog. */
export function DialogClose(props: DialogPrimitive.Close.Props): React.ReactElement {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

/** The dimmed layer behind the dialog. */
export function DialogBackdrop({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props): React.ReactElement {
  return (
    <DialogPrimitive.Backdrop
      className={cn(
        "fixed inset-0 z-50 bg-black/32 transition-opacity duration-200 motion-reduce:transition-none data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      data-slot="dialog-backdrop"
      {...props}
    />
  );
}

/** The full-screen grid that positions the popup. */
export function DialogViewport({
  className,
  ...props
}: DialogPrimitive.Viewport.Props): React.ReactElement {
  return (
    <DialogPrimitive.Viewport
      className={cn(
        "fixed inset-0 z-50 grid min-w-0 grid-rows-[1fr_auto_3fr] justify-items-center p-[min(1rem,4vw)]",
        className,
      )}
      data-slot="dialog-viewport"
      {...props}
    />
  );
}

/**
 * The dialog itself, with its portal, backdrop, viewport and close button included. It sticks
 * to the bottom edge on small screens unless `bottomStickOnMobile` is false.
 */
export function DialogPopup({
  className,
  children,
  showCloseButton = true,
  bottomStickOnMobile = true,
  closeProps,
  portalProps,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
  bottomStickOnMobile?: boolean;
  closeProps?: DialogPrimitive.Close.Props;
  portalProps?: DialogPrimitive.Portal.Props;
}): React.ReactElement {
  return (
    <DialogPortal {...portalProps}>
      <DialogBackdrop />
      <DialogViewport
        className={cn(bottomStickOnMobile && "max-sm:grid-rows-[1fr_auto] max-sm:p-0 max-sm:pt-12")}
      >
        <DialogPrimitive.Popup
          className={cn(
            // D46: keep the whole dialog reachable when header/footer exceed the viewport.
            "relative row-start-2 flex max-h-full min-h-0 w-full min-w-0 max-w-lg origin-center flex-col scroll-p-1.5 overflow-y-auto overscroll-contain rounded-2xl border bg-popover not-dark:bg-clip-padding text-popover-foreground [overflow-wrap:anywhere] opacity-[calc(1-var(--nested-dialogs))] shadow-lg/5 outline-none transition-[scale,opacity,translate] duration-200 ease-in-out motion-reduce:transition-none will-change-transform before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] data-ending-style:opacity-0 data-starting-style:opacity-0 sm:scale-[calc(1-0.1*var(--nested-dialogs))] sm:data-ending-style:scale-98 sm:data-starting-style:scale-98",
            bottomStickOnMobile &&
              "max-sm:max-w-none max-sm:origin-bottom max-sm:rounded-none max-sm:border-x-0 max-sm:border-t max-sm:border-b-0 max-sm:data-ending-style:translate-y-4 max-sm:data-starting-style:translate-y-4 max-sm:before:hidden max-sm:before:rounded-none",
            className,
          )}
          data-slot="dialog-popup"
          {...props}
        >
          {children}
          {showCloseButton && (
            <DialogPrimitive.Close
              aria-label="Close"
              className="absolute end-2 top-2"
              data-slot="dialog-close"
              render={<Button size="icon" variant="ghost" />}
              {...closeProps}
            >
              <XIcon />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogViewport>
    </DialogPortal>
  );
}

/** Groups the title and description at the top of the popup. */
export function DialogHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "flex min-w-0 shrink-0 flex-col gap-2 p-[min(1.5rem,5vw)] in-[[data-slot=dialog-popup]:has([data-slot=dialog-panel])]:pb-3 in-[[data-slot=dialog-popup]:has(>[data-slot=dialog-close])]:max-sm:pt-12 in-[[data-slot=dialog-popup]:has(>[data-slot=dialog-close])]:sm:pe-14 max-sm:pb-4",
      className,
    ),
    "data-slot": "dialog-header",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

/** The row of actions at the bottom of the popup. The `bare` variant drops the border and fill. */
export function DialogFooter({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"div"> & {
  variant?: "default" | "bare";
}): React.ReactElement {
  const defaultProps = {
    className: cn(
      "flex min-w-0 shrink-0 flex-col-reverse gap-2 px-[min(1.5rem,5vw)] sm:flex-row sm:flex-wrap sm:justify-end sm:rounded-b-[calc(var(--radius-2xl)-1px)] [&>button]:min-w-0 [&>button]:max-w-full [&>button]:whitespace-normal",
      variant === "default" && "border-t bg-muted/72 py-4",
      variant === "bare" &&
        "in-[[data-slot=dialog-popup]:has([data-slot=dialog-panel])]:pt-3 pt-4 pb-6",
      className,
    ),
    "data-slot": "dialog-footer",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

/** The heading that names the dialog for assistive technology. */
export function DialogTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props): React.ReactElement {
  return (
    <DialogPrimitive.Title
      className={cn(
        "min-w-0 font-heading font-semibold text-xl leading-[1.4] text-balance",
        className,
      )}
      data-slot="dialog-title"
      {...props}
    />
  );
}

/** Supporting text that describes the dialog for assistive technology. */
export function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props): React.ReactElement {
  return (
    <DialogPrimitive.Description
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="dialog-description"
      {...props}
    />
  );
}

/** The main content of the dialog. It scrolls together with the header and footer. */
export function DialogPanel({
  className,
  scrollFade: _scrollFade,
  render,
  ...props
}: useRender.ComponentProps<"div"> & {
  /** @deprecated The popup scrolls as one flow; panel content is never masked. */
  scrollFade?: boolean;
}): React.ReactElement {
  const defaultProps = {
    className: cn(
      "min-w-0 shrink-0 p-[min(1.5rem,5vw)] in-[[data-slot=dialog-popup]:has([data-slot=dialog-header])]:pt-1 in-[[data-slot=dialog-popup]:has([data-slot=dialog-footer]:not(.border-t))]:pb-1",
      className,
    ),
    "data-slot": "dialog-panel",
  };

  // D46: one native popup scroll owner keeps the header, body and actions reachable.
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

export {
  /** The unstyled Base UI dialog parts. */
  DialogPrimitive,
  DialogBackdrop as DialogOverlay,
  DialogPopup as DialogContent,
};
