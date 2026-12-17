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
          className="max-h-[70vh] w-auto mx-auto rounded-xl border border-gray-200 object-contain bg-[#FBF7EC]"
        />
      </div>
    </Modal>
  );
}
