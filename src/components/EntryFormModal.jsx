import { useState, useEffect } from 'react';
import { t } from '../i18n';
import FormModal from './FormModal';
import FormField, { inputClass, textareaClass } from './FormField';
import ImageUpload from './ImageUpload';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../data/options';
import { getTodayISO } from '../utils/format';

export default function EntryFormModal({
  open,
  mode = 'add', // 'add' | 'edit'
  initialType = 'income',
  initialEntry = null,
  onSave,
  onClose,
}) {
  const entryType = initialEntry?.type || initialType;
  const isIncome = entryType === 'income';
  const categories = isIncome ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const [date, setDate] = useState(getTodayISO());
  const [category, setCategory] = useState(categories[0].value);
  const [amount, setAmount] = useState('');
  const [person, setPerson] = useState('');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState('');
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (initialEntry) {
      setDate(initialEntry.date || getTodayISO());
      setCategory(initialEntry.category || categories[0].value);
      setAmount(String(initialEntry.amount || ''));
      setPerson(t(initialEntry.person || ''));
      setDescription(t(initialEntry.description || ''));
      setPhoto(initialEntry.photo || '');
    } else {
      setDate(getTodayISO());
      setCategory(categories[0].value);
      setAmount('');
      setPerson('');
      setDescription('');
      setPhoto('');
    }
    setErrors({});
    setSaveError('');
  }, [open, initialEntry, entryType]);

  const isDirty = initialEntry
    ? date !== (initialEntry.date || '') ||
      category !== (initialEntry.category || '') ||
      String(amount) !== String(initialEntry.amount || '') ||
      person !== (t(initialEntry.person || '')) ||
      description !== (t(initialEntry.description || '')) ||
      photo !== (initialEntry.photo || '')
    : Boolean(amount || person || description || photo);

  const validate = () => {
    const next = {};
    if (!date) next.date = 'தேதியைத் தேர்வு செய்யவும் / Please select a date';
    if (!category) next.category = 'வகையைத் தேர்வு செய்யவும் / Please choose a category';
    const numAmt = Number(amount);
    if (!amount || Number.isNaN(numAmt) || numAmt <= 0) {
      next.amount = 'தொகையை எழுதவும் (0-க்கு மேல்) || Please enter an amount greater than 0';
    }
    if (!person.trim()) {
      next.person = isIncome
        ? 'யாரிடம் பெற்றது என எழுதவும் / Please enter received from'
        : 'யாருக்கு கொடுத்தது என எழுதவும் / Please enter paid to';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    setSaveError('');
    if (!validate()) return;

    const payload = {
      type: entryType,
      date,
      category,
      amount: Math.round(Number(amount)),
      person: person.trim(),
      description: description.trim(),
      photo,
    };

    const res = onSave(payload);
    if (res && !res.ok) {
      setSaveError(res.error || 'சேமிக்க முடியவில்லை / Could not save.');
    }
  };

  const title =
    mode === 'edit'
      ? isIncome
        ? 'வரவு திருத்து / Edit Income'
        : 'செலவு திருத்து / Edit Expense'
      : isIncome
        ? 'புதிய வரவு சேர் / Add Income'
        : 'புதிய செலவு சேர் / Add Expense';

  return (
    <FormModal
      open={open}
      title={title}
      isDirty={isDirty}
      saveError={saveError}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <FormField label="தேதி / Date" required error={errors.date} htmlFor="entry-date">
        <input
          id="entry-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={inputClass}
        />
      </FormField>

      <FormField label="வகை / Category" required error={errors.category} htmlFor="entry-cat">
        <select
          id="entry-cat"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputClass}
        >
          {categories.map((c) => (
            <option key={c.value} value={c.value}>
              {c.ta} / {c.en}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        label="தொகை (₹) || Amount (₹)"
        required
        error={errors.amount}
        htmlFor="entry-amount"
      >
        <input
          id="entry-amount"
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="உதா: 5000 || e.g. 5000"
          className={inputClass}
        />
      </FormField>

      <FormField
        label={
          isIncome
            ? 'பெற்றது (யாரிடம்) || Received From'
            : 'கொடுத்தது (யாருக்கு) || Paid To'
        }
        required
        error={errors.person}
        htmlFor="entry-person"
      >
        <input
          id="entry-person"
          type="text"
          value={person}
          onChange={(e) => setPerson(e.target.value)}
          placeholder={isIncome ? 'பெயர் / Name' : 'கடை அல்லது நபர் பெயர் / Shop or Person'}
          className={inputClass}
        />
      </FormField>

      <FormField label="விவரம் / Description (விருப்பம் / Optional)" htmlFor="entry-desc">
        <textarea
          id="entry-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="குறிப்பு / Short note..."
          className={textareaClass}
        />
      </FormField>

      <FormField
        label={
          isIncome
            ? 'ரசீது படம் / Receipt Photo (விருப்பம் / Optional)'
            : 'பில் படம் / Bill Photo (விருப்பம் / Optional)'
        }
      >
        <ImageUpload
          value={photo}
          onChange={setPhoto}
          label="படம் சேர் / Add Photo"
        />
      </FormField>
    </FormModal>
  );
}
