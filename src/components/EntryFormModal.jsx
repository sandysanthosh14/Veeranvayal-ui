import { useState, useEffect } from 'react';
import {
  Home, HandHeart, FileText, Landmark, CircleDollarSign, Droplets, Lightbulb,
  Construction, Flame, Hammer, MoreHorizontal, CheckCircle2,
} from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';
import { t } from '../i18n';
import FormModal from './FormModal';
import FormField, { inputClass, textareaClass } from './FormField';
import ImageUpload from './ImageUpload';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../data/options';
import { addDaysISO, getTodayISO, formatMoney, formatDate } from '../utils/format';

const CAT_ICONS = {
  'Family Tax': Home,
  Donations: HandHeart,
  'Lease Income': FileText,
  'Temple Income': Landmark,
  'Other Income': CircleDollarSign,
  'Drinking Water': Droplets,
  'Street Lights': Lightbulb,
  'Road Maintenance': Construction,
  'Temple Expenses': Landmark,
  'Festival Expenses': Flame,
  'Public Works': Hammer,
  'Other Expenses': MoreHorizontal,
};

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
  const [confirming, setConfirming] = useState(false);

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
    setConfirming(false);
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
    setConfirming(true);
  };

  const doSave = () => {
    setConfirming(false);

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
    <>
    <FormModal
      open={open}
      title={title}
      isDirty={isDirty}
      saveError={saveError}
      onSubmit={handleSubmit}
      onClose={onClose}
    >

      <FormField label={isIncome ? 'பணம் எதற்காக வந்தது? / What is this income for?' : 'பணம் எதற்காக செலவானது? / What was this spent on?'} required error={errors.category}>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" role="radiogroup">
          {categories.map((c) => {
            const Icon = CAT_ICONS[c.value] || MoreHorizontal;
            const on = category === c.value;
            return (
              <button
                key={c.value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setCategory(c.value)}
                className={`relative min-h-[68px] px-2 py-2 rounded-xl border-2 flex flex-col items-center justify-center gap-1 font-bold text-center cursor-pointer transition-colors ${
                  on
                    ? isIncome
                      ? 'border-[#15803D] bg-[#DCEFE0] text-[#14532D]'
                      : 'border-[#B91C1C] bg-red-50 text-[#B91C1C]'
                    : 'border-gray-200 bg-white text-[#1F2937] hover:border-gray-400'
                }`}
              >
                {on && <CheckCircle2 className="absolute top-1 right-1 w-4 h-4" />}
                <Icon className="w-6 h-6 shrink-0" />
                <span className="text-sm leading-tight">{c.ta} / {c.en}</span>
              </button>
            );
          })}
        </div>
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
          className={`${inputClass} text-2xl font-bold tracking-wide`}
        />
        <div className="flex flex-wrap gap-2 pt-1">
          {[500, 1000, 2000, 5000].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setAmount(String((Number(amount) || 0) + chip))}
              className="min-h-[42px] px-3 py-1.5 rounded-xl border border-[#14532D]/40 bg-[#DCEFE0]/60 hover:bg-[#DCEFE0] text-[#14532D] font-bold text-sm cursor-pointer"
            >
              + {formatMoney(chip)}
            </button>
          ))}
          {amount && (
            <button
              type="button"
              onClick={() => setAmount('')}
              className="min-h-[42px] px-3 py-1.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 font-bold text-sm cursor-pointer"
            >
              அழி / Clear
            </button>
          )}
        </div>
        {Number(amount) > 0 && (
          <p className={`text-lg font-bold ${isIncome ? 'text-[#15803D]' : 'text-[#B91C1C]'}`}>
            {formatMoney(Number(amount))}
          </p>
        )}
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

      <FormField label="தேதி / Date" required error={errors.date} htmlFor="entry-date" hint={date === getTodayISO() ? 'இன்றைய தேதி தானாக வந்துள்ளது / Today is filled in automatically' : ''}>
        <div className="flex gap-2 pb-1">
          {[
            { label: 'இன்று / Today', val: getTodayISO() },
            { label: 'நேற்று / Yesterday', val: addDaysISO(new Date(), -1) },
          ].map((d) => (
            <button
              key={d.val}
              type="button"
              onClick={() => setDate(d.val)}
              className={`min-h-[42px] px-3.5 py-1.5 rounded-xl border font-bold text-sm cursor-pointer ${
                date === d.val
                  ? 'bg-[#14532D] border-[#14532D] text-white'
                  : 'bg-white border-gray-300 text-[#1F2937] hover:bg-[#DCEFE0]/50'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <input
          id="entry-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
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
    <ConfirmDialog
      open={confirming}
      title="சரியாக உள்ளதா? / Is this correct?"
      message={`${isIncome ? 'வரவு' : 'செலவு'}: ${formatMoney(Number(amount) || 0)} • ${getCategoryText(categories, category)} • ${person.trim()} • ${formatDate(date)} || ${isIncome ? 'Income' : 'Expense'}: ${formatMoney(Number(amount) || 0)} • ${getCategoryText(categories, category, 'en')} • ${person.trim()} • ${formatDate(date)}`}
      confirmLabel="ஆம், சேமி / Yes, Save"
      cancelLabel="திருத்து / Change"
      danger={false}
      onConfirm={doSave}
      onCancel={() => setConfirming(false)}
    />
    </>
  );
}

function getCategoryText(list, value, lang = 'ta') {
  const c = list.find((x) => x.value === value);
  return c ? c[lang] : value;
}
