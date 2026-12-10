import { cva } from "class-variance-authority";

export type SegmentedControlSize = "default" | "lg" | "sm";

export const segmentedControlItemSizeClassNames: Record<SegmentedControlSize, string> = {
  default: "h-8.5 px-[calc(--spacing(2.5)-1px)] sm:h-7.5",
  lg: "h-9.5 px-[calc(--spacing(3)-1px)] sm:h-8.5",
  sm: "h-7.5 px-[calc(--spacing(2)-1px)] sm:h-6.5",
};

export const segmentedControlRootClassName =
  "segmented-control relative z-0 flex w-fit items-center justify-center gap-0.5 rounded-lg bg-[var(--segmented-surface)] p-0.5";

export const segmentedControlItemLayoutClassName =
  "gap-1.5 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0";

export const segmentedControlItemVariants = cva(
  [
    "segmented-control-item relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-md border border-transparent font-medium text-base text-[var(--segmented-text)] outline-2 outline-transparent transition-[outline-color] hover:bg-[var(--control-hover)] hover:text-[var(--control-hover-text)] focus-visible:outline-ring disabled:pointer-events-none data-disabled:pointer-events-none sm:text-sm",
    segmentedControlItemLayoutClassName,
  ],
  {
    defaultVariants: {
      size: "default",
    },
    variants: {
      size: segmentedControlItemSizeClassNames,
      state: {
        checked: "data-checked:bg-[var(--selected-fill)] data-checked:text-[var(--selected-text)]",
        current:
          "aria-[current=page]:bg-[var(--selected-fill)] aria-[current=page]:text-[var(--selected-text)]",
        pressed: "data-pressed:bg-[var(--selected-fill)] data-pressed:text-[var(--selected-text)]",
      },
    },
  },
);
