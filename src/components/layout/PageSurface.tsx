import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function PageSurface({ className, ...props }: ComponentProps<"main">) {
  return <main className={cn("min-h-svh bg-card text-card-foreground", className)} {...props} />;
}
