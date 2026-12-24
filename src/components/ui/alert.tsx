import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Alert({ className, variant = "default", ...props }: ComponentProps<"div"> & {
  variant?: "default" | "destructive";
}) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn("rounded-md border border-border bg-card px-4 py-3 text-editorial-small text-card-foreground",
        variant === "destructive" && "border-destructive/35 text-destructive", className)}
      {...props}
    />
  );
}
