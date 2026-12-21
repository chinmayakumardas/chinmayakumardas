import { DitherBackground, type DitherOptions } from "./Background";

export function PixelRevealDither(props: DitherOptions) {
  return <DitherBackground {...props} effect="pixel-reveal" />;
}
