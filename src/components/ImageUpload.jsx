import { useRef, useState } from 'react';
import { Camera, RefreshCw, Trash2 } from 'lucide-react';
import { compressImageFile } from '../utils/image';
import { resolveMedia } from '../utils/media';

export default function ImageUpload({ value, onChange, label = 'படம் சேர் / Add Photo' }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const previewUrl = resolveMedia(value);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setError('');
    setBusy(true);
    try {
      const dataUrl = await compressImageFile(file);
      onChange(dataUrl);
    } catch (err) {
      setError(err.message || 'படம் சேர்க்க முடியவில்லை / Could not add photo.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />

      {!previewUrl ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="w-full min-h-[60px] px-5 py-3 rounded-xl border-2 border-dashed border-[#14532D] bg-[#DCEFE0]/50 hover:bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-3 cursor-pointer"
        >
          <Camera className="w-6 h-6 shrink-0" />
          <span>{busy ? 'படம் தயாராகிறது... / Preparing photo...' : label}</span>
        </button>
      ) : (
        <div className="p-3 rounded-xl border-2 border-[#DCEFE0] bg-[#FBF7EC] space-y-3">
          <img
            src={previewUrl}
            alt="முன்னோட்டம் / Preview"
            className="w-full max-h-64 object-contain rounded-lg bg-white border border-gray-200"
          />
          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
              className="flex-1 min-h-[52px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-5 h-5" />
              <span>மாற்று / Change</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setError('');
                onChange('');
              }}
              className="flex-1 min-h-[52px] px-4 py-2 rounded-xl border-2 border-[#B91C1C] bg-white text-[#B91C1C] hover:bg-red-50 font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Trash2 className="w-5 h-5" />
              <span>நீக்கு / Remove</span>
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="text-base font-semibold text-[#B91C1C] bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
    </div>
  );
}
