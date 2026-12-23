import Link from "next/link";
import type { ComponentProps } from "react";

export function ExternalLink(props: Omit<ComponentProps<typeof Link>, "target" | "rel">) {
  return <Link {...props} target="_blank" rel="noopener noreferrer" />;
}
