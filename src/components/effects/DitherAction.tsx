import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

export function DitherAction(props: Omit<ComponentProps<typeof Button>, "effect">) {
  return <Button {...props} effect="dither" />;
}
