import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Notification({ notice, onDismiss }) {
  if (!notice) return null;
  const isError = notice.type === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-5 right-5 left-5 sm:left-auto sm:max-w-md z-50"
    >
      <div
        className={`rounded-2xl shadow-xl border-2 px-5 py-4 flex items-center justify-between gap-3 ${
          isError
            ? 'bg-red-50 border-[#B91C1C] text-[#B91C1C]'
            : 'bg-[#DCEFE0] border-[#14532D] text-[#14532D]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          {isError ? (
            <AlertCircle className="w-6 h-6 shrink-0" />
          ) : (
            <CheckCircle2 className="w-6 h-6 shrink-0" />
          )}
          <span className="text-lg font-bold leading-snug">{notice.message}</span>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="min-h-[44px] px-3 py-1.5 rounded-xl bg-white/80 text-[#1F2937] font-bold flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
          <span>மூடு</span>
        </button>
      </div>
    </div>
  );
}
