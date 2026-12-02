import { useCallback, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "../../lib/cn";
import { ToastContext } from "./toastContext";

const TONE_CLASSES = {
  success: "border-emerald-400/35 bg-[#192822]/95 text-emerald-200",
  error: "border-[#e06c5a]/45 bg-[#2a1b1d]/95 text-[#f7b1a5]",
  info: "border-[#f8d49a]/40 bg-[#23212c]/95 text-[#f8d49a]",
};

function ToastIcon({ tone }) {
  if (tone === "success") return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />;
  if (tone === "error") return <AlertCircle className="h-4 w-4 shrink-0 text-[#ea8a7b]" />;
  return <Info className="h-4 w-4 shrink-0 text-[#f8d49a]" />;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    ({ title, message, tone = "info", duration = 4000 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, message, tone }]);

      if (duration > 0) {
        setTimeout(() => {
          dismiss(id);
        }, duration);
      }
    },
    [dismiss]
  );

  const api = useMemo(
    () => ({
      success: (message, title = "Success") =>
        pushToast({ title, message, tone: "success" }),
      error: (message, title = "Error") =>
        pushToast({ title, message, tone: "error", duration: 5500 }),
      info: (message, title = "Notice") =>
        pushToast({ title, message, tone: "info" }),
    }),
    [pushToast]
  );

  return (
    <ToastContext.Provider value={api}>
      {children}

      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:bottom-6 sm:right-6 sm:px-0"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={cn(
              "pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.55)] backdrop-blur-md",
              TONE_CLASSES[toast.tone] ?? TONE_CLASSES.info
            )}
          >
            <ToastIcon tone={toast.tone} />
            <div className="min-w-0 flex-1">
              {toast.title && (
                <p className="text-xs font-bold uppercase tracking-wider opacity-90">
                  {toast.title}
                </p>
              )}
              <p className="mt-0.5 text-sm leading-snug">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 opacity-70 transition-opacity hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
