"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from "lucide-react";

type ToastItem = { id: number; message: string; type: "success" | "error" | "info" | "warning" };
const styles = {
  success: { icon: CheckCircle2, border: "border-emerald-500/30", iconColor: "text-emerald-500", bar: "bg-emerald-500" },
  error: { icon: XCircle, border: "border-red-500/30", iconColor: "text-red-500", bar: "bg-red-500" },
  info: { icon: Info, border: "border-blue-500/30", iconColor: "text-blue-500", bar: "bg-blue-500" },
  warning: { icon: AlertTriangle, border: "border-amber-500/30", iconColor: "text-amber-500", bar: "bg-amber-500" },
};

export default function ToastProvider() {
  const [items, setItems] = useState<ToastItem[]>([]);
  useEffect(() => {
    const listener = (event: Event) => {
      const detail = (event as CustomEvent<ToastItem>).detail;
      if (!detail?.message) return;
      setItems(current => [...current, detail].slice(-4));
      window.setTimeout(() => setItems(current => current.filter(item => item.id !== detail.id)), 3800);
    };
    window.addEventListener("bloodbridge-toast", listener);
    return () => window.removeEventListener("bloodbridge-toast", listener);
  }, []);

  return <div aria-live="polite" aria-atomic="false" className="pointer-events-none fixed right-4 top-24 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
    {items.map(item => {
      const style = styles[item.type];
      const Icon = style.icon;
      return <div key={item.id} role={item.type === "error" ? "alert" : "status"} className={`pointer-events-auto relative overflow-hidden rounded-2xl border ${style.border} bg-[var(--surface)] p-4 shadow-xl backdrop-blur-xl animate-in`}>
        <div className="flex items-start gap-3"><Icon size={21} className={`mt-0.5 shrink-0 ${style.iconColor}`}/><p className="flex-1 text-sm font-semibold leading-6 text-[var(--foreground)]">{item.message}</p><button onClick={() => setItems(current => current.filter(value => value.id !== item.id))} aria-label="Dismiss notification" className="rounded-lg p-1 text-[var(--muted)] hover:bg-[var(--surface-secondary)]"><X size={16}/></button></div>
        <div className={`absolute bottom-0 left-0 h-0.5 w-full origin-left ${style.bar}`} style={{ animation: "toast-progress 3.8s linear forwards" }}/>
      </div>;
    })}
    <style jsx>{`@keyframes toast-progress { from { transform: scaleX(1); } to { transform: scaleX(0); } }`}</style>
  </div>;
}
