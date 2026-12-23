import type { ReactNode } from "react";

/** Pages render straight away: no loader, wipe or fade between a visitor and the content. */
export default function Template({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
