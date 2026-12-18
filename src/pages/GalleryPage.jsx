import { useMemo, useState, useEffect } from 'react';
import { t } from '../i18n';
import { Images, MapPin, Plus, Pencil, Trash2, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import {
  PHOTO_CATEGORIES,
  getPhotoCategoryLabel,
  PLACE_TYPES,
  getPlaceTypeLabel,
} from '../data/options';
import { resolveMedia } from '../utils/media';
import FormModal from '../components/FormModal';
import FormField, { inputClass } from '../components/FormField';
import ImageUpload from '../components/ImageUpload';
import ImageViewer from '../components/ImageViewer';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import Bi from '../components/Bi';

export default function GalleryPage() {
  const { isAdmin } = useAuth();
  const { data, addItem, updateItem, deleteItem } = useData();

  const [tab, setTab] = useState('photos'); // 'photos' | 'map'
  const [catFilter, setCatFilter] = useState('all');
  const [viewer, setViewer] = useState({ open: false, src: '', title: '', subtitle: '' });

  // Photo modal
  const [photoModal, setPhotoModal] = useState({ open: false, mode: 'add', item: null });
  const [pTitle, setPTitle] = useState('');
  const [pCat, setPCat] = useState(PHOTO_CATEGORIES[0].value);
  const [pYear, setPYear] = useState(String(new Date().getFullYear()));
  const [pEvent, setPEvent] = useState('');
  const [pImage, setPImage] = useState('');
  const [pErrors, setPErrors] = useState({});
  const [pSaveError, setPSaveError] = useState('');
  const [deletePhotoTarget, setDeletePhotoTarget] = useState(null);

  // Place modal
  const [placeModal, setPlaceModal] = useState({ open: false, mode: 'add', item: null });
  const [plName, setPlName] = useState('');
  const [plType, setPlType] = useState(PLACE_TYPES[0].value);
  const [plPhoto, setPlPhoto] = useState('');
  const [plMapUrl, setPlMapUrl] = useState('');
  const [plErrors, setPlErrors] = useState({});
  const [plSaveError, setPlSaveError] = useState('');
  const [deletePlaceTarget, setDeletePlaceTarget] = useState(null);

  useEffect(() => {
    if (!photoModal.open) return;
    if (photoModal.item) {
      setPTitle(t(photoModal.item.title || ''));
      setPCat(photoModal.item.category || PHOTO_CATEGORIES[0].value);
      setPYear(String(photoModal.item.year || new Date().getFullYear()));
      setPEvent(photoModal.item.event || '');
      setPImage(photoModal.item.image || '');
    } else {
      setPTitle('');
      setPCat(PHOTO_CATEGORIES[0].value);
      setPYear(String(new Date().getFullYear()));
      setPEvent('');
      setPImage('');
    }
    setPErrors({});
    setPSaveError('');
  }, [photoModal]);

  useEffect(() => {
    if (!placeModal.open) return;
    if (placeModal.item) {
      setPlName(t(placeModal.item.name || ''));
      setPlType(placeModal.item.type || PLACE_TYPES[0].value);
      setPlPhoto(placeModal.item.photo || '');
      setPlMapUrl(placeModal.item.mapUrl || '');
    } else {
      setPlName('');
      setPlType(PLACE_TYPES[0].value);
      setPlPhoto('');
      setPlMapUrl('https://www.google.com/maps/search/?api=1&query=Veeran+Vayal+Tamil+Nadu');
    }
    setPlErrors({});
    setPlSaveError('');
  }, [placeModal]);

  const photosByYear = useMemo(() => {
    const filtered = (data.photos || []).filter(
      (p) => catFilter === 'all' || p.category === catFilter
    );
    const map = {};
    for (const p of filtered) {
      const yr = String(p.year || new Date().getFullYear());
      if (!map[yr]) map[yr] = [];
      map[yr].push(p);
    }
    return Object.entries(map).sort((a, b) => Number(b[0]) - Number(a[0]));
  }, [data.photos, catFilter]);

  const handleSavePhoto = () => {
    const next = {};
    if (!pImage) next.image = 'படத்தைத் தேர்வு செய்யவும் / Please add a photo';
    if (!pTitle.trim()) next.title = 'தலைப்பை எழுதவும் / Please enter photo title';
    if (!pYear || Number(pYear) < 1950) next.year = 'சரியான ஆண்டை எழுதவும் / Enter valid year';
    setPErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      title: pTitle.trim(),
      category: pCat,
      year: String(pYear).trim(),
      event: pEvent.trim(),
      image: pImage,
    };

    const res =
      photoModal.mode === 'edit' && photoModal.item
        ? updateItem('photos', photoModal.item.id, payload)
        : addItem('photos', payload, 'photo');

    if (res.ok) setPhotoModal({ open: false, mode: 'add', item: null });
    else setPSaveError(res.error);
  };

  const handleSavePlace = () => {
    const next = {};
    if (!plName.trim()) next.name = 'இடத்தின் பெயரை எழுதவும் / Enter place name';
    if (!plMapUrl.trim()) next.mapUrl = 'கூகுள் மேப் இணைப்பை எழுதவும் / Enter Google Maps link';
    setPlErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      name: plName.trim(),
      type: plType,
      photo: plPhoto || 'hero',
      mapUrl: plMapUrl.trim(),
    };

    const res =
      placeModal.mode === 'edit' && placeModal.item
        ? updateItem('places', placeModal.item.id, payload)
        : addItem('places', payload, 'place');

    if (res.ok) setPlaceModal({ open: false, mode: 'add', item: null });
    else setPlSaveError(res.error);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="படங்கள் & வரைபடம் / Gallery & Map" /></h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 leading-snug">
            மாதிரி படங்கள் • ஊர் முக்கிய இடங்கள் || Sample photos • Important village places
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() =>
              tab === 'photos'
                ? setPhotoModal({ open: true, mode: 'add', item: null })
                : setPlaceModal({ open: true, mode: 'add', item: null })
            }
            className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>
              {tab === 'photos' ? 'படம் சேர் / Add Photo' : 'இடம் சேர் / Add Place'}
            </span>
          </button>
        )}
      </div>

      {/* Two large tabs */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => setTab('photos')}
          className={`min-h-[50px] px-3 sm:px-4 py-2.5 rounded-xl font-bold text-base border-2 flex items-center justify-center gap-2 cursor-pointer ${
            tab === 'photos'
              ? 'bg-[#14532D] border-[#14532D] text-white shadow-sm'
              : 'bg-white border-gray-300 text-[#1F2937] hover:bg-[#DCEFE0]/50'
          }`}
        >
          <Images className="w-5 h-5 shrink-0" />
          <span>படங்கள் / Photos</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('map')}
          className={`min-h-[50px] px-3 sm:px-4 py-2.5 rounded-xl font-bold text-base border-2 flex items-center justify-center gap-2 cursor-pointer ${
            tab === 'map'
              ? 'bg-[#14532D] border-[#14532D] text-white shadow-sm'
              : 'bg-white border-gray-300 text-[#1F2937] hover:bg-[#DCEFE0]/50'
          }`}
        >
          <MapPin className="w-5 h-5 shrink-0" />
          <span>வரைபடம் / Map</span>
        </button>
      </div>

      {tab === 'photos' ? (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3">
            <div className="flex overflow-x-auto sm:flex-wrap gap-2 pb-1 no-scrollbar w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setCatFilter('all')}
                className={`shrink-0 min-h-[46px] px-4 py-2 rounded-full sm:rounded-xl font-bold border-2 cursor-pointer ${
                  catFilter === 'all'
                    ? 'bg-[#14532D] border-[#14532D] text-white'
                    : 'bg-white border-gray-300 text-[#1F2937]'
                }`}
              >
                அனைத்தும் / All
              </button>
              {PHOTO_CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setCatFilter(c.value)}
                  className={`shrink-0 min-h-[46px] px-4 py-2 rounded-full sm:rounded-xl font-bold border-2 cursor-pointer ${
                    catFilter === c.value
                      ? 'bg-[#14532D] border-[#14532D] text-white'
                      : 'bg-white border-gray-300 text-[#1F2937]'
                  }`}
                >
                  {c.ta} / {c.en}
                </button>
              ))}
            </div>
            <span className="bg-amber-100 text-[#1F2937] border border-[#B8892B] text-sm font-bold px-3 py-1 rounded-full">
              மாதிரி படங்கள் / Sample photos
            </span>
          </div>

          {photosByYear.length === 0 ? (
            <EmptyState title="படங்கள் இல்லை / No photos found" />
          ) : (
            photosByYear.map(([yr, items]) => (
              <section key={yr} className="space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-[#14532D] border-b-2 border-[#B8892B]/50 pb-2">
                  <Bi text={`ஆண்டு ${yr} / Year ${yr} (${items.length})`} />
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setViewer({
                            open: true,
                            src: item.image,
                            title: item.title,
                            subtitle: `${getPhotoCategoryLabel(item.category)} • ${item.year}${
                              item.event ? ` • ${item.event}` : ''
                            }`,
                          })
                        }
                        className="h-44 w-full bg-[#DCEFE0] overflow-hidden cursor-pointer block"
                      >
                        <img
                          src={resolveMedia(item.image)}
                          alt={item.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                      </button>

                      <div className="p-4 flex-1 flex flex-col space-y-2">
                        <span className="self-start text-xs font-bold bg-[#DCEFE0] text-[#14532D] px-2.5 py-0.5 rounded-full">
                          {getPhotoCategoryLabel(item.category)}
                        </span>
                        <h3 className="text-base font-bold text-[#1F2937]"><Bi text={item.title} /></h3>
                        {item.event && (
                          <p className="text-sm text-gray-600">{item.event}</p>
                        )}

                        {isAdmin && (
                          <div className="mt-auto pt-3 border-t border-gray-100 flex gap-2">
                            <button
                              type="button"
                              onClick={() => setPhotoModal({ open: true, mode: 'edit', item })}
                              className="flex-1 min-h-[44px] px-3 py-1.5 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                              <span>திருத்து / Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletePhotoTarget(item)}
                              className="flex-1 min-h-[44px] px-3 py-1.5 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span>நீக்கு / Delete</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {(data.places || []).length === 0 ? (
            <EmptyState title="இடங்கள் இல்லை / No places found" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.places.map((place) => (
                <div
                  key={place.id}
                  className="bg-white rounded-xl shadow-sm border border-[#DCEFE0] overflow-hidden flex flex-col"
                >
                  <div className="h-48 bg-[#DCEFE0]">
                    <img
                      src={resolveMedia(place.photo || 'hero')}
                      alt={place.name}
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={() =>
                        setViewer({
                          open: true,
                          src: place.photo || 'hero',
                          title: place.name,
                          subtitle: getPlaceTypeLabel(place.type),
                        })
                      }
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col space-y-3">
                    <span className="self-start text-xs font-bold bg-[#DCEFE0] text-[#14532D] px-2.5 py-1 rounded-full">
                      {getPlaceTypeLabel(place.type)}
                    </span>
                    <h2 className="text-lg font-bold text-[#1F2937]"><Bi text={place.name} /></h2>

                    <div className="mt-auto pt-2 space-y-2">
                      <a
                        href={place.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span>கூகுள் மேப்பில் திற / Open in Google Maps</span>
                      </a>

                      {isAdmin && (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setPlaceModal({ open: true, mode: 'edit', item: place })}
                            className="flex-1 min-h-[44px] px-3 py-1.5 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                            <span>திருத்து / Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletePlaceTarget(place)}
                            className="flex-1 min-h-[44px] px-3 py-1.5 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>நீக்கு / Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Photo Add/Edit Modal */}
      <FormModal
        open={photoModal.open}
        title={photoModal.mode === 'edit' ? 'படம் திருத்து / Edit Photo' : 'புதிய படம் சேர் / Add Photo'}
        isDirty={Boolean(pTitle || pEvent || pImage)}
        saveError={pSaveError}
        onSubmit={handleSavePhoto}
        onClose={() => setPhotoModal({ open: false, mode: 'add', item: null })}
      >
        <FormField label="படம் / Photo" required error={pErrors.image}>
          <ImageUpload value={pImage} onChange={setPImage} label="படம் சேர் / Add Photo" />
        </FormField>
        <FormField label="தலைப்பு / Title" required error={pErrors.title} htmlFor="p-title">
          <input
            id="p-title"
            type="text"
            value={pTitle}
            onChange={(e) => setPTitle(e.target.value)}
            placeholder="படத்தின் தலைப்பு / Title"
            className={inputClass}
          />
        </FormField>
        <FormField label="வகை / Type" required htmlFor="p-cat">
          <select
            id="p-cat"
            value={pCat}
            onChange={(e) => setPCat(e.target.value)}
            className={inputClass}
          >
            {PHOTO_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.ta} / {c.en}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="ஆண்டு / Year" required error={pErrors.year} htmlFor="p-year">
          <input
            id="p-year"
            type="number"
            value={pYear}
            onChange={(e) => setPYear(e.target.value)}
            className={inputClass}
          />
        </FormField>
        <FormField label="நிகழ்வு / Event (விருப்பம் / Optional)" htmlFor="p-event">
          <input
            id="p-event"
            type="text"
            value={pEvent}
            onChange={(e) => setPEvent(e.target.value)}
            placeholder="உதா: பொங்கல் விழா || e.g. Pongal Festival"
            className={inputClass}
          />
        </FormField>
      </FormModal>

      {/* Place Add/Edit Modal */}
      <FormModal
        open={placeModal.open}
        title={placeModal.mode === 'edit' ? 'இடம் திருத்து / Edit Place' : 'புதிய இடம் சேர் / Add Place'}
        isDirty={Boolean(plName || plPhoto)}
        saveError={plSaveError}
        onSubmit={handleSavePlace}
        onClose={() => setPlaceModal({ open: false, mode: 'add', item: null })}
      >
        <FormField label="இடத்தின் பெயர் / Place Name" required error={plErrors.name} htmlFor="pl-name">
          <input
            id="pl-name"
            type="text"
            value={plName}
            onChange={(e) => setPlName(e.target.value)}
            placeholder="உதா: ஊராட்சி பள்ளி || e.g. Village School"
            className={inputClass}
          />
        </FormField>
        <FormField label="வகை / Type" required htmlFor="pl-type">
          <select
            id="pl-type"
            value={plType}
            onChange={(e) => setPlType(e.target.value)}
            className={inputClass}
          >
            {PLACE_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.ta} / {t.en}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="கூகுள் மேப் இணைப்பு / Google Maps Link" required error={plErrors.mapUrl} htmlFor="pl-map">
          <input
            id="pl-map"
            type="url"
            value={plMapUrl}
            onChange={(e) => setPlMapUrl(e.target.value)}
            className={inputClass}
          />
        </FormField>
        <FormField label="படம் / Photo (விருப்பம் / Optional)">
          <ImageUpload value={plPhoto} onChange={setPlPhoto} label="படம் சேர் / Add Photo" />
        </FormField>
      </FormModal>

      <ImageViewer
        open={viewer.open}
        src={viewer.src}
        title={viewer.title}
        subtitle={viewer.subtitle}
        onClose={() => setViewer({ open: false, src: '', title: '', subtitle: '' })}
      />

      <ConfirmDialog
        open={Boolean(deletePhotoTarget)}
        title="படத்தை நீக்கவா? / Delete Photo?"
        message={deletePhotoTarget ? `இந்த படத்தை நீக்கவா? "${t(deletePhotoTarget.title)}" || Delete this photo? "${t(deletePhotoTarget.title)}"` : ''}
        onConfirm={() => {
          if (deletePhotoTarget) {
            deleteItem('photos', deletePhotoTarget.id);
            setDeletePhotoTarget(null);
          }
        }}
        onCancel={() => setDeletePhotoTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deletePlaceTarget)}
        title="இடத்தை நீக்கவா? / Delete Place?"
        message={deletePlaceTarget ? `இந்த இடத்தை நீக்கவா? "${t(deletePlaceTarget.name)}" || Delete this place? "${t(deletePlaceTarget.name)}"` : ''}
        onConfirm={() => {
          if (deletePlaceTarget) {
            deleteItem('places', deletePlaceTarget.id);
            setDeletePlaceTarget(null);
          }
        }}
        onCancel={() => setDeletePlaceTarget(null)}
      />
    </div>
  );
}
