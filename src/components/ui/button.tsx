import styles from "./button.module.css";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ButtonDither } from "./ButtonDither";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-transparent action-type outline-none motion-safe:transition-[color,background-color,border-color,transform] motion-safe:duration-(--motion-fast) motion-safe:active:translate-y-px focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-foreground text-background hover:bg-foreground/90",
        outline: "border-border bg-background hover:bg-accent hover:text-accent-foreground",
        iconLink: "border-transparent bg-transparent hover:bg-night/40 focus-visible:ring-night-action",
        night: "bg-night-action text-night-action-ink hover:bg-night-action-hover focus-visible:ring-night-action",
      },
      size: { default: "h-control px-4", sm: "h-control px-3", icon: "size-control p-0" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({ className, variant, size, asChild = false, effect = "dither", type, children, ...props }: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean; effect?: "dither" }) {
  const Component = asChild ? Slot : "button";
  const renderLabel = effect
    ? (label: ReactNode) => (
        <span className={styles.labels}>
          <span className={styles.label}>{label}</span>
          <span className={styles.lightLabel} aria-hidden="true" inert>{label}</span>
        </span>
      )
    : (label: ReactNode) => label;

  return (
    <Component
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), effect && styles.sweep, className)}
      type={asChild ? type : (type ?? "button")}
      {...props}
    >
      {effect && <ButtonDither />}
      {asChild ? <Slottable child={children}>{renderLabel}</Slottable> : renderLabel(children)}
    </Component>
  );
}
