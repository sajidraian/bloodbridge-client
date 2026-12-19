"use client";

export type ConfirmOptions = {
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
};

type ConfirmDetail = ConfirmOptions & { resolve: (value: boolean) => void };

export function confirmAction(options: ConfirmOptions): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  return new Promise((resolve) => {
    window.dispatchEvent(new CustomEvent<ConfirmDetail>("bloodbridge-confirm", {
      detail: { ...options, resolve },
    }));
  });
}
