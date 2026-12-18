import { useMemo, useState, useEffect } from 'react';
import { t } from '../i18n';
import { Link } from 'react-router-dom';
import {
  PlayCircle,
  PlusCircle,
  MinusCircle,
  Megaphone,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  Wallet,
  Pencil,
  RotateCcw,
  ArrowRight,
  Info,
  Sparkles,
  Image as ImageIcon,
  Users,
  IndianRupee,
  FileText,
  Landmark,
  Images,
  BarChart3,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { getCategoryLabel, getNoticeTypeLabel } from '../data/options';
import { calculateVillageSummary } from '../utils/calculations';
import { formatDate, formatMoney, formatSignedMoney, getTodayISO } from '../utils/format';
import { resolveMedia } from '../utils/media';
import DashboardCard from '../components/DashboardCard';
import EntryFormModal from '../components/EntryFormModal';
import NoticeFormModal from '../components/NoticeFormModal';
import MeetingFormModal from '../components/MeetingFormModal';
import FormModal from '../components/FormModal';
import FormField, { inputClass, textareaClass } from '../components/FormField';
import ConfirmDialog from '../components/ConfirmDialog';
import ImageViewer from '../components/ImageViewer';
import Bi from '../components/Bi';
import { startTour } from '../components/DemoTour';

export default function HomePage() {
  const { isAdmin } = useAuth();
  const { data, addItem, updateVillageInfo, resetDemoData } = useData();
  const today = getTodayISO();

  // Quick add modals
  const [entryModal, setEntryModal] = useState({ open: false, type: 'income' });
  const [noticeModal, setNoticeModal] = useState(false);
  const [meetingModal, setMeetingModal] = useState(false);

  // Edit village info modal
  const [infoModal, setInfoModal] = useState(false);
  const [openingBalance, setOpeningBalance] = useState('');
  const [intro, setIntro] = useState('');
  const [history, setHistory] = useState('');
  const [infoErrors, setInfoErrors] = useState({});
  const [infoSaveError, setInfoSaveError] = useState('');

  const [confirmReset, setConfirmReset] = useState(false);
  const [viewer, setViewer] = useState({ open: false, src: '', title: '' });

  useEffect(() => {
    if (!infoModal) return;
    setOpeningBalance(String(data.villageInfo.openingBalance ?? 0));
    setIntro(t(data.villageInfo.introduction || ''));
    setHistory(t(data.villageInfo.history || ''));
    setInfoErrors({});
    setInfoSaveError('');
  }, [infoModal, data.villageInfo]);

  const summary = useMemo(
    () => calculateVillageSummary(data.entries, data.villageInfo.openingBalance, 'all'),
    [data.entries, data.villageInfo.openingBalance]
  );

  const last5Entries = useMemo(() => {
    return [...(data.entries || [])]
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''))
      .slice(0, 5);
  }, [data.entries]);

  const upcomingMeetings = useMemo(() => {
    return [...(data.meetings || [])]
      .filter((m) => (m.date || '') >= today)
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
      .slice(0, 2);
  }, [data.meetings, today]);

  const upcomingFestivals = useMemo(() => {
    return [...(data.festivals || [])]
      .filter((f) => (f.date || '') >= today)
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
      .slice(0, 2);
  }, [data.festivals, today]);

  const latestNotices = useMemo(() => {
    return [...(data.notices || [])]
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      .slice(0, 3);
  }, [data.notices]);

  const samplePhotos = useMemo(() => (data.photos || []).slice(0, 6), [data.photos]);

  const handleSaveInfo = () => {
    const next = {};
    const bal = Number(openingBalance);
    if (openingBalance === '' || Number.isNaN(bal) || bal < 0) {
      next.openingBalance = 'சரியான ஆரம்ப இருப்பை எழுதவும் / Enter valid opening balance (0 or more)';
    }
    if (!intro.trim()) {
      next.intro = 'ஊர் அறிமுகத்தை எழுதவும் / Enter village introduction';
    }
    if (!history.trim()) {
      next.history = 'ஊர் வரலாற்றை எழுதவும் / Enter village history';
    }
    setInfoErrors(next);
    if (Object.keys(next).length > 0) return;

    const res = updateVillageInfo({
      openingBalance: Math.round(bal),
      introduction: intro.trim(),
      history: history.trim(),
    });
    if (res.ok) setInfoModal(false);
    else setInfoSaveError(res.error);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#14532D]">
          <Bi text="முகப்பு / Home" />
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mt-1 leading-snug">
          {data.villageInfo.tagline}
        </p>
      </div>

      {/* Three totals */}
      <section className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        <DashboardCard
          titleTa="மொத்த வரவு"
          titleEn="Total Income"
          value={`+ ${formatMoney(summary.totalIncome)}`}
          icon={TrendingUp}
          tone="income"
        />
        <DashboardCard
          titleTa="மொத்த செலவு"
          titleEn="Total Expenses"
          value={`− ${formatMoney(summary.totalExpense)}`}
          icon={TrendingDown}
          tone="expense"
        />
        <div className="col-span-2 md:col-span-1 order-first md:order-last">
          <DashboardCard
            titleTa="தற்போதைய கையிருப்பு"
            titleEn="Current Balance"
            value={formatMoney(summary.closingBalance)}
            icon={Wallet}
            tone="balance"
          />
        </div>
      </section>

      {/* Demo tour banner */}
      <button
        type="button"
        onClick={startTour}
        className="no-print w-full text-left p-4 rounded-xl bg-gradient-to-r from-[#14532D] to-[#15803D] text-white shadow-sm flex items-center gap-4 cursor-pointer hover:brightness-110"
      >
        <span className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center shrink-0">
          <PlayCircle className="w-8 h-8" />
        </span>
        <span className="min-w-0">
          <span className="block text-lg font-bold leading-snug">டெமோ பார்க்க இங்கே அழுத்தவும் / Watch the demo</span>
          <span className="block text-sm text-[#DCEFE0] leading-snug">ஒவ்வொரு பொத்தானையும் குரலில் விளக்கும் / Every button explained with voice</span>
        </span>
      </button>

      {/* Admin Section at the top */}
      {isAdmin && (
        <section className="space-y-5 bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-[#B8892B]">
          <div>
            <h2 className="text-lg font-bold text-[#14532D] mb-3"><Bi text="என்ன செய்ய வேண்டும்? / What do you want to do?" /></h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setEntryModal({ open: true, type: 'income' })}
                className="min-h-[92px] px-3 py-3 rounded-2xl flex-col bg-[#15803D] hover:bg-[#14532D] text-white font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <PlusCircle className="w-8 h-8 shrink-0" />
                <Bi text="வரவு எழுது / Add Income" className="text-center text-base" />
              </button>
              <button
                type="button"
                onClick={() => setEntryModal({ open: true, type: 'expense' })}
                className="min-h-[92px] px-3 py-3 rounded-2xl flex-col bg-[#B91C1C] hover:bg-red-800 text-white font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <MinusCircle className="w-8 h-8 shrink-0" />
                <Bi text="செலவு எழுது / Add Expense" className="text-center text-base" />
              </button>
              <button
                type="button"
                onClick={() => setNoticeModal(true)}
                className="min-h-[92px] px-3 py-3 rounded-2xl flex-col bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Megaphone className="w-8 h-8 shrink-0" />
                <Bi text="அறிவிப்பு சேர் / Add Notice" className="text-center text-base" />
              </button>
              <button
                type="button"
                onClick={() => setMeetingModal(true)}
                className="min-h-[92px] px-3 py-3 rounded-2xl flex-col bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <CalendarDays className="w-8 h-8 shrink-0" />
                <Bi text="கூட்டம் சேர் / Add Meeting" className="text-center text-base" />
              </button>
            </div>
          </div>

          {/* Last 5 entries */}
          <div className="space-y-3 pt-2 border-t border-gray-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#1F2937]"><Bi text="சமீபத்திய 5 பதிவுகள் / Last 5 Entries" /></h3>
              <Link
                to="/app/accounts"
                className="min-h-[44px] px-4 py-1.5 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center gap-1.5 hover:bg-[#14532D] hover:text-white"
              >
                <span>அனைத்தும் பார் / View All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden">
              {last5Entries.map((e) => (
                <div
                  key={e.id}
                  className="p-3.5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          e.type === 'income'
                            ? 'bg-[#DCEFE0] text-[#15803D]'
                            : 'bg-red-100 text-[#B91C1C]'
                        }`}
                      >
                        {e.type === 'income' ? 'வரவு / Income' : 'செலவு / Expense'}
                      </span>
                      <span className="text-sm font-semibold text-gray-600">
                        {formatDate(e.date)}
                      </span>
                    </div>
                    <div className="font-bold text-[#1F2937]">
                      <Bi text={getCategoryLabel(e.category)} /> – <Bi text={e.person} />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {e.photo && (
                      <button
                        type="button"
                        onClick={() =>
                          setViewer({
                            open: true,
                            src: e.photo,
                            title: `${getCategoryLabel(e.category)} – ${formatMoney(e.amount)}`,
                          })
                        }
                        className="min-h-[44px] px-3 py-1.5 rounded-xl border border-[#14532D] bg-[#DCEFE0]/40 text-[#14532D] font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <ImageIcon className="w-4 h-4" />
                        <span>பில் / Bill</span>
                      </button>
                    )}
                    <span
                      className={`text-base font-bold whitespace-nowrap ${
                        e.type === 'income' ? 'text-[#15803D]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {formatSignedMoney(e.amount, e.type)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <details className="pt-2 border-t border-gray-200"><summary className="cursor-pointer min-h-[44px] flex items-center font-bold text-[#14532D]">மேலும் விருப்பங்கள் / More options</summary>
          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setInfoModal(true)}
              className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl border border-[#14532D] bg-[#DCEFE0]/60 hover:bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Pencil className="w-5 h-5 shrink-0" />
              <Bi text="அறிமுகம், வரலாறு & ஆரம்ப இருப்பு திருத்து / Edit Intro & Opening Balance" className="text-center sm:text-left sm:whitespace-nowrap" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl border border-[#B91C1C] bg-red-50 hover:bg-[#B91C1C] hover:text-white text-[#B91C1C] font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-5 h-5 shrink-0" />
              <Bi text="மாதிரி தகவல்களை மீட்டமை / Reset Demo Data" className="text-center sm:text-left sm:whitespace-nowrap" />
            </button>
          </div>
          </details>
        </section>
      )}

      {/* Upcoming events & Latest notices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text="எதிர்வரும் நிகழ்வுகள் / Upcoming Events" /></h2>
          </div>

          {upcomingFestivals.length === 0 && upcomingMeetings.length === 0 ? (
            <p className="text-base text-gray-600">
              எதிர்வரும் நிகழ்வுகள் இல்லை / No upcoming events scheduled.
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingFestivals.map((f) => (
                <Link
                  key={f.id}
                  to={`/app/temples/${f.templeId}`}
                  className="block p-4 rounded-xl bg-[#FBF7EC] border border-[#B8892B] hover:bg-[#DCEFE0]/50 transition-colors"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#B8892B]">
                    <Sparkles className="w-4 h-4" />
                    <span>திருவிழா / Festival • {formatDate(f.date)}</span>
                  </div>
                  <div className="text-base font-bold text-[#14532D] mt-1"><Bi text={f.name} /></div>
                </Link>
              ))}
              {upcomingMeetings.map((m) => (
                <Link
                  key={m.id}
                  to="/app/meetings"
                  className="block p-4 rounded-xl bg-[#DCEFE0]/50 border border-[#14532D]/30 hover:bg-[#DCEFE0] transition-colors"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
                    <CalendarDays className="w-4 h-4" />
                    <span>கூட்டம் / Meeting • {formatDate(m.date)}</span>
                  </div>
                  <div className="text-base font-bold text-[#1F2937] mt-1"><Bi text={m.name} /></div>
                  <div className="text-sm text-gray-600"><Bi text={m.place} /></div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text="சமீபத்திய அறிவிப்புகள் / Latest Notices" /></h2>
            <Link
              to="/app/notices"
              className="text-base font-bold text-[#14532D] hover:underline inline-flex items-center gap-1"
            >
              <span>அனைத்தும் / View all</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {latestNotices.map((n) => (
              <div
                key={n.id}
                className="p-4 rounded-xl bg-[#FBF7EC] border border-gray-200 space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span className="bg-[#DCEFE0] text-[#14532D] px-2.5 py-0.5 rounded-full">
                    {getNoticeTypeLabel(n.type)}
                  </span>
                  <span className="text-gray-600">{formatDate(n.date)}</span>
                </div>
                <div className="text-base font-bold text-[#1F2937]"><Bi text={n.title} /></div>
                <p className="text-base text-gray-700 line-clamp-2"><Bi text={n.description} /></p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Quick Access to all Village Modules (1-tap from Home) */}
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-[#14532D]">
          <Bi text="அனைத்து ஊர் பகுதிகள் / All Village Sections" />
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {[
            { to: '/app/accounts', icon: IndianRupee, label: 'வரவு செலவு / Accounts' },
            { to: '/app/lease', icon: FileText, label: 'குத்தகை / Lease' },
            { to: '/app/temples', icon: Landmark, label: 'கோவில் / Temples' },
            { to: '/app/meetings', icon: CalendarDays, label: 'கூட்டங்கள் / Meetings' },
            { to: '/app/notices', icon: Megaphone, label: 'அறிவிப்புகள் / Notices' },
            { to: '/app/gallery', icon: Images, label: 'படங்கள் & மேப் / Gallery' },
            { to: '/app/committee', icon: Users, label: 'நிர்வாகிகள் / Committee' },
            { to: '/app/reports', icon: BarChart3, label: 'அறிக்கைகள் / Reports' },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.to}
                to={tile.to}
                className="min-h-[76px] p-3 rounded-xl bg-white border border-[#14532D]/25 hover:bg-[#DCEFE0] text-[#14532D] font-bold flex flex-col items-center justify-center gap-1.5 text-center shadow-sm transition-colors"
              >
                <Icon className="w-6 h-6 shrink-0" />
                <span className="text-sm leading-tight"><Bi text={tile.label} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Introduction & History */}
      <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text="ஊர் அறிமுகம் மற்றும் வரலாறு / Introduction & History" /></h2>
          <span className="bg-amber-100 text-[#1F2937] text-xs font-bold px-3 py-1 rounded-full">
            மாதிரி தகவல் / Sample text
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-[#1F2937]"><Bi text="அறிமுகம் / Introduction" /></h3>
            <p className="text-base text-gray-700 leading-relaxed whitespace-pre-line">
              <Bi text={data.villageInfo.introduction} />
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-[#1F2937]"><Bi text="வரலாறு / History" /></h3>
            <p className="text-base text-gray-700 leading-relaxed whitespace-pre-line">
              <Bi text={data.villageInfo.history} />
            </p>
          </div>
        </div>
      </section>

      {/* Photos (6) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text="ஊர் படங்கள் / Village Photos" /></h2>
            <p className="text-sm font-bold text-gray-600">மாதிரி படங்கள் / Sample photos</p>
          </div>
          <Link
            to="/app/gallery"
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center gap-2 hover:bg-[#14532D] hover:text-white"
          >
            <span>அனைத்து படங்கள் / View Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {samplePhotos.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setViewer({ open: true, src: p.image, title: p.title })}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 text-left cursor-pointer group"
            >
              <div className="h-48 overflow-hidden bg-[#DCEFE0]">
                <img
                  src={resolveMedia(p.image)}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-3.5 font-bold text-base text-[#1F2937]">{p.title}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Action Modals */}
      <EntryFormModal
        open={entryModal.open}
        mode="add"
        initialType={entryModal.type}
        onSave={(payload) => {
          const res = addItem('entries', payload, 'entry');
          if (res.ok) setEntryModal({ open: false, type: 'income' });
          return res;
        }}
        onClose={() => setEntryModal({ open: false, type: 'income' })}
      />

      <NoticeFormModal
        open={noticeModal}
        mode="add"
        onSave={(payload) => {
          const res = addItem('notices', payload, 'notice');
          if (res.ok) setNoticeModal(false);
          return res;
        }}
        onClose={() => setNoticeModal(false)}
      />

      <MeetingFormModal
        open={meetingModal}
        mode="add"
        onSave={(payload) => {
          const res = addItem('meetings', payload, 'meeting');
          if (res.ok) setMeetingModal(false);
          return res;
        }}
        onClose={() => setMeetingModal(false)}
      />

      {/* Edit Intro, History, Opening Balance Modal */}
      <FormModal
        open={infoModal}
        title="ஊர் தகவல் & ஆரம்ப இருப்பு திருத்து / Edit Village Info"
        isDirty={
          String(openingBalance) !== String(data.villageInfo.openingBalance) ||
          intro !== data.villageInfo.introduction ||
          history !== data.villageInfo.history
        }
        saveError={infoSaveError}
        onSubmit={handleSaveInfo}
        onClose={() => setInfoModal(false)}
      >
        <FormField
          label="ஆரம்ப இருப்பு (₹) || Opening Balance (₹)"
          required
          error={infoErrors.openingBalance}
          htmlFor="vi-open"
        >
          <input
            id="vi-open"
            type="number"
            min="0"
            step="1"
            value={openingBalance}
            onChange={(e) => setOpeningBalance(e.target.value)}
            className={inputClass}
          />
        </FormField>
        <FormField
          label="அறிமுகம் / Introduction"
          required
          error={infoErrors.intro}
          htmlFor="vi-intro"
        >
          <textarea
            id="vi-intro"
            value={intro}
            onChange={(e) => setIntro(e.target.value)}
            className={textareaClass}
          />
        </FormField>
        <FormField
          label="வரலாறு / History"
          required
          error={infoErrors.history}
          htmlFor="vi-hist"
        >
          <textarea
            id="vi-hist"
            value={history}
            onChange={(e) => setHistory(e.target.value)}
            className={textareaClass}
          />
        </FormField>
      </FormModal>

      <ConfirmDialog
        open={confirmReset}
        title="மாதிரி தகவல்களை மீட்டமைக்கவா? / Reset Demo Data?"
        message="நீங்கள் சேர்த்த புதிய பதிவுகள் அனைத்தும் அழிந்து, ஆரம்ப மாதிரி தகவல்கள் திரும்ப வரும். தொடரவா? / All your edits in this browser will be replaced with the original demo data."
        confirmLabel="ஆம், மீட்டமை / Yes, Reset"
        cancelLabel="வேண்டாம் / Cancel"
        onConfirm={() => {
          resetDemoData();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />

      <ImageViewer
        open={viewer.open}
        src={viewer.src}
        title={viewer.title}
        onClose={() => setViewer({ open: false, src: '', title: '' })}
      />
    </div>
  );
}
