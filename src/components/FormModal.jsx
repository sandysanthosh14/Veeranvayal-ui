import { useState } from 'react';
import { Save, X } from 'lucide-react';
import Modal from './Modal';
import ConfirmDialog from './ConfirmDialog';

export default function FormModal({
  open,
  title,
  subtitle,
  isDirty = false,
  saveLabel = 'சேமி / Save',
  cancelLabel = 'வேண்டாம் / Cancel',
  saveError = '',
  onSubmit,
  onClose,
  children,
}) {
  const [confirmDiscard, setConfirmDiscard] = useState(false);

  const handleRequestClose = () => {
    if (isDirty) {
      setConfirmDiscard(true);
    } else {
      onClose();
    }
  };

  return (
    <>
      <Modal open={open} onClose={handleRequestClose} title={title} subtitle={subtitle}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
          className="space-y-5"
          noValidate
        >
          {saveError && (
            <div className="p-4 rounded-xl bg-red-50 border-2 border-[#B91C1C] text-[#B91C1C] font-bold text-lg">
              {saveError}
            </div>
          )}

          {children}

          <div className="pt-3 border-t border-gray-200 flex flex-row sm:justify-end gap-3">
            <button
              type="button"
              onClick={handleRequestClose}
              className="flex-1 sm:flex-none min-h-[52px] px-3 sm:px-6 py-3 rounded-xl border-2 border-gray-300 bg-white text-[#1F2937] font-bold flex items-center justify-center gap-2 hover:bg-gray-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
              <span>{cancelLabel}</span>
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-none min-h-[52px] px-3 sm:px-7 py-3 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save className="w-5 h-5" />
              <span>{saveLabel}</span>
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={confirmDiscard}
        title="மூடவா? / Close Form?"
        message="நீங்கள் எழுதிய விவரங்கள் சேமிக்கப்படவில்லை. மூடவா? / Your unsaved changes will be lost. Close anyway?"
        confirmLabel="ஆம், மூடு / Yes, Close"
        cancelLabel="தொடர் / Keep Editing"
        danger={false}
        onConfirm={() => {
          setConfirmDiscard(false);
          onClose();
        }}
        onCancel={() => setConfirmDiscard(false)}
      />
    </>
  );
}
