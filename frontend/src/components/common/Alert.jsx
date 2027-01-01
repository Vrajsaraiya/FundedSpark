
const variants = {
  success: {
    container: "border-success/30 bg-success/10 text-success",
    icon: "✓",
    role: "status",
  },
  error: {
    container: "border-error/30 bg-error/10 text-error",
    icon: "!",
    role: "alert",
  },
  warning: {
    container: "border-warning/30 bg-warning/10 text-warning",
    icon: "⚠",
    role: "status",
  },
  info: {
    container: "border-brand/30 bg-brand/10 text-brand",
    icon: "i",
    role: "status",
  },
};

function Alert({
  variant = "info",
  title,
  children,
  onClose,
  className = "",
}) {
  const styles = variants[variant] ?? variants.info;

  return (
    <div
      role={styles.role}
      className={[
        "flex items-start gap-3 rounded-control border p-4",
        styles.container,
        className,
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold"
      >
        {styles.icon}
      </span>

      <div className="min-w-0 flex-1">
        {title && (
          <p className="text-sm font-semibold">{title}</p>
        )}

        <div className="text-sm leading-relaxed">
          {children}
        </div>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss alert"
          className="shrink-0 rounded p-1 text-current opacity-70 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default Alert;
