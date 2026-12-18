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
            <div className="p-4 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold text-base">
              {saveError}
            </div>
          )}

          {children}

          <div className="sticky bottom-0 -mx-4 px-4 sm:mx-0 sm:px-0 py-3 bg-white border-t border-gray-200 flex flex-row sm:justify-end gap-3">
            <button
              type="button"
              onClick={handleRequestClose}
              className="flex-1 sm:flex-none min-h-[50px] px-4 py-2.5 rounded-xl border-2 border-gray-300 bg-white text-[#1F2937] font-bold flex items-center justify-center gap-2 hover:bg-gray-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
              <span>{cancelLabel}</span>
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-none min-h-[50px] px-5 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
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
