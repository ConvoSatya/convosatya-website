import type { ReactNode } from "react";

type Variant = "info" | "warning" | "success";

const variantClass: Record<Variant, string> = {
  info: "",
  warning: " blog-card--warning",
  success: " blog-card--success",
};

function WarnIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m20 6-11 11-5-5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Generic labelled card. Use InfoCard / WarningCard / SuccessCard wrappers. */
export function Callout({
  label,
  variant = "info",
  children,
}: {
  label: string;
  variant?: Variant;
  children: ReactNode;
}) {
  const icon =
    variant === "warning" ? <WarnIcon /> : variant === "success" ? <CheckIcon /> : null;

  return (
    <div className={`blog-card${variantClass[variant]}`}>
      <p className="blog-card__label blog-card__icon">
        {icon}
        {label}
      </p>
      {children}
    </div>
  );
}

export function InfoCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Callout label={label} variant="info">
      {children}
    </Callout>
  );
}

export function WarningCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Callout label={label} variant="warning">
      {children}
    </Callout>
  );
}

export function SuccessCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Callout label={label} variant="success">
      {children}
    </Callout>
  );
}
