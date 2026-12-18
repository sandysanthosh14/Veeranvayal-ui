import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, subtitle, maxWidth = 'max-w-2xl', children }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full ${maxWidth} bg-white rounded-t-2xl sm:rounded-xl shadow-2xl border-t-2 sm:border border-[#B8892B] sm:my-auto overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[88vh]`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#14532D] text-white px-4 sm:px-5 py-3.5 flex flex-row items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-white leading-snug break-words">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm sm:text-base text-[#DCEFE0] mt-0.5 break-words">{subtitle}</p>
            )}
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              data-tour="modal-close"
              className="min-h-[48px] px-3.5 sm:px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
              <span>மூடு / Close</span>
            </button>
          )}
        </div>
        <div className="p-4 sm:p-5 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
