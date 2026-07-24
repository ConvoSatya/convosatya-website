import type { ReactNode } from "react";

/** Small pill badge used on cards and article headers. */
export function Badge({
  children,
  accent = false,
  dot = false,
}: {
  children: ReactNode;
  accent?: boolean;
  dot?: boolean;
}) {
  return (
    <span className={`blog-badge${accent ? " blog-badge--accent" : ""}`}>
      {dot && <span className="dot" aria-hidden="true" />}
      {children}
    </span>
  );
}

export function BadgeRow({ children }: { children: ReactNode }) {
  return <div className="blog-badges">{children}</div>;
}
