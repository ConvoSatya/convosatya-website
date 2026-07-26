import type { ReactNode } from "react";

/** A single numbered step in a guide. */
export function StepSection({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="blog-step" aria-label={`Step ${number}: ${title}`}>
      <div className="blog-step__num" aria-hidden="true">
        {number}
      </div>
      <div className="blog-step__body">
        <h2 className="blog-step__title">{title}</h2>
        {children}
      </div>
    </section>
  );
}
