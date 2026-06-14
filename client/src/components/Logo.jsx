import { Feather } from "lucide-react";

export default function Logo({ light = false, compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`grid h-9 w-9 place-items-center rounded-full border ${
          light
            ? "border-white/30 text-white"
            : "border-brand-700/25 text-brand-700"
        }`}
      >
        <Feather size={17} strokeWidth={1.8} />
      </span>
      {!compact && (
        <div className="leading-tight">
          <p
            className={`font-editorial text-xl ${
              light ? "text-white" : "text-ink"
            }`}
          >
            NayePankh
          </p>
          <p
            className={`text-[9px] font-semibold uppercase tracking-[0.24em] ${
              light ? "text-white/60" : "text-[#788078]"
            }`}
          >
            Foundation
          </p>
        </div>
      )}
    </div>
  );
}
