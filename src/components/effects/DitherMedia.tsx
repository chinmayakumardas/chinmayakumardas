import styles from "./effects.module.css";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function DitherMedia({ children, className, ...props }: ComponentProps<"div">) {
  return <div className={cn(styles.media, className)} {...props}>{children}</div>;
}
