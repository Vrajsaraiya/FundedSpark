
import { useEffect, useId, useRef } from "react";

const sizes = {
  small: "max-w-sm",
  medium: "max-w-lg",
  large: "max-w-2xl",
};

function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "medium",
  showCloseButton = true,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleClose() {
    onClose?.();
  }

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      onClose?.();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={handleBackdropClick}
      aria-labelledby={title ? titleId : undefined}
      aria-label={!title ? "Dialog" : undefined}
      className={[
        "m-auto w-[calc(100%-2rem)] border border-border",
        "rounded-card bg-surface p-0 text-text-primary shadow-2xl",
        "backdrop:bg-black/70 backdrop:backdrop-blur-sm",
        "focus:outline-none",
        sizes[size] ?? sizes.medium,
      ].join(" ")}
    >
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        {title && (
          <h2 id={titleId} className="text-lg font-semibold">
            {title}
          </h2>
        )}

        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="ml-auto rounded-control p-2 text-text-muted transition-colors hover:bg-surface-raised hover:text-text-primary focus-visible:outline-2 focus-visible:outline-brand"
          >
            <span aria-hidden="true">✕</span>
          </button>
        )}
      </div>

      <div className="p-6">
        {children}
      </div>
    </dialog>
  );
}

export default Modal;
