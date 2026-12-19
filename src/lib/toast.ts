export type ToastType = "success" | "error" | "info" | "warning";

export function showToast(message: string, type: ToastType = "success") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("bloodbridge-toast", { detail: { message, type, id: Date.now() + Math.random() } }));
}
