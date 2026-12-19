"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import type { ConfirmOptions } from "@/lib/confirm";

type PendingConfirm = ConfirmOptions & { resolve: (value: boolean) => void };

export default function ConfirmProvider() {
  const [pending, setPending] = useState<PendingConfirm | null>(null);

  const close = useCallback((confirmed: boolean) => {
    pending?.resolve(confirmed);
    setPending(null);
  }, [pending]);

  useEffect(() => {
    const handleConfirm = (event: Event) => {
      const detail = (event as CustomEvent<PendingConfirm>).detail;
      setPending(detail);
    };
    window.addEventListener("bloodbridge-confirm", handleConfirm);
    return () => window.removeEventListener("bloodbridge-confirm", handleConfirm);
  }, []);

  useEffect(() => {
    if (!pending) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pending, close]);

  if (!pending) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" onMouseDown={(event) => {
      if (event.target === event.currentTarget) close(false);
    }}>
      <section role="alertdialog" aria-modal="true" aria-labelledby="confirm-dialog-title" aria-describedby="confirm-dialog-description" className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--foreground)] shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${pending.danger ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-700"}`}>
              <AlertTriangle size={22} />
            </span>
            <div>
              <h2 id="confirm-dialog-title" className="text-lg font-extrabold">{pending.title || "Are you sure?"}</h2>
              <p id="confirm-dialog-description" className="mt-2 text-sm leading-6 text-[var(--muted)]">{pending.message}</p>
            </div>
          </div>
          <button type="button" onClick={() => close(false)} aria-label="Close confirmation" className="rounded-lg p-1 text-[var(--muted)] transition hover:bg-[var(--surface-secondary)]"><X size={19}/></button>
        </div>
        <div className="mt-7 flex justify-end gap-3">
          <button type="button" onClick={() => close(false)} className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-bold transition hover:bg-[var(--surface-secondary)]">{pending.cancelText || "Cancel"}</button>
          <button type="button" autoFocus onClick={() => close(true)} className={`rounded-xl px-4 py-2.5 text-sm font-bold text-white transition ${pending.danger ? "bg-red-600 hover:bg-red-700" : "bg-[var(--primary)] hover:opacity-90"}`}>{pending.confirmText || "Confirm"}</button>
        </div>
      </section>
    </div>
  );
}
