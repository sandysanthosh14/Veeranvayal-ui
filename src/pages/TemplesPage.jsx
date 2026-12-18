import { useState, useEffect } from 'react';
import { t } from '../i18n';
import { Link } from 'react-router-dom';
import { Landmark, Clock, Plus, Pencil, Trash2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { calculateTempleSummary } from '../utils/calculations';
import { formatMoney } from '../utils/format';
import { resolveMedia } from '../utils/media';
import FormModal from '../components/FormModal';
import FormField, { inputClass, textareaClass } from '../components/FormField';
import ImageUpload from '../components/ImageUpload';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import Bi from '../components/Bi';

export default function TemplesPage() {
  const { isAdmin } = useAuth();
  const { data, addItem, updateItem, deleteTempleCascade } = useData();

  const [modal, setModal] = useState({ open: false, mode: 'add', item: null });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [name, setName] = useState('');
  const [poojaTimings, setPoojaTimings] = useState('');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState('');
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!modal.open) return;
    if (modal.item) {
      setName(t(modal.item.name || ''));
      setPoojaTimings(modal.item.poojaTimings || '');
      setDescription(t(modal.item.description || ''));
      setPhoto(modal.item.photo || '');
    } else {
      setName('');
      setPoojaTimings('');
      setDescription('');
      setPhoto('');
    }
    setErrors({});
    setSaveError('');
  }, [modal]);

  const isDirty = modal.item
    ? name !== (t(modal.item.name || '')) ||
      poojaTimings !== (modal.item.poojaTimings || '') ||
      description !== (t(modal.item.description || '')) ||
      photo !== (modal.item.photo || '')
    : Boolean(name || poojaTimings || description || photo);

  const handleSubmit = () => {
    const next = {};
    if (!name.trim()) next.name = 'கோவில் பெயரை எழுதவும் / Please enter temple name';
    if (!poojaTimings.trim()) next.poojaTimings = 'பூஜை நேரத்தை எழுதவும் / Please enter pooja timings';
    if (!description.trim()) next.description = 'விவரத்தை எழுதவும் / Please enter description';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      name: name.trim(),
      poojaTimings: poojaTimings.trim(),
      description: description.trim(),
      photo: photo || 'temple-amman',
    };

    const res =
      modal.mode === 'edit' && modal.item
        ? updateItem('temples', modal.item.id, payload)
        : addItem('temples', payload, 'temple');

    if (res.ok) {
      setModal({ open: false, mode: 'add', item: null });
    } else {
      setSaveError(res.error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="கோவில் & திருவிழா / Temple & Festival" /></h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 leading-snug">
            கோவில் கணக்குகள் தனியாகப் பராமரிக்கப்படுகின்றன • Temple & festival accounts are separate from village balance
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setModal({ open: true, mode: 'add', item: null })}
            className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>கோவில் சேர் / Add Temple</span>
          </button>
        )}
      </div>

      {(data.temples || []).length === 0 ? (
        <EmptyState title="கோவில் விவரங்கள் இல்லை / No temples found" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.temples.map((temple) => {
            const summary = calculateTempleSummary(data.templeEntries, temple.id);
            const festCount = (data.festivals || []).filter((f) => f.templeId === temple.id).length;

            return (
              <div
                key={temple.id}
                className="bg-white rounded-xl shadow-sm border border-[#DCEFE0] overflow-hidden flex flex-col"
              >
                <div className="h-44 bg-[#DCEFE0] overflow-hidden">
                  <img
                    src={resolveMedia(temple.photo || 'temple-amman')}
                    alt={temple.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#B8892B]">
                    <Landmark className="w-4 h-4" />
                    <span>மாதிரி தகவல் / Sample text • {festCount} திருவிழா / Festivals</span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-[#14532D] leading-snug"><Bi text={temple.name} /></h2>

                  <p className="text-base text-gray-700 line-clamp-3">{temple.description}</p>

                  <div className="flex items-start gap-2 text-base font-semibold text-[#1F2937] bg-[#FBF7EC] p-3 rounded-xl border border-[#B8892B]/40">
                    <Clock className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                    <span>{temple.poojaTimings}</span>
                  </div>

                  <div className="text-sm font-bold text-[#14532D] pt-1">
                    கோவில் கையிருப்பு / Temple Balance: {formatMoney(summary.templeBalance)}
                  </div>

                  <div className="mt-auto pt-3 space-y-2">
                    <Link
                      to={`/app/temples/${temple.id}`}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2"
                    >
                      <span>பார் & கணக்குகள் / View Temple & Festivals</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>

                    {isAdmin && (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setModal({ open: true, mode: 'edit', item: temple })}
                          className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-1.5 hover:bg-[#14532D] hover:text-white cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                          <span>திருத்து / Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(temple)}
                          className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold flex items-center justify-center gap-1.5 hover:bg-[#B91C1C] hover:text-white cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>நீக்கு / Delete</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <FormModal
        open={modal.open}
        title={modal.mode === 'edit' ? 'கோவில் திருத்து / Edit Temple' : 'புதிய கோவில் சேர் / Add Temple'}
        isDirty={isDirty}
        saveError={saveError}
        onSubmit={handleSubmit}
        onClose={() => setModal({ open: false, mode: 'add', item: null })}
      >
        <FormField label="கோவில் பெயர் / Temple Name" required error={errors.name} htmlFor="t-name">
          <input
            id="t-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="உதா: ஸ்ரீ மாரியம்மன் கோவில் || e.g. Sri Mariamman Temple"
            className={inputClass}
          />
        </FormField>

        <FormField label="பூஜை நேரம் / Pooja Timings" required error={errors.poojaTimings} htmlFor="t-time">
          <input
            id="t-time"
            type="text"
            value={poojaTimings}
            onChange={(e) => setPoojaTimings(e.target.value)}
            placeholder="காலை 6:30 – 9:30, மாலை 5:30 – 8:00 || Morning 6:30 – 9:30, Evening 5:30 – 8:00"
            className={inputClass}
          />
        </FormField>

        <FormField label="விவரம் / Description" required error={errors.description} htmlFor="t-desc">
          <textarea
            id="t-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="கோவில் பற்றிய குறிப்பு... || About the temple..."
            className={textareaClass}
          />
        </FormField>

        <FormField label="படம் / Photo">
          <ImageUpload value={photo} onChange={setPhoto} label="படம் சேர் / Add Photo" />
        </FormField>
      </FormModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="கோவிலை நீக்கவா? / Delete Temple?"
        message={
          deleteTarget
            ? `"${t(deleteTarget.name)}" கோவிலை நீக்கினால், அதன் திருவிழாக்கள் மற்றும் அனைத்து கோவில்/திருவிழா கணக்குகளும் நீக்கப்படும். தொடரவா? || Deleting "${t(deleteTarget.name)}" will also delete all its festivals and temple accounts. Continue?`
            : ''
        }
        onConfirm={() => {
          if (deleteTarget) {
            deleteTempleCascade(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
