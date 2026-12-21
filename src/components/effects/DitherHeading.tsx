import styles from "./effects.module.css";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function DitherHeading({ as: Tag = "h2", className, ...props }: ComponentProps<"h2"> & {
  as?: "h1" | "h2" | "h3";
}) {
  return <Tag className={cn(styles.heading, className)} {...props} />;
}
