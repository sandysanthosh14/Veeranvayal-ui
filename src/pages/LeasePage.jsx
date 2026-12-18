import { useMemo, useState, useEffect } from 'react';
import { t } from '../i18n';
import {
  FileText,
  Plus,
  Pencil,
  Trash2,
  Eye,
  Calendar,
  User,
  Info,
  History,
  Image as ImageIcon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { calculateLeasePending, isLeaseActive } from '../utils/calculations';
import { formatDate, formatMoney, getTodayISO } from '../utils/format';
import { resolveMedia } from '../utils/media';
import FormModal from '../components/FormModal';
import FormField, { inputClass } from '../components/FormField';
import ImageUpload from '../components/ImageUpload';
import ImageViewer from '../components/ImageViewer';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import Bi from '../components/Bi';

export default function LeasePage() {
  const { isAdmin } = useAuth();
  const { data, addItem, updateItem, deleteItem } = useData();
  const today = getTodayISO();

  const [modal, setModal] = useState({ open: false, mode: 'add', item: null });
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [viewer, setViewer] = useState({ open: false, src: '', title: '' });

  // Form fields
  const [propertyName, setPropertyName] = useState('');
  const [person, setPerson] = useState('');
  const [leaseAmount, setLeaseAmount] = useState('');
  const [paidAmount, setPaidAmount] = useState('');
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState('');
  const [photo, setPhoto] = useState('');
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!modal.open) return;
    if (modal.item) {
      setPropertyName(t(modal.item.propertyName || ''));
      setPerson(t(modal.item.person || ''));
      setLeaseAmount(String(modal.item.leaseAmount || ''));
      setPaidAmount(String(modal.item.paidAmount ?? '0'));
      setStartDate(modal.item.startDate || today);
      setEndDate(modal.item.endDate || '');
      setPhoto(modal.item.photo || '');
    } else {
      setPropertyName('');
      setPerson('');
      setLeaseAmount('');
      setPaidAmount('0');
      setStartDate(today);
      setEndDate('');
      setPhoto('');
    }
    setErrors({});
    setSaveError('');
  }, [modal, today]);

  // Group leases by propertyName, latest lease shown as the property card
  const propertyGroups = useMemo(() => {
    const map = {};
    for (const l of data.leases || []) {
      const key = (l.propertyName || '').trim();
      if (!map[key]) map[key] = [];
      map[key].push(l);
    }
    return Object.entries(map).map(([propName, list]) => {
      const sorted = [...list].sort((a, b) =>
        (b.endDate || '').localeCompare(a.endDate || '')
      );
      return {
        propertyName: propName,
        current: sorted[0],
        history: sorted,
      };
    });
  }, [data.leases]);

  const activeGroup = useMemo(() => {
    if (!selectedProperty) return null;
    return propertyGroups.find((g) => g.propertyName === selectedProperty) || null;
  }, [propertyGroups, selectedProperty]);

  const isDirty = modal.item
    ? propertyName !== (t(modal.item.propertyName || '')) ||
      person !== (t(modal.item.person || '')) ||
      String(leaseAmount) !== String(modal.item.leaseAmount || '') ||
      String(paidAmount) !== String(modal.item.paidAmount ?? '') ||
      startDate !== (modal.item.startDate || '') ||
      endDate !== (modal.item.endDate || '') ||
      photo !== (modal.item.photo || '')
    : Boolean(propertyName || person || leaseAmount || endDate || photo);

  const computedPreviewPending = Math.max(
    0,
    (Number(leaseAmount) || 0) - Math.max(0, Number(paidAmount) || 0)
  );

  const handleSubmit = () => {
    const next = {};
    if (!propertyName.trim()) {
      next.propertyName = 'சொத்து பெயரை எழுதவும் / Please enter property name';
    }
    if (!person.trim()) {
      next.person = 'குத்தகை எடுத்தவர் பெயரை எழுதவும் / Please enter lessee name';
    }
    const lAmt = Number(leaseAmount);
    const pAmt = Number(paidAmount || 0);
    if (!leaseAmount || Number.isNaN(lAmt) || lAmt <= 0) {
      next.leaseAmount = 'குத்தகைத் தொகையை எழுதவும் (0-க்கு மேல்) / Enter lease amount > 0';
    }
    if (Number.isNaN(pAmt) || pAmt < 0) {
      next.paidAmount = 'செலுத்திய தொகை தவறு / Invalid paid amount';
    } else if (lAmt > 0 && pAmt > lAmt) {
      next.paidAmount =
        'செலுத்திய தொகை குத்தகைத் தொகையை விட அதிகமாக இருக்கக்கூடாது / Paid cannot exceed lease amount';
    }
    if (!startDate) next.startDate = 'தொடங்கும் தேதியைத் தேர்வு செய்யவும் / Select start date';
    if (!endDate) {
      next.endDate = 'முடியும் தேதியைத் தேர்வு செய்யவும் / Select end date';
    } else if (startDate && endDate <= startDate) {
      next.endDate =
        'முடியும் தேதி தொடங்கும் தேதிக்குப் பிறகு இருக்க வேண்டும் / End date must be after start date';
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      propertyName: propertyName.trim(),
      person: person.trim(),
      leaseAmount: Math.round(lAmt),
      paidAmount: Math.round(pAmt),
      startDate,
      endDate,
      photo,
    };

    const res =
      modal.mode === 'edit' && modal.item
        ? updateItem('leases', modal.item.id, payload)
        : addItem('leases', payload, 'lease');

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
          <h1 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="குத்தகை / Village Leases" /></h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 leading-snug">
            குளம், கடைகள் மற்றும் பொது நில குத்தகை விவரங்கள் • Property lease records
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setModal({ open: true, mode: 'add', item: null })}
            className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>புதிதாக சேர் / Add Lease</span>
          </button>
        )}
      </div>

      {propertyGroups.length === 0 ? (
        <EmptyState title="குத்தகை பதிவுகள் இல்லை / No lease records" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {propertyGroups.map((group) => {
            const lease = group.current;
            const active = isLeaseActive(lease, today);
            const pending = calculateLeasePending(lease);

            return (
              <div
                key={group.propertyName}
                className="bg-white rounded-xl shadow-sm border border-[#DCEFE0] p-4 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-600">
                      <FileText className="w-4 h-4 text-[#14532D]" />
                      <span>சொத்து / Property</span>
                    </span>
                    <span
                      className={`text-sm font-bold px-3 py-1 rounded-full ${
                        active
                          ? 'bg-[#DCEFE0] text-[#15803D]'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {active ? 'நடைமுறையில் / Active' : 'முடிந்தது / Ended'}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text={group.propertyName} /></h2>

                  <div className="space-y-1 text-base text-gray-700">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#B8892B] shrink-0" />
                      <span>
                        <span className="font-bold">குத்தகைதாரர் / Lessee:</span> {lease.person}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#B8892B] shrink-0" />
                      <span>
                        {formatDate(lease.startDate)} – {formatDate(lease.endDate)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                    <div className="p-3 rounded-xl bg-[#FBF7EC] border border-[#B8892B]/40 flex sm:block items-center justify-between">
                      <div className="text-sm sm:text-xs font-bold text-gray-600">மொத்தம் / Total</div>
                      <div className="text-base font-bold text-[#1F2937]">
                        {formatMoney(lease.leaseAmount)}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#DCEFE0]/60 border border-[#15803D]/30 flex sm:block items-center justify-between">
                      <div className="text-sm sm:text-xs font-bold text-[#15803D]">செலுத்தியது / Paid</div>
                      <div className="text-base font-bold text-[#15803D]">
                        {formatMoney(lease.paidAmount)}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-red-50 border border-[#B91C1C]/30 flex sm:block items-center justify-between">
                      <div className="text-sm sm:text-xs font-bold text-[#B91C1C]">பாக்கி / Pending</div>
                      <div className="text-base font-bold text-[#B91C1C]">
                        {formatMoney(pending)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProperty(group.propertyName)}
                    className="w-full sm:flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Eye className="w-5 h-5" />
                    <span>
                      விவரம் & வரலாறு / Details ({group.history.length})
                    </span>
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => setModal({ open: true, mode: 'edit', item: lease })}
                      className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-1.5 hover:bg-[#14532D] hover:text-white cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                      <span>திருத்து / Edit</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Property Details + History Modal */}
      <Modal
        open={Boolean(activeGroup)}
        onClose={() => setSelectedProperty(null)}
        title={activeGroup ? `${t(activeGroup.propertyName)} – குத்தகை விவரம் / Lease History` : ''}
        maxWidth="max-w-3xl"
      >
        {activeGroup && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-base font-bold text-[#14532D]">
              <History className="w-5 h-5" />
              <span>அனைத்து குத்தகை பதிவுகள் / All Leases ({activeGroup.history.length})</span>
            </div>

            {activeGroup.history.map((item, idx) => {
              const active = isLeaseActive(item, today);
              const pending = calculateLeasePending(item);
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border space-y-3 ${
                    idx === 0
                      ? 'bg-[#FBF7EC] border-[#14532D]'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-base text-[#1F2937]">
                      {item.person}
                    </span>
                    <span
                      className={`text-sm font-bold px-3 py-0.5 rounded-full ${
                        active
                          ? 'bg-[#DCEFE0] text-[#15803D]'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {active ? 'நடைமுறையில் / Active' : 'முடிந்தது / Ended'}
                    </span>
                  </div>

                  <div className="text-base text-gray-700">
                    காலம் / Period: <span className="font-semibold">{formatDate(item.startDate)} – {formatDate(item.endDate)}</span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-base font-bold">
                    <span>குத்தகை / Lease: {formatMoney(item.leaseAmount)}</span>
                    <span className="text-[#15803D]">செலுத்தியது / Paid: {formatMoney(item.paidAmount)}</span>
                    <span className="text-[#B91C1C]">பாக்கி / Pending: {formatMoney(pending)}</span>
                  </div>

                  {item.photo && (
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setViewer({
                            open: true,
                            src: item.photo,
                            title: `${t(item.propertyName)} – ஒப்பந்தம் / Agreement`,
                          })
                        }
                        className="min-h-[44px] px-4 py-1.5 rounded-xl border border-[#14532D] bg-white hover:bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center gap-2 cursor-pointer"
                      >
                        <ImageIcon className="w-4 h-4" />
                        <span>ஒப்பந்த படம் பார் / View Agreement</span>
                      </button>
                      <img
                        src={resolveMedia(item.photo)}
                        alt="ஒப்பந்த படம் / Agreement"
                        onClick={() =>
                          setViewer({
                            open: true,
                            src: item.photo,
                            title: `${t(item.propertyName)} – ஒப்பந்தம் / Agreement`,
                          })
                        }
                        className="mt-2 max-h-48 rounded-lg border border-gray-200 object-contain cursor-pointer bg-white"
                      />
                    </div>
                  )}

                  {isAdmin && (
                    <div className="pt-2 border-t border-gray-200 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProperty(null);
                          setModal({ open: true, mode: 'edit', item });
                        }}
                        className="min-h-[44px] px-4 py-1.5 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center gap-1.5 hover:bg-[#14532D] hover:text-white cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                        <span>திருத்து / Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="min-h-[44px] px-4 py-1.5 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold inline-flex items-center gap-1.5 hover:bg-[#B91C1C] hover:text-white cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>நீக்கு / Delete</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Modal>

      {/* Add / Edit Lease Modal */}
      <FormModal
        open={modal.open}
        title={modal.mode === 'edit' ? 'குத்தகை திருத்து / Edit Lease' : 'புதிய குத்தகை சேர் / Add Lease'}
        isDirty={isDirty}
        saveError={saveError}
        onSubmit={handleSubmit}
        onClose={() => setModal({ open: false, mode: 'add', item: null })}
      >
        <div className="p-3.5 rounded-xl bg-amber-50 border border-[#B8892B] flex items-start gap-2.5 text-base text-[#1F2937]">
          <Info className="w-5 h-5 text-[#B8892B] shrink-0 mt-0.5" />
          <span>
            பணம் வந்ததும் வரவு பக்கத்திலும் சேர்க்கவும் / Also add this in Income when payment is received.
          </span>
        </div>

        <FormField
          label="சொத்து பெயர் / Property Name"
          required
          error={errors.propertyName}
          htmlFor="lease-prop"
        >
          <input
            id="lease-prop"
            type="text"
            value={propertyName}
            onChange={(e) => setPropertyName(e.target.value)}
            placeholder="உதா: பெரிய குளம் / Big Pond"
            className={inputClass}
          />
        </FormField>

        <FormField
          label="குத்தகை எடுத்தவர் பெயர் / Person Who Took Lease"
          required
          error={errors.person}
          htmlFor="lease-person"
        >
          <input
            id="lease-person"
            type="text"
            value={person}
            onChange={(e) => setPerson(e.target.value)}
            placeholder="பெயர் / Name"
            className={inputClass}
          />
        </FormField>

        <FormField
          label="குத்தகைத் தொகை (₹) / Lease Amount (₹)"
          required
          error={errors.leaseAmount}
          htmlFor="lease-amt"
        >
          <input
            id="lease-amt"
            type="number"
            min="1"
            step="1"
            value={leaseAmount}
            onChange={(e) => setLeaseAmount(e.target.value)}
            placeholder="உதா: 45000"
            className={inputClass}
          />
        </FormField>

        <FormField
          label="செலுத்திய தொகை (₹) / Paid Amount (₹)"
          error={errors.paidAmount}
          htmlFor="lease-paid"
        >
          <input
            id="lease-paid"
            type="number"
            min="0"
            step="1"
            value={paidAmount}
            onChange={(e) => setPaidAmount(e.target.value)}
            placeholder="0"
            className={inputClass}
          />
        </FormField>

        <div className="p-3.5 rounded-xl bg-[#DCEFE0]/70 border border-[#14532D]/30 flex items-center justify-between">
          <span className="font-bold text-[#14532D]">
            பாக்கித் தொகை (தானாக கணக்கிடப்படும்) / Pending Amount:
          </span>
          <span className="text-lg font-bold text-[#B91C1C]">
            {formatMoney(computedPreviewPending)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="தொடங்கும் தேதி / Start Date" required error={errors.startDate} htmlFor="lease-start">
            <input
              id="lease-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={inputClass}
            />
          </FormField>
          <FormField label="முடியும் தேதி / End Date" required error={errors.endDate} htmlFor="lease-end">
            <input
              id="lease-end"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={inputClass}
            />
          </FormField>
        </div>

        <FormField label="ஒப்பந்த படம் / Agreement Photo (விருப்பம் / Optional)">
          <ImageUpload value={photo} onChange={setPhoto} label="படம் சேர் / Add Photo" />
        </FormField>
      </FormModal>

      <ImageViewer
        open={viewer.open}
        src={viewer.src}
        title={viewer.title}
        onClose={() => setViewer({ open: false, src: '', title: '' })}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="குத்தகை பதிவை நீக்கவா? / Delete Lease?"
        message={
          deleteTarget
            ? `இந்த குத்தகை பதிவை நீக்கவா? ${t(deleteTarget.propertyName)} – ${t(deleteTarget.person)} (${formatMoney(deleteTarget.leaseAmount)}) || Delete this lease? ${t(deleteTarget.propertyName)} – ${t(deleteTarget.person)} (${formatMoney(deleteTarget.leaseAmount)})`
            : ''
        }
        onConfirm={() => {
          if (deleteTarget) {
            deleteItem('leases', deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
