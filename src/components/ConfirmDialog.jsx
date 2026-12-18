import { AlertTriangle, Check, X } from 'lucide-react';
import Modal from './Modal';

export default function ConfirmDialog({
  open,
  title = 'உறுதி செய்யவும் / Please Confirm',
  message,
  confirmLabel = 'நீக்கு / Yes, Delete',
  cancelLabel = 'வேண்டாம் / No',
  danger = true,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal open={open} onClose={onCancel} title={title} maxWidth="max-w-lg">
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              danger ? 'bg-red-100 text-[#B91C1C]' : 'bg-amber-100 text-[#B8892B]'
            }`}
          >
            <AlertTriangle className="w-6 h-6" />
          </div>
          <p className="text-base font-medium text-[#1F2937] leading-relaxed">{message}</p>
        </div>

        <div className="flex flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 sm:flex-none min-h-[44px] px-3 sm:px-4 py-2 rounded-xl border border-gray-300 bg-white text-[#1F2937] font-bold flex items-center justify-center gap-2 hover:bg-gray-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
            <span>{cancelLabel}</span>
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`flex-1 sm:flex-none min-h-[44px] px-3 sm:px-4 py-2 rounded-xl text-white font-bold flex items-center justify-center gap-2 cursor-pointer ${
              danger
                ? 'bg-[#B91C1C] hover:bg-red-800'
                : 'bg-[#14532D] hover:bg-[#15803D]'
            }`}
          >
            <Check className="w-5 h-5" />
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
