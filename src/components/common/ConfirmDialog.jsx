import { useEffect, useId, useRef } from "react";

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Batal",
  destructive = false,
  onConfirm,
  onCancel
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function handleClose() {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const result = dialog.returnValue;
    dialog.returnValue = "";
    if (result === "confirm") {
      onConfirm();
    } else {
      onCancel();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClose={handleClose}
      className="w-[min(92vw,24rem)] rounded-2xl border border-[var(--color-border-soft)] bg-white p-6 text-[var(--color-ink)] shadow-xl"
    >
      <h1 id={titleId} className="font-display text-lg font-bold text-[var(--color-ink)]">
        {title}
      </h1>
      <p id={descId} className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
        {description}
      </p>
      <form method="dialog" className="mt-5 flex flex-wrap justify-end gap-2.5">
        <button
          type="submit"
          value="cancel"
          autoFocus
          className="eco-interactive min-h-11 rounded-xl border border-[var(--color-border-control)] bg-[var(--color-stone)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[#E1DDD0] active:scale-[0.99]"
        >
          {cancelLabel}
        </button>
        <button
          type="submit"
          value="confirm"
          className={
            destructive
              ? "eco-interactive min-h-11 rounded-xl bg-[#A92B22] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8A221A] active:scale-[0.99]"
              : "eco-interactive min-h-11 rounded-xl bg-[var(--color-forest)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-forest-hover)] active:scale-[0.99]"
          }
        >
          {confirmLabel}
        </button>
      </form>
    </dialog>
  );
}
