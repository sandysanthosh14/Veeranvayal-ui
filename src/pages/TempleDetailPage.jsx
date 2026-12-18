import { useMemo, useState, useEffect } from 'react';
import { t } from '../i18n';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  PlusCircle,
  MinusCircle,
  Plus,
  Pencil,
  Trash2,
  Calendar,
  TrendingUp,
  TrendingDown,
  Wallet,
  Image as ImageIcon,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { calculateFestivalSummary, calculateTempleSummary } from '../utils/calculations';
import { formatDate, formatMoney, formatSignedMoney, getTodayISO } from '../utils/format';
import { resolveMedia } from '../utils/media';
import DashboardCard from '../components/DashboardCard';
import FormModal from '../components/FormModal';
import FormField, { inputClass, textareaClass } from '../components/FormField';
import ImageUpload from '../components/ImageUpload';
import ImageViewer from '../components/ImageViewer';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import Bi from '../components/Bi';

export default function TempleDetailPage() {
  const { id } = useParams();
  const { isAdmin } = useAuth();
  const { data, addItem, updateItem, deleteItem, deleteFestivalCascade } = useData();

  const temple = (data.temples || []).find((t) => t.id === id);

  // Temple / Festival account entry modal
  const [entryModal, setEntryModal] = useState({
    open: false,
    mode: 'add',
    type: 'income',
    festivalId: null,
    item: null,
  });
  const [eDate, setEDate] = useState(getTodayISO());
  const [eAmount, setEAmount] = useState('');
  const [ePerson, setEPerson] = useState('');
  const [eDesc, setEDesc] = useState('');
  const [ePhoto, setEPhoto] = useState('');
  const [eErrors, setEErrors] = useState({});
  const [eSaveError, setESaveError] = useState('');

  // Festival add/edit modal
  const [festModal, setFestModal] = useState({ open: false, mode: 'add', item: null });
  const [fName, setFName] = useState('');
  const [fDate, setFDate] = useState(getTodayISO());
  const [fPhoto1, setFPhoto1] = useState('');
  const [fPhoto2, setFPhoto2] = useState('');
  const [fErrors, setFErrors] = useState({});
  const [fSaveError, setFSaveError] = useState('');

  const [viewer, setViewer] = useState({ open: false, src: '', title: '' });
  const [deleteEntryTarget, setDeleteEntryTarget] = useState(null);
  const [deleteFestTarget, setDeleteFestTarget] = useState(null);

  useEffect(() => {
    if (!entryModal.open) return;
    if (entryModal.item) {
      setEDate(entryModal.item.date || getTodayISO());
      setEAmount(String(entryModal.item.amount || ''));
      setEPerson(t(entryModal.item.person || ''));
      setEDesc(t(entryModal.item.description || ''));
      setEPhoto(entryModal.item.photo || '');
    } else {
      setEDate(getTodayISO());
      setEAmount('');
      setEPerson('');
      setEDesc('');
      setEPhoto('');
    }
    setEErrors({});
    setESaveError('');
  }, [entryModal]);

  useEffect(() => {
    if (!festModal.open) return;
    if (festModal.item) {
      setFName(t(festModal.item.name || ''));
      setFDate(festModal.item.date || getTodayISO());
      setFPhoto1(festModal.item.photos?.[0] || '');
      setFPhoto2(festModal.item.photos?.[1] || '');
    } else {
      setFName('');
      setFDate(getTodayISO());
      setFPhoto1('');
      setFPhoto2('');
    }
    setFErrors({});
    setFSaveError('');
  }, [festModal]);

  const templeOwnEntries = useMemo(() => {
    return [...(data.templeEntries || [])]
      .filter((e) => e.templeId === id && !e.festivalId)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [data.templeEntries, id]);

  const festivals = useMemo(() => {
    return [...(data.festivals || [])]
      .filter((f) => f.templeId === id)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [data.festivals, id]);

  const templeSummary = useMemo(
    () => calculateTempleSummary(data.templeEntries, id),
    [data.templeEntries, id]
  );

  if (!temple) {
    return (
      <div className="space-y-4">
        <Link
          to="/app/temples"
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#14532D] bg-white text-[#14532D] font-bold inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>கோவில்கள் பக்கம் / Back to Temples</span>
        </Link>
        <EmptyState title="கோவில் கிடைக்கவில்லை / Temple not found" />
      </div>
    );
  }

  const handleSaveEntry = () => {
    const next = {};
    if (!eDate) next.date = 'தேதியைத் தேர்வு செய்யவும் / Select date';
    const num = Number(eAmount);
    if (!eAmount || Number.isNaN(num) || num <= 0) {
      next.amount = 'தொகையை எழுதவும் (0-க்கு மேல்) || Enter amount > 0';
    }
    if (!ePerson.trim()) {
      next.person =
        entryModal.type === 'income'
          ? 'யாரிடம் பெற்றது என எழுதவும் / Enter received from'
          : 'யாருக்கு கொடுத்தது என எழுதவும் / Enter paid to';
    }
    setEErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      templeId: id,
      festivalId: entryModal.festivalId || null,
      type: entryModal.item?.type || entryModal.type,
      date: eDate,
      amount: Math.round(num),
      person: ePerson.trim(),
      description: eDesc.trim(),
      photo: ePhoto,
    };

    const res =
      entryModal.mode === 'edit' && entryModal.item
        ? updateItem('templeEntries', entryModal.item.id, payload)
        : addItem('templeEntries', payload, 'tentry');

    if (res.ok) {
      setEntryModal({ open: false, mode: 'add', type: 'income', festivalId: null, item: null });
    } else {
      setESaveError(res.error);
    }
  };

  const handleSaveFestival = () => {
    const next = {};
    if (!fName.trim()) next.name = 'திருவிழா பெயரை எழுதவும் / Enter festival name';
    if (!fDate) next.date = 'தேதியைத் தேர்வு செய்யவும் / Select date';
    setFErrors(next);
    if (Object.keys(next).length > 0) return;

    const photos = [fPhoto1, fPhoto2].filter(Boolean);
    const payload = {
      templeId: id,
      name: fName.trim(),
      date: fDate,
      photos,
    };

    const res =
      festModal.mode === 'edit' && festModal.item
        ? updateItem('festivals', festModal.item.id, payload)
        : addItem('festivals', payload, 'fest');

    if (res.ok) {
      setFestModal({ open: false, mode: 'add', item: null });
    } else {
      setFSaveError(res.error);
    }
  };

  const renderEntryRow = (entry, festivalId = null) => (
    <div
      key={entry.id}
      className="p-4 rounded-xl bg-white border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              entry.type === 'income'
                ? 'bg-[#DCEFE0] text-[#15803D]'
                : 'bg-red-100 text-[#B91C1C]'
            }`}
          >
            {entry.type === 'income' ? 'வரவு / Income' : 'செலவு / Expense'}
          </span>
          <span className="text-sm font-semibold text-gray-600">
            {formatDate(entry.date)}
          </span>
        </div>
        <div className="text-base font-bold text-[#1F2937]">{entry.person}</div>
        {entry.description && <div className="text-base text-gray-600">{entry.description}</div>}
      </div>

      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
        <span
          className={`text-lg font-bold sm:mr-2 w-full sm:w-auto ${
            entry.type === 'income' ? 'text-[#15803D]' : 'text-[#B91C1C]'
          }`}
        >
          {formatSignedMoney(entry.amount, entry.type)}
        </span>

        {entry.photo && (
          <button
            type="button"
            onClick={() =>
              setViewer({
                open: true,
                src: entry.photo,
                title: `${t(entry.person)} – ${formatMoney(entry.amount)}`,
              })
            }
            className="flex-1 sm:flex-none min-h-[44px] px-3 py-1.5 rounded-xl border border-[#14532D] bg-[#DCEFE0]/50 text-[#14532D] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ImageIcon className="w-4 h-4" />
            <span>பில் / Bill</span>
          </button>
        )}

        {isAdmin && (
          <div className="grid grid-cols-2 sm:flex gap-2">
            <button
              type="button"
              onClick={() =>
                setEntryModal({
                  open: true,
                  mode: 'edit',
                  type: entry.type,
                  festivalId,
                  item: entry,
                })
              }
              className="min-h-[44px] px-3 py-1.5 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
              <span>திருத்து / Edit</span>
            </button>
            <button
              type="button"
              onClick={() => setDeleteEntryTarget(entry)}
              className="min-h-[44px] px-3 py-1.5 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>நீக்கு / Delete</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/app/temples"
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#14532D] bg-white text-[#14532D] font-bold inline-flex items-center gap-2 hover:bg-[#DCEFE0]"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>அனைத்து கோவில்கள் / All Temples</span>
        </Link>
      </div>

      {/* Temple Header Card */}
      <div className="bg-white rounded-xl shadow-sm border border-[#B8892B] overflow-hidden grid grid-cols-1 lg:grid-cols-3">
        <div className="h-52 lg:h-auto bg-[#DCEFE0]">
          <img
            src={resolveMedia(temple.photo || 'temple-amman')}
            alt={temple.name}
            className="w-full h-full object-cover cursor-pointer"
            onClick={() =>
              setViewer({ open: true, src: temple.photo || 'temple-amman', title: temple.name })
            }
          />
        </div>
        <div className="lg:col-span-2 p-5 space-y-4">
          <div className="inline-block bg-amber-100 text-[#1F2937] text-xs font-bold px-3 py-1 rounded-full">
            மாதிரி தகவல் / Sample text
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text={temple.name} /></h1>
          <p className="text-base text-gray-700 leading-relaxed">{temple.description}</p>
          <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#B8892B]/50 flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#14532D] shrink-0" />
            <span className="text-base font-bold text-[#1F2937]">
              பூஜை நேரம் / Pooja Timings: {temple.poojaTimings}
            </span>
          </div>
        </div>
      </div>

      {/* Temple's own accounts */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text="கோவில் வரவு செலவு / Temple Accounts" /></h2>
            <p className="text-base text-gray-600">
              கோவில் உண்டியல் & தினசரி பூஜை கணக்குகள் (திருவிழா கணக்கு கீழே தனியாக உள்ளது)
            </p>
          </div>
          {isAdmin && (
            <div className="grid grid-cols-2 sm:flex gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setEntryModal({ open: true, mode: 'add', type: 'income', festivalId: null, item: null })
                }
                className=" min-h-[44px] px-3 sm:px-4 py-2 rounded-xl bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <PlusCircle className="w-5 h-5" />
                <span>+ வரவு / Add Income</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setEntryModal({ open: true, mode: 'add', type: 'expense', festivalId: null, item: null })
                }
                className=" min-h-[44px] px-3 sm:px-4 py-2 rounded-xl bg-[#B91C1C] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <MinusCircle className="w-5 h-5" />
                <span>+ செலவு / Add Expense</span>
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          <DashboardCard
            titleTa="கோவில் வரவு"
            titleEn="Temple Income"
            value={`+ ${formatMoney(templeSummary.templeIncome)}`}
            icon={TrendingUp}
            tone="income"
          />
          <DashboardCard
            titleTa="கோவில் செலவு"
            titleEn="Temple Expense"
            value={`− ${formatMoney(templeSummary.templeExpense)}`}
            icon={TrendingDown}
            tone="expense"
          />
          <div className="col-span-2 sm:col-span-1 order-first sm:order-last">
            <DashboardCard
              titleTa="கோவில் இருப்பு"
              titleEn="Temple Balance"
              value={formatMoney(templeSummary.templeBalance)}
              icon={Wallet}
              tone="balance"
            />
          </div>
        </div>

        {templeOwnEntries.length === 0 ? (
          <EmptyState title="கோவில் கணக்கு பதிவுகள் இல்லை / No temple entries yet" />
        ) : (
          <div className="space-y-3">
            {templeOwnEntries.map((e) => renderEntryRow(e, null))}
          </div>
        )}
      </section>

      <div className="kolam-divider" />

      {/* Festivals section */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text="திருவிழாக்கள் & கணக்குகள் / Festivals & Accounts" /></h2>
            <p className="text-base text-gray-600">
              ஒவ்வொரு திருவிழாவின் வரவு, செலவு மற்றும் மீதம் தனியாகக் கணக்கிடப்படும்
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={() => setFestModal({ open: true, mode: 'add', item: null })}
              className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              <span>திருவிழா சேர் / Add Festival</span>
            </button>
          )}
        </div>

        {festivals.length === 0 ? (
          <EmptyState title="திருவிழாக்கள் இல்லை / No festivals added yet" />
        ) : (
          <div className="space-y-6">
            {festivals.map((fest) => {
              const fSum = calculateFestivalSummary(data.templeEntries, fest.id);
              const fEntries = [...(data.templeEntries || [])]
                .filter((e) => e.festivalId === fest.id)
                .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

              return (
                <div
                  key={fest.id}
                  className="bg-[#FBF7EC] rounded-xl border border-[#B8892B] p-4 space-y-5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B8892B]">
                        <Sparkles className="w-4 h-4" />
                        <span>திருவிழா / Festival</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text={fest.name} /></h3>
                      <div className="inline-flex items-center gap-1.5 text-base font-semibold text-gray-700 mt-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(fest.date)}</span>
                      </div>
                    </div>

                    {isAdmin && (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setEntryModal({
                              open: true,
                              mode: 'add',
                              type: 'income',
                              festivalId: fest.id,
                              item: null,
                            })
                          }
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#15803D] text-white font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <PlusCircle className="w-4 h-4" />
                          <span>+ வரவு / + Income</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setEntryModal({
                              open: true,
                              mode: 'add',
                              type: 'expense',
                              festivalId: fest.id,
                              item: null,
                            })
                          }
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#B91C1C] text-white font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <MinusCircle className="w-4 h-4" />
                          <span>+ செலவு / + Expense</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setFestModal({ open: true, mode: 'edit', item: fest })}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#14532D] text-[#14532D] font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                          <span>திருத்து / Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteFestTarget(fest)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>நீக்கு / Delete</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {fest.photos && fest.photos.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {fest.photos.map((p, idx) => (
                        <img
                          key={idx}
                          src={resolveMedia(p)}
                          alt={`${fest.name} ${idx + 1}`}
                          onClick={() =>
                            setViewer({ open: true, src: p, title: fest.name })
                          }
                          className="w-full h-48 object-cover rounded-xl border border-gray-200 cursor-pointer"
                        />
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-white border border-[#15803D]/30">
                      <div className="text-sm font-bold text-gray-600">மொத்த வரவு / Total Income</div>
                      <div className="text-xl font-bold text-[#15803D]">
                        + {formatMoney(fSum.totalIncome)}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-[#B91C1C]/30">
                      <div className="text-sm font-bold text-gray-600">மொத்த செலவு / Total Expense</div>
                      <div className="text-xl font-bold text-[#B91C1C]">
                        − {formatMoney(fSum.totalExpense)}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-[#DCEFE0] border border-[#14532D]">
                      <div className="text-sm font-bold text-[#14532D]">மீதம் / Remaining Balance</div>
                      <div className="text-xl font-bold text-[#14532D]">
                        {formatMoney(fSum.balance)}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {fEntries.length === 0 ? (
                      <p className="text-base text-gray-600">
                        இந்த திருவிழாவில் கணக்கு பதிவுகள் இல்லை / No entries for this festival yet.
                      </p>
                    ) : (
                      fEntries.map((e) => renderEntryRow(e, fest.id))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Temple/Festival Entry Form Modal */}
      <FormModal
        open={entryModal.open}
        title={
          entryModal.mode === 'edit'
            ? 'கணக்கு திருத்து / Edit Entry'
            : entryModal.type === 'income'
              ? 'வரவு சேர் / Add Income'
              : 'செலவு சேர் / Add Expense'
        }
        isDirty={Boolean(eAmount || ePerson || eDesc || ePhoto)}
        saveError={eSaveError}
        onSubmit={handleSaveEntry}
        onClose={() =>
          setEntryModal({ open: false, mode: 'add', type: 'income', festivalId: null, item: null })
        }
      >
        <FormField label="தேதி / Date" required error={eErrors.date} htmlFor="te-date">
          <input
            id="te-date"
            type="date"
            value={eDate}
            onChange={(e) => setEDate(e.target.value)}
            className={inputClass}
          />
        </FormField>

        <FormField label="தொகை (₹) || Amount (₹)" required error={eErrors.amount} htmlFor="te-amt">
          <input
            id="te-amt"
            type="number"
            min="1"
            step="1"
            value={eAmount}
            onChange={(e) => setEAmount(e.target.value)}
            placeholder="உதா: 2500 || e.g. 2500"
            className={inputClass}
          />
        </FormField>

        <FormField
          label={
            entryModal.type === 'income'
              ? 'பெற்றது (யாரிடம்) || Received From'
              : 'கொடுத்தது (யாருக்கு) || Paid To'
          }
          required
          error={eErrors.person}
          htmlFor="te-person"
        >
          <input
            id="te-person"
            type="text"
            value={ePerson}
            onChange={(e) => setEPerson(e.target.value)}
            placeholder="பெயர் / Name"
            className={inputClass}
          />
        </FormField>

        <FormField label="விவரம் / Description (விருப்பம் / Optional)" htmlFor="te-desc">
          <textarea
            id="te-desc"
            value={eDesc}
            onChange={(e) => setEDesc(e.target.value)}
            placeholder="விவரம் / Details"
            className={textareaClass}
          />
        </FormField>

        <FormField label="பில் / ரசீது படம் / Bill Photo (விருப்பம் / Optional)">
          <ImageUpload value={ePhoto} onChange={setEPhoto} label="படம் சேர் / Add Photo" />
        </FormField>
      </FormModal>

      {/* Festival Add/Edit Modal */}
      <FormModal
        open={festModal.open}
        title={festModal.mode === 'edit' ? 'திருவிழா திருத்து / Edit Festival' : 'புதிய திருவிழா / Add Festival'}
        isDirty={Boolean(fName || fPhoto1 || fPhoto2)}
        saveError={fSaveError}
        onSubmit={handleSaveFestival}
        onClose={() => setFestModal({ open: false, mode: 'add', item: null })}
      >
        <FormField label="திருவிழா பெயர் / Festival Name" required error={fErrors.name} htmlFor="f-name">
          <input
            id="f-name"
            type="text"
            value={fName}
            onChange={(e) => setFName(e.target.value)}
            placeholder="உதா: ஆடித் திருவிழா || e.g. Aadi Festival"
            className={inputClass}
          />
        </FormField>
        <FormField label="தேதி / Date" required error={fErrors.date} htmlFor="f-date">
          <input
            id="f-date"
            type="date"
            value={fDate}
            onChange={(e) => setFDate(e.target.value)}
            className={inputClass}
          />
        </FormField>
        <FormField label="படம் 1 / Photo 1 (விருப்பம் / Optional)">
          <ImageUpload value={fPhoto1} onChange={setFPhoto1} label="படம் சேர் / Add Photo" />
        </FormField>
        <FormField label="படம் 2 / Photo 2 (விருப்பம் / Optional)">
          <ImageUpload value={fPhoto2} onChange={setFPhoto2} label="படம் சேர் / Add Photo" />
        </FormField>
      </FormModal>

      <ImageViewer
        open={viewer.open}
        src={viewer.src}
        title={viewer.title}
        onClose={() => setViewer({ open: false, src: '', title: '' })}
      />

      <ConfirmDialog
        open={Boolean(deleteEntryTarget)}
        title="கணக்கு பதிவை நீக்கவா? / Delete Entry?"
        message={
          deleteEntryTarget
            ? `இந்த பதிவை நீக்கவா? ${formatMoney(deleteEntryTarget.amount)} – ${t(deleteEntryTarget.person)} || Delete this entry? ${formatMoney(deleteEntryTarget.amount)} – ${t(deleteEntryTarget.person)}`
            : ''
        }
        onConfirm={() => {
          if (deleteEntryTarget) {
            deleteItem('templeEntries', deleteEntryTarget.id);
            setDeleteEntryTarget(null);
          }
        }}
        onCancel={() => setDeleteEntryTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteFestTarget)}
        title="திருவிழாவை நீக்கவா? / Delete Festival?"
        message={
          deleteFestTarget
            ? `"${t(deleteFestTarget.name)}" திருவிழாவை நீக்கினால், அதன் அனைத்து வரவு செலவு கணக்குகளும் நீக்கப்படும். தொடரவா? || Deleting "${t(deleteFestTarget.name)}" will also delete all its accounts. Continue?`
            : ''
        }
        onConfirm={() => {
          if (deleteFestTarget) {
            deleteFestivalCascade(deleteFestTarget.id);
            setDeleteFestTarget(null);
          }
        }}
        onCancel={() => setDeleteFestTarget(null)}
      />
    </div>
  );
}
