import { useEffect, useMemo, useState } from 'react';
import { t } from '../i18n';
import {
  PlusCircle,
  MinusCircle,
  Wallet,
  TrendingUp,
  TrendingDown,
  Eye,
  Pencil,
  Trash2,
  Image as ImageIcon,
  Info,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { getCategoryLabel } from '../data/options';
import {
  calculateVillageSummary,
  getAvailableYears,
  getYearFromDate,
} from '../utils/calculations';
import { formatDate, formatMoney, formatSignedMoney } from '../utils/format';
import { resolveMedia } from '../utils/media';
import DashboardCard from '../components/DashboardCard';
import DataTable from '../components/DataTable';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import Modal from '../components/Modal';
import ImageViewer from '../components/ImageViewer';
import EntryFormModal from '../components/EntryFormModal';
import Bi from '../components/Bi';

export default function AccountsPage() {
  const { isAdmin } = useAuth();
  const { data, addItem, updateItem, deleteItem } = useData();

  const [search, setSearch] = useState('');
  const [yearFilter, setYearFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [visible, setVisible] = useState(15);
  useEffect(() => setVisible(15), [search, yearFilter, typeFilter]);

  const [formModal, setFormModal] = useState({ open: false, mode: 'add', type: 'income', entry: null });
  const [viewEntry, setViewEntry] = useState(null);
  const [viewImage, setViewImage] = useState({ open: false, src: '', title: '' });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const years = useMemo(() => getAvailableYears(data.entries, []), [data.entries]);

  const summary = useMemo(
    () =>
      calculateVillageSummary(
        data.entries,
        data.villageInfo.openingBalance,
        yearFilter
      ),
    [data.entries, data.villageInfo.openingBalance, yearFilter]
  );

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...(data.entries || [])]
      .filter((e) => {
        if (yearFilter !== 'all' && getYearFromDate(e.date) !== yearFilter) return false;
        if (typeFilter !== 'all' && e.type !== typeFilter) return false;
        if (q) {
          const catLabel = getCategoryLabel(e.category).toLowerCase();
          const hay = `${e.person || ''} ${e.description || ''} ${catLabel} ${e.amount || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''));
  }, [data.entries, yearFilter, typeFilter, search]);

  const handleSaveEntry = (payload) => {
    if (formModal.mode === 'edit' && formModal.entry) {
      const res = updateItem('entries', formModal.entry.id, payload);
      if (res.ok) setFormModal({ open: false, mode: 'add', type: 'income', entry: null });
      return res;
    }
    const res = addItem('entries', payload, 'entry');
    if (res.ok) setFormModal({ open: false, mode: 'add', type: 'income', entry: null });
    return res;
  };

  const columns = [
    {
      key: 'date',
      label: 'தேதி / Date',
      render: (row) => (
        <span className="whitespace-nowrap font-semibold">{formatDate(row.date)}</span>
      ),
    },
    {
      key: 'category',
      label: 'வகை / Category',
      render: (row) => (
        <div>
          <span
            className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full mb-1 ${
              row.type === 'income'
                ? 'bg-[#DCEFE0] text-[#15803D]'
                : 'bg-red-100 text-[#B91C1C]'
            }`}
          >
            {row.type === 'income' ? 'வரவு / Income' : 'செலவு / Expense'}
          </span>
          <div className="font-bold text-[#1F2937]">{getCategoryLabel(row.category)}</div>
        </div>
      ),
    },
    {
      key: 'person',
      label: 'நபர் / Person',
      render: (row) => (
        <div>
          <div className="font-semibold text-[#1F2937]">{row.person}</div>
          {row.description && (
            <div className="text-sm text-gray-600 mt-0.5 line-clamp-2">{row.description}</div>
          )}
        </div>
      ),
    },
    {
      key: 'amount',
      label: 'தொகை / Amount',
      render: (row) => (
        <span
          className={`whitespace-nowrap font-bold text-base ${
            row.type === 'income' ? 'text-[#15803D]' : 'text-[#B91C1C]'
          }`}
        >
          {formatSignedMoney(row.amount, row.type)}
        </span>
      ),
    },
    {
      key: 'photo',
      label: 'ரசீது படம் / Bill Photo',
      render: (row) =>
        row.photo ? (
          <button
            type="button"
            onClick={() =>
              setViewImage({
                open: true,
                src: row.photo,
                title: `${row.type === 'income' ? 'ரசீது / Receipt' : 'பில் / Bill'} – ${formatMoney(row.amount)}`,
              })
            }
            className="min-h-[40px] px-2.5 py-1 whitespace-nowrap rounded-xl border border-[#14532D] bg-[#DCEFE0]/50 hover:bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ImageIcon className="w-4 h-4" />
            <span>பார் / View</span>
          </button>
        ) : (
          <span className="text-sm text-gray-400">இல்லை / None</span>
        ),
    },
    {
      key: 'actions',
      label: 'செயல் / Actions',
      render: (row) => (
        <div className="flex flex-nowrap gap-1.5">
          <button
            type="button"
            onClick={() => setViewEntry(row)}
            className="min-h-[40px] px-2.5 py-1 whitespace-nowrap rounded-xl border border-gray-300 bg-white hover:bg-gray-100 text-[#1F2937] font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>பார் / View</span>
          </button>
          {isAdmin && (
            <>
              <button
                type="button"
                onClick={() =>
                  setFormModal({ open: true, mode: 'edit', type: row.type, entry: row })
                }
                className="min-h-[40px] px-2.5 py-1 whitespace-nowrap rounded-xl border border-[#14532D] bg-[#DCEFE0] hover:bg-[#14532D] hover:text-white text-[#14532D] font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
                <span>திருத்து / Edit</span>
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(row)}
                className="min-h-[40px] px-2.5 py-1 whitespace-nowrap rounded-xl border border-[#B91C1C] bg-red-50 hover:bg-[#B91C1C] hover:text-white text-[#B91C1C] font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>நீக்கு / Delete</span>
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="வரவு செலவு / Income & Expense" /></h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 leading-snug">
            ஊர் பொது வரவு செலவு கணக்குகள் • Village public accounts
          </p>
        </div>

        {isAdmin && (
          <div className="grid grid-cols-2 sm:flex gap-2.5">
            <button
              type="button"
              onClick={() =>
                setFormModal({ open: true, mode: 'add', type: 'income', entry: null })
              }
              className="min-h-[52px] px-3 sm:px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#14532D] text-white font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <PlusCircle className="w-5 h-5 shrink-0" />
              <Bi text="+ வரவு சேர் / Add Income" className="text-center sm:text-left sm:whitespace-nowrap" />
            </button>
            <button
              type="button"
              onClick={() =>
                setFormModal({ open: true, mode: 'add', type: 'expense', entry: null })
              }
              className="min-h-[52px] px-3 sm:px-5 py-2.5 rounded-xl bg-[#B91C1C] hover:bg-red-800 text-white font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <MinusCircle className="w-5 h-5 shrink-0" />
              <Bi text="+ செலவு சேர் / Add Expense" className="text-center sm:text-left sm:whitespace-nowrap" />
            </button>
          </div>
        )}
      </div>

      {/* Notice: records only */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-[#DCEFE0]/70 border border-[#14532D]/30 flex items-center gap-3">
        <Info className="w-5 h-5 text-[#14532D] shrink-0" />
        <p className="text-sm font-semibold text-[#14532D] leading-snug"><Bi text="இந்த இணையதளம் கணக்குகளைப் பதிவு செய்ய மட்டுமே. இதன் வழியாக பணம் வசூலிக்கவோ அனுப்பவோ முடியாது. / This website only records accounts. It does not collect or send money." /></p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <DashboardCard
          titleTa={yearFilter === 'all' ? 'ஆரம்ப இருப்பு' : `${yearFilter} ஆரம்ப இருப்பு`}
          titleEn="Opening Balance"
          value={formatMoney(summary.openingBalance)}
          icon={Wallet}
          tone="neutral"
        />
        <DashboardCard
          titleTa="தற்போதைய கையிருப்பு"
          titleEn="Current Balance"
          value={formatMoney(summary.closingBalance)}
          icon={Wallet}
          tone="balance"
        />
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
      </div>

      {/* Filters (only search, Year, All / Income / Expense) */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-3.5 items-end">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="பெயர், வகை, விவரம் / Name, category..."
          label="தேடு / Search"
        />

        <div className="space-y-1">
          <label htmlFor="accounts-year" className="block text-sm font-bold text-[#1F2937]">
            ஆண்டு / Year
          </label>
          <select
            id="accounts-year"
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="w-full min-h-[50px] px-4 py-2.5 rounded-xl border-2 border-gray-300 bg-white text-[#1F2937] text-base font-semibold focus:outline-none focus:border-[#14532D]"
          >
            <option value="all">அனைத்து ஆண்டுகள் / All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1 md:col-span-2">
          <span className="block text-sm font-bold text-[#1F2937]">
            வகை / Show
          </span>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'all', label: 'அனைத்தும் / All' },
              { id: 'income', label: 'வரவு / Income' },
              { id: 'expense', label: 'செலவு / Expense' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
                className={`min-h-[48px] px-2 sm:px-3 py-2 rounded-xl font-bold text-sm sm:text-base border-2 transition-colors cursor-pointer ${
                  typeFilter === tab.id
                    ? 'bg-[#14532D] border-[#14532D] text-white'
                    : 'bg-white border-gray-300 text-[#1F2937] hover:bg-[#DCEFE0]/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Entries List Header + Clear Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-base font-bold text-[#14532D]">
          <span>மொத்தம் {filteredEntries.length} பதிவுகள் || Showing {filteredEntries.length} entries</span>
        </div>
        {(search || yearFilter !== 'all' || typeFilter !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setYearFilter('all');
              setTypeFilter('all');
            }}
            className="min-h-[42px] px-3.5 py-1.5 rounded-xl border border-[#14532D] bg-[#DCEFE0] text-[#14532D] font-bold text-sm cursor-pointer hover:bg-[#14532D] hover:text-white"
          >
            வடிகட்டிகளை அழி / Clear filters
          </button>
        )}
      </div>

      {/* Entries List */}
      {filteredEntries.length === 0 ? (
        <EmptyState
          title="பதிவுகள் இல்லை / No entries found"
          description="தேடல் அல்லது ஆண்டு வடிகட்டியை மாற்றிப் பார்க்கவும் / Try changing your search or year filter."
        />
      ) : (
        <DataTable
          columns={columns}
          rows={filteredEntries.slice(0, visible)}
          renderMobileCard={(row) => (
            <div className="space-y-3" onClick={() => setViewEntry(row)}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span
                    className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      row.type === 'income'
                        ? 'bg-[#DCEFE0] text-[#15803D]'
                        : 'bg-red-100 text-[#B91C1C]'
                    }`}
                  >
                    {row.type === 'income' ? 'வரவு / Income' : 'செலவு / Expense'}
                  </span>
                  <div className="text-base font-bold text-[#1F2937] mt-1">
                    <Bi text={getCategoryLabel(row.category)} />
                  </div>
                </div>
                <div
                  className={`text-lg font-bold whitespace-nowrap ${
                    row.type === 'income' ? 'text-[#15803D]' : 'text-[#B91C1C]'
                  }`}
                >
                  {formatSignedMoney(row.amount, row.type)}
                </div>
              </div>

              <div className="space-y-0.5">
                <div className="text-base font-bold text-[#1F2937]"><Bi text={row.person} /></div>
                <div className="text-sm text-gray-600">
                  <Bi text={row.type === 'income' ? 'பெற்றது / Received' : 'கொடுத்தது / Paid'} /> • {formatDate(row.date)}
                </div>
                {row.description && (
                  <div className="text-sm text-gray-600 line-clamp-2"><Bi text={row.description} /></div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => setViewEntry(row)}
                  className="flex-1 basis-[calc(50%-0.25rem)] min-h-[48px] px-3 py-2 rounded-xl border border-gray-300 bg-white font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>பார் / View</span>
                </button>
                {row.photo && (
                  <button
                    type="button"
                    onClick={() =>
                      setViewImage({
                        open: true,
                        src: row.photo,
                        title: `${row.type === 'income' ? 'ரசீது / Receipt' : 'பில் / Bill'} – ${formatMoney(row.amount)}`,
                      })
                    }
                    className="flex-1 basis-[calc(50%-0.25rem)] min-h-[48px] px-3 py-2 rounded-xl border border-[#14532D] bg-[#DCEFE0]/50 text-[#14532D] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ImageIcon className="w-4 h-4" />
                    <span>பில் படம் / Bill</span>
                  </button>
                )}
                {isAdmin && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setFormModal({ open: true, mode: 'edit', type: row.type, entry: row })
                      }
                      className="flex-1 basis-[calc(50%-0.25rem)] min-h-[48px] px-3 py-2 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                      <span>திருத்து / Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(row)}
                      className="flex-1 basis-[calc(50%-0.25rem)] min-h-[48px] px-3 py-2 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>நீக்கு / Delete</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        />
      )}

      {filteredEntries.length > visible && (
        <button
          type="button"
          onClick={() => setVisible((v) => v + 15)}
          className="w-full min-h-[46px] px-5 py-3 rounded-xl border border-[#14532D] bg-white hover:bg-[#DCEFE0] text-[#14532D] font-bold cursor-pointer"
        >
          மேலும் காட்டு / Show more ({filteredEntries.length - visible})
        </button>
      )}

      {/* Add / Edit Entry Modal */}
      <EntryFormModal
        open={formModal.open}
        mode={formModal.mode}
        initialType={formModal.type}
        initialEntry={formModal.entry}
        onSave={handleSaveEntry}
        onClose={() =>
          setFormModal({ open: false, mode: 'add', type: 'income', entry: null })
        }
      />

      {/* View Entry Details Modal */}
      <Modal
        open={Boolean(viewEntry)}
        onClose={() => setViewEntry(null)}
        title={
          viewEntry?.type === 'income'
            ? 'வரவு விவரம் / Income Details'
            : 'செலவு விவரம் / Expense Details'
        }
      >
        {viewEntry && (
          <div className="space-y-4 text-base">
            <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#B8892B]/50 flex items-center justify-between gap-3">
              <span className="font-bold">தொகை / Amount</span>
              <span
                className={`text-xl font-bold ${
                  viewEntry.type === 'income' ? 'text-[#15803D]' : 'text-[#B91C1C]'
                }`}
              >
                {formatSignedMoney(viewEntry.amount, viewEntry.type)}
              </span>
            </div>
            <div>
              <span className="font-bold text-gray-600">தேதி / Date: </span>
              <span>{formatDate(viewEntry.date)}</span>
            </div>
            <div>
              <span className="font-bold text-gray-600">வகை / Category: </span>
              <span>{getCategoryLabel(viewEntry.category)}</span>
            </div>
            <div>
              <span className="font-bold text-gray-600">
                {viewEntry.type === 'income'
                  ? 'பெற்றது / Received From: '
                  : 'கொடுத்தது / Paid To: '}
              </span>
              <span>{viewEntry.person}</span>
            </div>
            {viewEntry.description && (
              <div>
                <span className="font-bold text-gray-600">விவரம் / Description: </span>
                <span>{viewEntry.description}</span>
              </div>
            )}
            {viewEntry.photo && (
              <div className="pt-2 space-y-2">
                <div className="font-bold text-gray-600">ரசீது படம் / Bill Photo:</div>
                <img
                  src={resolveMedia(viewEntry.photo)}
                  alt="ரசீது படம் / Bill"
                  onClick={() =>
                    setViewImage({
                      open: true,
                      src: viewEntry.photo,
                      title: `${getCategoryLabel(viewEntry.category)} – ${formatMoney(viewEntry.amount)}`,
                    })
                  }
                  className="w-full max-h-80 object-contain rounded-xl border border-gray-200 bg-[#FBF7EC] cursor-pointer"
                />
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Large Image Viewer */}
      <ImageViewer
        open={viewImage.open}
        src={viewImage.src}
        title={viewImage.title}
        onClose={() => setViewImage({ open: false, src: '', title: '' })}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="பதிவை நீக்கவா? / Delete Entry?"
        message={
          deleteTarget
            ? `இந்த பதிவை நீக்கவா? ${formatMoney(deleteTarget.amount)} – ${getCategoryLabel(deleteTarget.category)} (${t(deleteTarget.person)}) || Delete this entry? ${formatMoney(deleteTarget.amount)} – ${getCategoryLabel(deleteTarget.category)} (${t(deleteTarget.person)})`
            : ''
        }
        onConfirm={() => {
          if (deleteTarget) {
            deleteItem('entries', deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
