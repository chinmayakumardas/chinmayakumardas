import { DitherBackground, type DitherOptions } from "./Background";

export function OrderedDither(props: DitherOptions) {
  return <DitherBackground {...props} effect="ordered" />;
}
