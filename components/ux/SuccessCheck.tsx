export function SuccessCheck({
  size = "md",
  label,
}: {
  size?: "sm" | "md" | "lg";
  label?: string;
}) {
  const dims = size === "sm" ? 20 : size === "lg" ? 48 : 32;
  return (
    <span
      className={`ux-check ux-check-${size}`}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <span className="ux-check-ring" aria-hidden="true" />
      <svg width={dims} height={dims} viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="13.5" className="ux-check-circle" />
        <path d="M10 16.5 14.5 21 22 11.5" className="ux-check-path" />
      </svg>
    </span>
  );
}
