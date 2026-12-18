import { useMemo, useState } from 'react';
import { t } from '../i18n';
import { CalendarDays, MapPin, Plus, Pencil, Trash2, CheckSquare, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { formatDate, getTodayISO } from '../utils/format';
import { resolveMedia } from '../utils/media';
import MeetingFormModal from '../components/MeetingFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import ImageViewer from '../components/ImageViewer';
import EmptyState from '../components/EmptyState';
import Bi from '../components/Bi';

export default function MeetingsPage() {
  const { isAdmin } = useAuth();
  const { data, addItem, updateItem, deleteItem } = useData();

  const [modal, setModal] = useState({ open: false, mode: 'add', item: null });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [viewer, setViewer] = useState({ open: false, src: '', title: '' });

  const today = getTodayISO();

  const { upcoming, previous } = useMemo(() => {
    const all = data.meetings || [];
    const up = all
      .filter((m) => (m.date || '') >= today)
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const prev = all
      .filter((m) => (m.date || '') < today)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    return { upcoming: up, previous: prev };
  }, [data.meetings, today]);

  const handleSave = (payload) => {
    if (modal.mode === 'edit' && modal.item) {
      const res = updateItem('meetings', modal.item.id, payload);
      if (res.ok) setModal({ open: false, mode: 'add', item: null });
      return res;
    }
    const res = addItem('meetings', payload, 'meeting');
    if (res.ok) setModal({ open: false, mode: 'add', item: null });
    return res;
  };

  const renderCard = (meeting, isUpcoming) => {
    const decisions = Array.isArray(meeting.decisions)
      ? meeting.decisions
      : (meeting.decisions || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);

    return (
      <article
        key={meeting.id}
        className={`bg-white rounded-xl shadow-sm border p-4 space-y-4 ${
          isUpcoming ? 'border-[#14532D]' : 'border-gray-200'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`text-sm font-bold px-3 py-1 rounded-full ${
              isUpcoming
                ? 'bg-[#DCEFE0] text-[#14532D]'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {isUpcoming ? 'எதிர்வரும் கூட்டம் / Upcoming' : 'நடந்த கூட்டம் / Previous'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-base font-bold text-[#14532D]">
            <CalendarDays className="w-5 h-5" />
            <span>{formatDate(meeting.date)}</span>
          </span>
        </div>

        <div>
          <h3 className="text-lg sm:text-xl font-bold text-[#1F2937]"><Bi text={meeting.name} /></h3>
          <div className="flex items-center gap-1.5 text-base font-semibold text-gray-600 mt-1">
            <MapPin className="w-4 h-4 text-[#B8892B]" />
            <span>{meeting.place}</span>
          </div>
        </div>

        <p className="text-base text-gray-700 leading-relaxed">{meeting.description}</p>

        {decisions.length > 0 && (
          <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#B8892B]/50 space-y-2">
            <div className="font-bold text-[#14532D] flex items-center gap-2">
              <CheckSquare className="w-5 h-5" />
              <span>எடுத்த முடிவுகள் / Decisions Taken:</span>
            </div>
            <ul className="list-disc pl-6 space-y-1 text-base text-[#1F2937]">
              {decisions.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
        )}

        {meeting.photo && (
          <div>
            <button
              type="button"
              onClick={() =>
                setViewer({ open: true, src: meeting.photo, title: meeting.name })
              }
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#14532D] bg-[#DCEFE0]/50 hover:bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <ImageIcon className="w-5 h-5" />
              <span>படம் / அறிவிப்பு பார் / View Photo</span>
            </button>
            <img
              src={resolveMedia(meeting.photo)}
              alt={meeting.name}
              onClick={() =>
                setViewer({ open: true, src: meeting.photo, title: meeting.name })
              }
              className="mt-3 max-h-56 rounded-xl border border-gray-200 object-cover cursor-pointer"
            />
          </div>
        )}

        {isAdmin && (
          <div className="pt-3 border-t border-gray-100 flex flex-row gap-2">
            <button
              type="button"
              onClick={() => setModal({ open: true, mode: 'edit', item: meeting })}
              className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#14532D] hover:text-white cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
              <span>திருத்து / Edit</span>
            </button>
            <button
              type="button"
              onClick={() => setDeleteTarget(meeting)}
              className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#B91C1C] hover:text-white cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>நீக்கு / Delete</span>
            </button>
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="கூட்டங்கள் / Meetings" /></h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 leading-snug">
            கிராம சபை மற்றும் ஊர் கூட்ட விவரங்கள் • Village meeting schedule & decisions
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setModal({ open: true, mode: 'add', item: null })}
            className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>புதிதாக சேர் / Add Meeting</span>
          </button>
        )}
      </div>

      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#14532D]">
          <Bi text={`எதிர்வரும் கூட்டங்கள் / Upcoming Meetings (${upcoming.length})`} />
        </h2>
        {upcoming.length === 0 ? (
          <EmptyState title="எதிர்வரும் கூட்டங்கள் இல்லை / No upcoming meetings" />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {upcoming.map((m) => renderCard(m, true))}
          </div>
        )}
      </section>

      <div className="kolam-divider" />

      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#1F2937]">
          <Bi text={`நடந்த கூட்டங்கள் / Previous Meetings (${previous.length})`} />
        </h2>
        {previous.length === 0 ? (
          <EmptyState title="முந்தைய கூட்டங்கள் இல்லை / No previous meetings" />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {previous.map((m) => renderCard(m, false))}
          </div>
        )}
      </section>

      <MeetingFormModal
        open={modal.open}
        mode={modal.mode}
        initialMeeting={modal.item}
        onSave={handleSave}
        onClose={() => setModal({ open: false, mode: 'add', item: null })}
      />

      <ImageViewer
        open={viewer.open}
        src={viewer.src}
        title={viewer.title}
        onClose={() => setViewer({ open: false, src: '', title: '' })}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="கூட்டத்தை நீக்கவா? / Delete Meeting?"
        message={
          deleteTarget
            ? `இந்த கூட்ட பதிவை நீக்கவா? "${t(deleteTarget.name)}" (${formatDate(deleteTarget.date)}) || Delete this meeting? "${t(deleteTarget.name)}" (${formatDate(deleteTarget.date)})`
            : ''
        }
        onConfirm={() => {
          if (deleteTarget) {
            deleteItem('meetings', deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
