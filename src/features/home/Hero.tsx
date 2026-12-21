import type { ReactNode } from "react";

export function Hero({ children }: { children?: ReactNode }) {
  return (
    <div className="mx-auto grid min-h-svh w-full max-w-6xl place-content-center gap-5 px-6 py-16 text-center sm:px-10 lg:px-16">
      {children}
    </div>
  );
}
