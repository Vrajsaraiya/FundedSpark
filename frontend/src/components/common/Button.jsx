
const variants = {
  primary:
    "bg-brand text-background hover:bg-brand-hover focus-visible:outline-brand",
  secondary:
    "bg-surface-raised text-text-primary hover:bg-border focus-visible:outline-text-muted",
  outline:
    "border border-border bg-transparent text-text-primary hover:border-brand hover:text-brand focus-visible:outline-brand",
  danger:
    "bg-error text-background hover:brightness-110 focus-visible:outline-error",
};

const sizes = {
  small: "px-3 py-2 text-xs",
  medium: "px-4 py-2.5 text-sm",
  large: "px-5 py-3 text-base",
};

function Button({
  children,
  variant = "primary",
  size = "medium",
  type = "button",
  disabled = false,
  className = "",
  onClick,
}) {
  const buttonClasses = [
    "inline-flex items-center justify-center gap-2",
    "rounded-control font-semibold",
    "transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.medium,
    className,
  ].join(" ");

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
