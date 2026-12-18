import { X } from 'lucide-react';
import Modal from './Modal';
import { resolveMedia } from '../utils/media';

export default function ImageViewer({ open, src, title = 'படம் / Photo', subtitle = '', onClose }) {
  const url = resolveMedia(src);
  if (!open || !url) return null;

  return (
    <Modal open={open} onClose={onClose} title={title} subtitle={subtitle} maxWidth="max-w-4xl">
      <div className="space-y-4 text-center">
        <img
          src={url}
          alt={title}
          className="max-h-[65vh] w-auto mx-auto rounded-xl border border-gray-200 object-contain bg-[#FBF7EC]"
        />
        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto min-h-[50px] px-8 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <X className="w-5 h-5" />
          <span>மூடு / Close</span>
        </button>
      </div>
    </Modal>
  );
}
