
import { useId } from "react";

function Input({
  label,
  id,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
  autoComplete,
  className = "",
}) {
  const generatedId = useId();
  const inputId = id ?? `fs-input-${generatedId}`;
  const errorId = `${inputId}-error`;

  return (
    <div className={`w-full ${className}`.trim()}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-medium text-text-primary"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={[
          "w-full rounded-control border bg-background px-3.5 py-3",
          "text-sm text-text-primary placeholder:text-text-subtle",
          "transition-colors duration-150",
          "focus:border-brand focus:ring-1 focus:ring-brand",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error
            ? "border-error focus:border-error focus:ring-error"
            : "border-[#526473]",
        ].join(" ")}
      />

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
