import { useMemo, useState, useEffect } from 'react';
import { t } from '../i18n';
import { UserPlus, Phone, Pencil, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { COMMITTEE_POSITIONS, getPositionLabel, getPositionOrder } from '../data/options';
import { resolveMedia } from '../utils/media';
import FormModal from '../components/FormModal';
import FormField, { inputClass } from '../components/FormField';
import ImageUpload from '../components/ImageUpload';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import Bi from '../components/Bi';

export default function CommitteePage() {
  const { isAdmin } = useAuth();
  const { data, addItem, updateItem, deleteItem } = useData();

  const [modal, setModal] = useState({ open: false, mode: 'add', item: null });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [name, setName] = useState('');
  const [position, setPosition] = useState(COMMITTEE_POSITIONS[0].value);
  const [phone, setPhone] = useState('');
  const [photo, setPhoto] = useState('avatar-1');
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!modal.open) return;
    if (modal.item) {
      setName(t(modal.item.name || ''));
      setPosition(modal.item.position || COMMITTEE_POSITIONS[0].value);
      setPhone(modal.item.phone || '');
      setPhoto(modal.item.photo || 'avatar-1');
    } else {
      setName('');
      setPosition('Member');
      setPhone('');
      setPhoto('avatar-6');
    }
    setErrors({});
    setSaveError('');
  }, [modal]);

  const sortedMembers = useMemo(() => {
    return [...(data.committee || [])].sort(
      (a, b) => getPositionOrder(a.position) - getPositionOrder(b.position)
    );
  }, [data.committee]);

  const isDirty = modal.item
    ? name !== (t(modal.item.name || '')) ||
      position !== (modal.item.position || '') ||
      phone !== (modal.item.phone || '') ||
      photo !== (modal.item.photo || '')
    : Boolean(name || phone);

  const handleSubmit = () => {
    const next = {};
    if (!name.trim()) next.name = 'பெயரை எழுதவும் / Please enter name';
    if (!phone.trim()) next.phone = 'தொலைபேசி எண்ணை எழுதவும் / Please enter phone number';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      name: name.trim(),
      position,
      phone: phone.trim(),
      photo: photo || 'avatar-1',
    };

    const res =
      modal.mode === 'edit' && modal.item
        ? updateItem('committee', modal.item.id, payload)
        : addItem('committee', payload, 'member');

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
          <h1 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="நிர்வாகிகள் / Village Committee" /></h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 leading-snug">
            ஊர் நிர்வாக குழு உறுப்பினர்கள் (மாதிரி பெயர்கள்) • Sample committee members
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setModal({ open: true, mode: 'add', item: null })}
            className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-5 h-5" />
            <span>உறுப்பினர் சேர் / Add Member</span>
          </button>
        )}
      </div>

      {sortedMembers.length === 0 ? (
        <EmptyState title="நிர்வாகிகள் தகவல் இல்லை / No committee members" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sortedMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-xl shadow-sm border border-[#DCEFE0] overflow-hidden flex flex-col"
            >
              <div className="p-4 sm:p-4 flex items-center gap-3.5 sm:gap-4">
                <img
                  src={resolveMedia(member.photo || 'avatar-1')}
                  alt={member.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover border border-[#B8892B] shrink-0 bg-[#FBF7EC]"
                />
                <div className="min-w-0 space-y-1">
                  <span className="inline-block bg-[#DCEFE0] text-[#14532D] text-xs font-bold px-2.5 py-1 rounded-full">
                    {getPositionLabel(member.position)}
                  </span>
                  <h2 className="text-lg font-bold text-[#1F2937] break-words"><Bi text={member.name} /></h2>
                  <a
                    href={`tel:${(member.phone || '').replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-base font-bold text-[#14532D] min-h-[40px] hover:underline"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>{member.phone}</span>
                  </a>
                </div>
              </div>

              {isAdmin && (
                <div className="mt-auto px-4 sm:px-5 pb-4 pt-3 border-t border-gray-100 flex flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => setModal({ open: true, mode: 'edit', item: member })}
                    className="flex-1 min-h-[48px] px-3 py-2 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-1.5 hover:bg-[#14532D] hover:text-white cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                    <span>திருத்து / Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(member)}
                    className="flex-1 min-h-[48px] px-3 py-2 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold flex items-center justify-center gap-1.5 hover:bg-[#B91C1C] hover:text-white cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>நீக்கு / Delete</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <FormModal
        open={modal.open}
        title={modal.mode === 'edit' ? 'உறுப்பினர் திருத்து / Edit Member' : 'புதிய உறுப்பினர் / Add Member'}
        isDirty={isDirty}
        saveError={saveError}
        onSubmit={handleSubmit}
        onClose={() => setModal({ open: false, mode: 'add', item: null })}
      >
        <FormField label="பெயர் / Name" required error={errors.name} htmlFor="comm-name">
          <input
            id="comm-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="உறுப்பினர் பெயர் / Name"
            className={inputClass}
          />
        </FormField>

        <FormField label="பதவி / Position" required htmlFor="comm-pos">
          <select
            id="comm-pos"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className={inputClass}
          >
            {COMMITTEE_POSITIONS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.ta} / {p.en}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="தொலைபேசி எண் / Phone Number" required error={errors.phone} htmlFor="comm-phone">
          <input
            id="comm-phone"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="00000 00001"
            className={inputClass}
          />
        </FormField>

        <FormField label="படம் / Photo (மாதிரி படம் / Avatar or Photo)">
          <ImageUpload value={photo} onChange={setPhoto} label="படம் சேர் / Add Photo" />
        </FormField>
      </FormModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="உறுப்பினரை நீக்கவா? / Delete Member?"
        message={
          deleteTarget
            ? `இந்த உறுப்பினரை நீக்கவா? ${t(deleteTarget.name)} (${getPositionLabel(deleteTarget.position)}) || Delete this member? ${t(deleteTarget.name)} (${getPositionLabel(deleteTarget.position)})`
            : ''
        }
        onConfirm={() => {
          if (deleteTarget) {
            deleteItem('committee', deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
