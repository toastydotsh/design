"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import type React from "react";
import { cn } from "../lib/utils";

/** Connects a form control to its label, description and error. */
export function Field({ className, ...props }: FieldPrimitive.Root.Props): React.ReactElement {
  return (
    <FieldPrimitive.Root
      className={cn("flex flex-col items-start gap-2", className)}
      data-slot="field"
      {...props}
    />
  );
}

/** The label of the field's control. */
export function FieldLabel({
  className,
  ...props
}: FieldPrimitive.Label.Props): React.ReactElement {
  return (
    <FieldPrimitive.Label
      className={cn(
        "inline-flex items-center gap-2 font-medium text-base/4.5 text-foreground data-disabled:opacity-64 sm:text-sm/4",
        className,
      )}
      data-slot="field-label"
      {...props}
    />
  );
}

/** Wraps one checkbox or radio in a group with its own label and description. */
export function FieldItem({ className, ...props }: FieldPrimitive.Item.Props): React.ReactElement {
  return (
    <FieldPrimitive.Item className={cn("flex", className)} data-slot="field-item" {...props} />
  );
}

/** Help text for the field's control. */
export function FieldDescription({
  className,
  ...props
}: FieldPrimitive.Description.Props): React.ReactElement {
  return (
    <FieldPrimitive.Description
      className={cn("text-muted-foreground text-xs", className)}
      data-slot="field-description"
      {...props}
    />
  );
}

/** The validation message, shown while the control is invalid. */
export function FieldError({
  className,
  ...props
}: FieldPrimitive.Error.Props): React.ReactElement {
  return (
    <FieldPrimitive.Error
      className={cn("text-destructive-text text-xs", className)}
      data-slot="field-error"
      {...props}
    />
  );
}

/** An unstyled control connected to the field. `Input` and `Textarea` connect themselves. */
export const FieldControl: typeof FieldPrimitive.Control = FieldPrimitive.Control;
/** Passes the field's validity state to a render function. */
export const FieldValidity: typeof FieldPrimitive.Validity = FieldPrimitive.Validity;

export {
  /** The unstyled Base UI field parts. */
  FieldPrimitive,
};
