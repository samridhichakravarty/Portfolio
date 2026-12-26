import { ViewTransition } from "react";

// Wrap each page (not the layout) so every navigation opens through the glasses.
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="glasses-in" exit="glasses-out" default="none">
      <div className="paper min-h-svh">{children}</div>
    </ViewTransition>
  );
}
