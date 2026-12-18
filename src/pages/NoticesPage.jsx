import { useMemo, useState } from 'react';
import { t } from '../i18n';
import { Megaphone, Plus, Pencil, Trash2, Calendar, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { NOTICE_TYPES, getNoticeTypeLabel } from '../data/options';
import { formatDate } from '../utils/format';
import { resolveMedia } from '../utils/media';
import NoticeFormModal from '../components/NoticeFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import ImageViewer from '../components/ImageViewer';
import EmptyState from '../components/EmptyState';
import Bi from '../components/Bi';

export default function NoticesPage() {
  const { isAdmin } = useAuth();
  const { data, addItem, updateItem, deleteItem } = useData();

  const [typeFilter, setTypeFilter] = useState('all');
  const [modal, setModal] = useState({ open: false, mode: 'add', item: null });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [viewer, setViewer] = useState({ open: false, src: '', title: '' });

  const sortedNotices = useMemo(() => {
    return [...(data.notices || [])]
      .filter((n) => typeFilter === 'all' || n.type === typeFilter)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [data.notices, typeFilter]);

  const handleSave = (payload) => {
    if (modal.mode === 'edit' && modal.item) {
      const res = updateItem('notices', modal.item.id, payload);
      if (res.ok) setModal({ open: false, mode: 'add', item: null });
      return res;
    }
    const res = addItem('notices', payload, 'notice');
    if (res.ok) setModal({ open: false, mode: 'add', item: null });
    return res;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="அறிவிப்புகள் / Notice Board" /></h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 leading-snug">
            ஊர் முக்கிய அறிவிப்புகள் மற்றும் செய்திகள் • Village notices & announcements
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setModal({ open: true, mode: 'add', item: null })}
            className="w-full sm:w-auto min-h-[50px] px-4 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>அறிவிப்பு சேர் / Add Notice</span>
          </button>
        )}
      </div>

      {/* Type filter */}
      <div className="flex overflow-x-auto sm:flex-wrap gap-2 pb-1 no-scrollbar">
        <button
          type="button"
          onClick={() => setTypeFilter('all')}
          className={`shrink-0 min-h-[46px] px-4 py-2 rounded-full sm:rounded-xl font-bold border-2 cursor-pointer ${
            typeFilter === 'all'
              ? 'bg-[#14532D] border-[#14532D] text-white'
              : 'bg-white border-gray-300 text-[#1F2937] hover:bg-[#DCEFE0]/50'
          }`}
        >
          அனைத்தும் / All
        </button>
        {NOTICE_TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setTypeFilter(t.value)}
            className={`shrink-0 min-h-[46px] px-4 py-2 rounded-full sm:rounded-xl font-bold border-2 cursor-pointer ${
              typeFilter === t.value
                ? 'bg-[#14532D] border-[#14532D] text-white'
                : 'bg-white border-gray-300 text-[#1F2937] hover:bg-[#DCEFE0]/50'
            }`}
          >
            {t.ta} / {t.en}
          </button>
        ))}
      </div>

      {sortedNotices.length === 0 ? (
        <EmptyState title="அறிவிப்புகள் இல்லை / No notices found" />
      ) : (
        <div className="space-y-4">
          {sortedNotices.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-xl shadow-sm border-l-4 border-l-[#14532D] border border-gray-200 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#DCEFE0] text-[#14532D] text-sm font-bold px-3 py-1 rounded-full">
                  <Megaphone className="w-4 h-4" />
                  <span>{getNoticeTypeLabel(item.type)}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-base font-bold text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(item.date)}</span>
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-[#1F2937]"><Bi text={item.title} /></h2>
              <p className="text-base text-gray-700 whitespace-pre-line leading-relaxed">
                {item.description}
              </p>

              {item.image && (
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setViewer({ open: true, src: item.image, title: item.title })
                    }
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-[#14532D] bg-[#FBF7EC] hover:bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <ImageIcon className="w-5 h-5" />
                    <span>அறிவிப்பு படம் பார் / View Notice Image</span>
                  </button>
                  <img
                    src={resolveMedia(item.image)}
                    alt={item.title}
                    onClick={() =>
                      setViewer({ open: true, src: item.image, title: item.title })
                    }
                    className="mt-3 max-h-60 rounded-xl border border-gray-200 object-contain cursor-pointer bg-[#FBF7EC]"
                  />
                </div>
              )}

              {isAdmin && (
                <div className="pt-3 border-t border-gray-100 flex flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => setModal({ open: true, mode: 'edit', item })}
                    className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#14532D] hover:text-white cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                    <span>திருத்து / Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#B91C1C] hover:text-white cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>நீக்கு / Delete</span>
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <NoticeFormModal
        open={modal.open}
        mode={modal.mode}
        initialNotice={modal.item}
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
        title="அறிவிப்பை நீக்கவா? / Delete Notice?"
        message={
          deleteTarget ? `இந்த அறிவிப்பை நீக்கவா? "${t(deleteTarget.title)}" || Delete this notice? "${t(deleteTarget.title)}"` : ''
        }
        onConfirm={() => {
          if (deleteTarget) {
            deleteItem('notices', deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
