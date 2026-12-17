"use client";

import { useEffect, useId, useRef } from "react";
import { FiX } from "react-icons/fi";

// A trigger button plus a native <dialog>. The browser handles focus trapping,
// Escape to close and returning focus to the trigger.
export default function DetailsDialog({ label, title, subtitle, triggerClassName = "", children }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    // Close when the backdrop (the dialog element itself) is clicked.
    const onClick = (e) => {
      if (e.target === dialog) dialog.close();
    };
    // Lock page scroll while open.
    const onClose = () => document.documentElement.classList.remove("dialog-open");
    dialog.addEventListener("click", onClick);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("click", onClick);
      dialog.removeEventListener("close", onClose);
    };
  }, []);

  const open = () => {
    ref.current?.showModal();
    document.documentElement.classList.add("dialog-open");
  };

  return (
    <>
      <button type="button" onClick={open} className={triggerClassName} aria-haspopup="dialog">
        {label}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        className="details-dialog m-auto w-[min(42rem,calc(100vw-2rem))] max-h-[85vh] overflow-hidden rounded-2xl border border-line-strong bg-surface p-0 text-fg shadow-[0_40px_120px_-20px_rgb(0_0_0/0.8)]"
      >
        <div className="flex max-h-[85vh] flex-col">
          <div className="flex items-start justify-between gap-6 border-b border-line px-6 py-5 md:px-8">
            <div>
              <h3 id={titleId} className="text-xl font-semibold tracking-tight">
                {title}
              </h3>
              {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="-mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
              aria-label="Close"
            >
              <FiX size={18} />
            </button>
          </div>
          <div className="overflow-y-auto px-6 py-6 md:px-8">{children}</div>
        </div>
      </dialog>
    </>
  );
}
