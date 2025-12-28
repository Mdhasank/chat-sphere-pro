import { useEffect, useState } from "react";

let externalAddToast;

export const useToast = () => {
  const [_, setFlag] = useState(0);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    externalAddToast = (toast) => {
      setToasts((prev) => [...prev, { id: Date.now(), ...toast }]);
      setFlag((f) => f + 1);
    };
  }, []);

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return { toasts, removeToast };
};

export const toast = {
  success: (msg) => externalAddToast?.({ type: "success", message: msg }),
  error: (msg) => externalAddToast?.({ type: "error", message: msg })
};

export const ToastContainer = ({ toasts, removeToast }) => (
  <div className="fixed z-50 top-4 right-4 space-y-2">
    {toasts.map((t) => (
      <div
        key={t.id}
        className={`px-4 py-2 rounded-lg shadow text-sm ${
          t.type === "success" ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <span>{t.message}</span>
          <button onClick={() => removeToast(t.id)} className="text-xs opacity-80">
            ✕
          </button>
        </div>
      </div>
    ))}
  </div>
);
