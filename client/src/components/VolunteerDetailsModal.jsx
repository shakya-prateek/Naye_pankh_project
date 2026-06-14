import {
  Building2,
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  Phone,
  UserRound,
  X,
} from "lucide-react";

const fields = [
  ["Email", "email", Mail],
  ["Phone", "phone", Phone],
  ["City", "city", MapPin],
  ["College / Organization", "college", Building2],
  ["Area of interest", "interest", UserRound],
  ["Availability", "availability", Clock3],
];

const statusStyle = {
  Pending: "bg-amber-50 text-amber-700",
  Selected: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-700",
};

export default function VolunteerDetailsModal({ volunteer, onClose }) {
  if (!volunteer) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <div className="sticky top-0 flex items-start justify-between border-b border-slate-100 bg-white/95 p-6 backdrop-blur sm:p-8">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-extrabold">{volunteer.name}</h2>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  statusStyle[volunteer.status]
                }`}
              >
                {volunteer.status}
              </span>
            </div>
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <CalendarDays size={14} />
              Applied{" "}
              {new Date(volunteer.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close details"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(([label, key, Icon]) => (
              <div key={key} className="rounded-2xl bg-slate-50 p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Icon size={14} /> {label}
                </p>
                <p className="mt-2 break-words text-sm font-semibold text-slate-700">
                  {volunteer[key]}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Why they want to volunteer
            </p>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
              {volunteer.message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
