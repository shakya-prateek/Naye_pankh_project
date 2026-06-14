import { CheckCircle2, CircleAlert, X } from "lucide-react";

export default function Toast({ toast, onClose }) {
  if (!toast) return null;
  const success = toast.type === "success";

  return (
    <div className="fixed right-4 top-4 z-[100] w-[calc(100%-2rem)] max-w-sm animate-[fadeIn_.2s_ease-out]">
      <div
        className={`flex items-start gap-3 rounded-2xl border bg-white p-4 shadow-soft ${
          success ? "border-emerald-100" : "border-red-100"
        }`}
      >
        {success ? (
          <CheckCircle2 className="mt-0.5 text-emerald-600" size={20} />
        ) : (
          <CircleAlert className="mt-0.5 text-red-600" size={20} />
        )}
        <p className="flex-1 text-sm font-medium text-slate-700">
          {toast.message}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 transition hover:text-slate-700"
          aria-label="Close notification"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
