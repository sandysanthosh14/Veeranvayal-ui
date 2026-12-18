import { useState, useEffect } from 'react';
import { t } from '../i18n';
import FormModal from './FormModal';
import FormField, { inputClass, textareaClass } from './FormField';
import ImageUpload from './ImageUpload';
import { NOTICE_TYPES } from '../data/options';
import { getTodayISO } from '../utils/format';

export default function NoticeFormModal({
  open,
  mode = 'add',
  initialNotice = null,
  onSave,
  onClose,
}) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState(NOTICE_TYPES[0].value);
  const [date, setDate] = useState(getTodayISO());
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (initialNotice) {
      setTitle(t(initialNotice.title || ''));
      setType(initialNotice.type || NOTICE_TYPES[0].value);
      setDate(initialNotice.date || getTodayISO());
      setDescription(t(initialNotice.description || ''));
      setImage(initialNotice.image || '');
    } else {
      setTitle('');
      setType(NOTICE_TYPES[0].value);
      setDate(getTodayISO());
      setDescription('');
      setImage('');
    }
    setErrors({});
    setSaveError('');
  }, [open, initialNotice]);

  const isDirty = initialNotice
    ? title !== (t(initialNotice.title || '')) ||
      type !== (initialNotice.type || '') ||
      date !== (initialNotice.date || '') ||
      description !== (t(initialNotice.description || '')) ||
      image !== (initialNotice.image || '')
    : Boolean(title || description || image);

  const validate = () => {
    const next = {};
    if (!title.trim()) next.title = 'தலைப்பை எழுதவும் / Please enter a title';
    if (!date) next.date = 'தேதியைத் தேர்வு செய்யவும் / Please select a date';
    if (!description.trim()) next.description = 'விவரத்தை எழுதவும் / Please enter description';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    setSaveError('');
    if (!validate()) return;
    const res = onSave({
      title: title.trim(),
      type,
      date,
      description: description.trim(),
      image,
    });
    if (res && !res.ok) {
      setSaveError(res.error || 'சேமிக்க முடியவில்லை / Could not save.');
    }
  };

  return (
    <FormModal
      open={open}
      title={mode === 'edit' ? 'அறிவிப்பு திருத்து / Edit Notice' : 'புதிய அறிவிப்பு / Add Notice'}
      isDirty={isDirty}
      saveError={saveError}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <FormField label="தலைப்பு / Title" required error={errors.title} htmlFor="notice-title">
        <input
          id="notice-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="அறிவிப்பு தலைப்பு / Notice title"
          className={inputClass}
        />
      </FormField>

      <FormField label="வகை / Type" required htmlFor="notice-type">
        <select
          id="notice-type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className={inputClass}
        >
          {NOTICE_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.ta} / {t.en}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="தேதி / Date" required error={errors.date} htmlFor="notice-date">
        <input
          id="notice-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={inputClass}
        />
      </FormField>

      <FormField label="விவரம் / Description" required error={errors.description} htmlFor="notice-desc">
        <textarea
          id="notice-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="அறிவிப்பு விவரம் / Notice details..."
          className={textareaClass}
        />
      </FormField>

      <FormField label="படம் / Image (விருப்பம் / Optional)">
        <ImageUpload value={image} onChange={setImage} label="படம் சேர் / Add Photo" />
      </FormField>
    </FormModal>
  );
}
