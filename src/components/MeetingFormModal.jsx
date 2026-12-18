import { useState, useEffect } from 'react';
import { t } from '../i18n';
import FormModal from './FormModal';
import FormField, { inputClass, textareaClass } from './FormField';
import ImageUpload from './ImageUpload';
import { getTodayISO } from '../utils/format';

export default function MeetingFormModal({
  open,
  mode = 'add',
  initialMeeting = null,
  onSave,
  onClose,
}) {
  const [name, setName] = useState('');
  const [date, setDate] = useState(getTodayISO());
  const [place, setPlace] = useState('');
  const [description, setDescription] = useState('');
  const [decisions, setDecisions] = useState('');
  const [photo, setPhoto] = useState('');
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (initialMeeting) {
      setName(t(initialMeeting.name || ''));
      setDate(initialMeeting.date || getTodayISO());
      setPlace(t(initialMeeting.place || ''));
      setDescription(t(initialMeeting.description || ''));
      const decText = Array.isArray(initialMeeting.decisions)
        ? initialMeeting.decisions.map(t).join('\n')
        : initialMeeting.decisions || '';
      setDecisions(decText);
      setPhoto(initialMeeting.photo || '');
    } else {
      setName('');
      setDate(getTodayISO());
      setPlace('சமுதாய கூடம் / Community Hall');
      setDescription('');
      setDecisions('');
      setPhoto('');
    }
    setErrors({});
    setSaveError('');
  }, [open, initialMeeting]);

  const isDirty = initialMeeting
    ? name !== (t(initialMeeting.name || '')) ||
      date !== (initialMeeting.date || '') ||
      place !== (t(initialMeeting.place || '')) ||
      description !== (t(initialMeeting.description || '')) ||
      photo !== (initialMeeting.photo || '')
    : Boolean(name || description || decisions || photo);

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = 'கூட்டத்தின் பெயரை எழுதவும் / Please enter meeting name';
    if (!date) next.date = 'தேதியைத் தேர்வு செய்யவும் / Please select a date';
    if (!place.trim()) next.place = 'இடத்தை எழுதவும் / Please enter place';
    if (!description.trim()) next.description = 'விவரத்தை எழுதவும் / Please enter description';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    setSaveError('');
    if (!validate()) return;
    const decisionsList = decisions
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const res = onSave({
      name: name.trim(),
      date,
      place: place.trim(),
      description: description.trim(),
      decisions: decisionsList,
      photo,
    });
    if (res && !res.ok) {
      setSaveError(res.error || 'சேமிக்க முடியவில்லை / Could not save.');
    }
  };

  return (
    <FormModal
      open={open}
      title={mode === 'edit' ? 'கூட்டம் திருத்து / Edit Meeting' : 'புதிய கூட்டம் சேர் / Add Meeting'}
      isDirty={isDirty}
      saveError={saveError}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <FormField label="கூட்டத்தின் பெயர் / Meeting Name" required error={errors.name} htmlFor="meet-name">
        <input
          id="meet-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="உதா: கிராம சபை கூட்டம் || e.g. Gram Sabha Meeting"
          className={inputClass}
        />
      </FormField>

      <FormField label="தேதி / Date" required error={errors.date} htmlFor="meet-date">
        <input
          id="meet-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={inputClass}
        />
      </FormField>

      <FormField label="இடம் / Place" required error={errors.place} htmlFor="meet-place">
        <input
          id="meet-place"
          type="text"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          placeholder="சமுதாய கூடம் / Community Hall"
          className={inputClass}
        />
      </FormField>

      <FormField label="விவரம் / Description" required error={errors.description} htmlFor="meet-desc">
        <textarea
          id="meet-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="கூட்டத்தின் நோக்கம் / Agenda..."
          className={textareaClass}
        />
      </FormField>

      <FormField
        label="எடுத்த முடிவுகள் / Decisions Taken (ஒவ்வொரு வரியிலும் ஒன்று / One per line)"
        htmlFor="meet-dec"
      >
        <textarea
          id="meet-dec"
          value={decisions}
          onChange={(e) => setDecisions(e.target.value)}
          placeholder="முடிவு 1&#10;முடிவு 2 || Decision 1&#10;Decision 2"
          className={textareaClass}
        />
      </FormField>

      <FormField label="படம் அல்லது அறிவிப்பு / Photo or Notice (விருப்பம் / Optional)">
        <ImageUpload value={photo} onChange={setPhoto} label="படம் சேர் / Add Photo" />
      </FormField>
    </FormModal>
  );
}
