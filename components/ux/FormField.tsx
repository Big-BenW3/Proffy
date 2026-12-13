import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

export function FormField({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  const hintId = `${id}-hint`;
  const errId = `${id}-error`;
  const described = [hint ? hintId : null, error ? errId : null].filter(Boolean).join(" ") || undefined;

  const child = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, {
        id,
        "aria-describedby": described,
        "aria-invalid": error ? true : undefined,
      })
    : children;

  return (
    <div className="ux-field">
      <label htmlFor={id} className="ux-field-label">
        {label}
      </label>
      {child}
      {hint ? (
        <p id={hintId} className="ux-field-hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p key={error} id={errId} role="alert" className="ux-field-error ux-shake">
          {error}
        </p>
      ) : null}
    </div>
  );
}
