import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Sparkles,
  CalendarDays,
  Megaphone,
  MapPin,
  ExternalLink,
  Phone,
  ShieldCheck,
  Users,
  Camera,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { calculateVillageSummary } from '../utils/calculations';
import { formatDate, formatMoney, getTodayISO } from '../utils/format';
import { resolveMedia } from '../utils/media';
import { getNoticeTypeLabel, getPlaceTypeLabel, getPositionLabel, getPositionOrder } from '../data/options';
import { PHOTO_CREDITS } from '../data/photoCredits';
import DashboardCard from '../components/DashboardCard';
import ImageViewer from '../components/ImageViewer';
import Modal from '../components/Modal';
import Bi from '../components/Bi';

export default function LandingPage() {
  const { data } = useData();
  const today = getTodayISO();

  const [viewer, setViewer] = useState({ open: false, src: '', title: '' });
  const [creditsOpen, setCreditsOpen] = useState(false);

  // 3. Total Income, Total Expenses, Available Balance (matches Accounts page)
  const summary = useMemo(
    () => calculateVillageSummary(data.entries, data.villageInfo.openingBalance, 'all'),
    [data.entries, data.villageInfo.openingBalance]
  );

  // 4. Next festival and next meeting
  const nextFestival = useMemo(() => {
    return [...(data.festivals || [])]
      .filter((f) => (f.date || '') >= today)
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''))[0];
  }, [data.festivals, today]);

  const nextMeeting = useMemo(() => {
    return [...(data.meetings || [])]
      .filter((m) => (m.date || '') >= today)
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''))[0];
  }, [data.meetings, today]);

  // 5. Latest 3 notices
  const latestNotices = useMemo(() => {
    return [...(data.notices || [])]
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      .slice(0, 3);
  }, [data.notices]);

  // 7. Photos (6)
  const photos6 = useMemo(() => (data.photos || []).slice(0, 6), [data.photos]);

  // 8. Committee
  const committee = useMemo(() => {
    return [...(data.committee || [])].sort(
      (a, b) => getPositionOrder(a.position) - getPositionOrder(b.position)
    );
  }, [data.committee]);

  return (
    <div className="landing">
      {/* 2. Hero photo with village name and tagline */}
      <section className="relative bg-[#14532D] text-white overflow-hidden min-h-[380px] sm:min-h-[480px] flex items-end">
        <img
          src={resolveMedia('hero')}
          alt="வீரன் வயல் பசுமை வயல்வெளி / Paddy fields"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="relative z-10 w-full bg-gradient-to-t from-[#0B3A1E] via-[#0B3A1E]/75 to-transparent">
          <div className="max-w-7xl mx-auto w-full px-4 py-7 sm:py-12 space-y-3">
            <span className="inline-block bg-amber-100 text-[#1F2937] text-sm font-bold px-3 py-1 rounded-full">
              DEMO – மாதிரி தகவல் • Sample Village Portal
            </span>
            <h1 className="font-serif text-3xl sm:text-6xl font-bold text-white leading-tight drop-shadow-lg"><Bi text={data.villageInfo.name} /></h1>
            <p className="text-lg sm:text-2xl text-[#F3DFA2] font-serif font-semibold">
              {data.villageInfo.tagline}
            </p>
            <div className="pt-2 grid grid-cols-2 sm:flex gap-2.5">
              <Link
                to="/login/village"
                className="min-h-[50px] px-3 sm:px-6 py-2.5 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold inline-flex items-center justify-center gap-2 hover:bg-white"
              >
                <Users className="w-5 h-5 shrink-0" />
                <Bi text="ஊர் கணக்கு / Village View" className="text-center sm:text-left" />
              </Link>
              <Link
                to="/login/admin"
                className="min-h-[50px] px-3 sm:px-6 py-2.5 rounded-xl border border-[#B8892B] bg-[#14532D]/90 text-white font-bold inline-flex items-center justify-center gap-2 hover:bg-[#15803D]"
              >
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <Bi text="தலைவர் உள்நுழைவு / Admin Login" className="text-center sm:text-left" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="kolam-divider" />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
        {/* 3. Total Income, Total Expenses, Available Balance */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="ஊர் பொதுக் கணக்கு / Village Accounts Summary" /></h2>
            <span className="text-sm font-bold text-gray-600">
              (ஆரம்ப இருப்பு {formatMoney(data.villageInfo.openingBalance)} உட்பட / incl. opening balance {formatMoney(data.villageInfo.openingBalance)})
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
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
                titleEn="Available Balance"
                value={formatMoney(summary.closingBalance)}
                icon={Wallet}
                tone="balance"
              />
            </div>
          </div>
        </section>

        {/* 4. Next festival and next meeting */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-[#B8892B] space-y-2">
            <div className="flex items-center gap-2 text-[#B8892B] font-bold">
              <Sparkles className="w-5 h-5" />
              <span>அடுத்த திருவிழா / Next Festival</span>
            </div>
            {nextFestival ? (
              <>
                <h3 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text={nextFestival.name} /></h3>
                <p className="text-base font-semibold text-gray-700">
                  தேதி / Date: {formatDate(nextFestival.date)}
                </p>
              </>
            ) : (
              <p className="text-base text-gray-600">
                விரைவில் அறிவிக்கப்படும் / To be announced
              </p>
            )}
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-[#14532D] space-y-2">
            <div className="flex items-center gap-2 text-[#14532D] font-bold">
              <CalendarDays className="w-5 h-5" />
              <span>அடுத்த கூட்டம் / Next Meeting</span>
            </div>
            {nextMeeting ? (
              <>
                <h3 className="text-lg sm:text-xl font-bold text-[#14532D]"><Bi text={nextMeeting.name} /></h3>
                <p className="text-base font-semibold text-gray-700">
                  {formatDate(nextMeeting.date)} • <Bi text={nextMeeting.place} />
                </p>
              </>
            ) : (
              <p className="text-base text-gray-600">
                விரைவில் அறிவிக்கப்படும் / To be announced
              </p>
            )}
          </div>
        </section>

        {/* 5. Latest 3 notices */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="சமீபத்திய அறிவிப்புகள் / Latest Notices" /></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {latestNotices.map((n) => (
              <article
                key={n.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 border-t-4 border-t-[#14532D] space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 bg-[#DCEFE0] text-[#14532D] px-2.5 py-0.5 rounded-full">
                    <Megaphone className="w-3.5 h-3.5" />
                    {getNoticeTypeLabel(n.type)}
                  </span>
                  <span className="text-gray-600">{formatDate(n.date)}</span>
                </div>
                <h3 className="text-lg font-bold text-[#1F2937]"><Bi text={n.title} /></h3>
                <p className="text-base text-gray-700 line-clamp-3"><Bi text={n.description} /></p>
              </article>
            ))}
          </div>
        </section>

        {/* 6. Village introduction and history */}
        <section className="bg-white rounded-xl p-5 sm:p-6 shadow-sm border border-[#DCEFE0] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="ஊர் அறிமுகம் & வரலாறு / Introduction & History" /></h2>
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

        {/* 7. Photos (6) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="படங்கள் / Sample Photos" /></h2>
            <span className="bg-amber-100 text-[#1F2937] text-xs font-bold px-3 py-1 rounded-full">
              மாதிரி படங்கள் / Sample photos
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {photos6.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setViewer({ open: true, src: p.image, title: p.title })}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 text-left cursor-pointer group"
              >
                <div className="h-44 overflow-hidden bg-[#DCEFE0]">
                  <img
                    src={resolveMedia(p.image)}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4 font-bold text-base text-[#1F2937]">{p.title}</div>
              </button>
            ))}
          </div>
        </section>

        {/* 8. Committee */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="ஊர் நிர்வாகிகள் / Village Committee" /></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {committee.map((m) => (
              <div
                key={m.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 flex items-center gap-3.5"
              >
                <img
                  src={resolveMedia(m.photo || 'avatar-1')}
                  alt={m.name}
                  className="w-16 h-16 rounded-xl object-cover border border-[#B8892B] shrink-0 bg-[#FBF7EC]"
                />
                <div className="min-w-0">
                  <span className="inline-block text-xs font-bold bg-[#DCEFE0] text-[#14532D] px-2 py-0.5 rounded-full">
                    {getPositionLabel(m.position)}
                  </span>
                  <div className="font-bold text-base text-[#1F2937] truncate mt-0.5">
                    {m.name}
                  </div>
                  <a
                    href={`tel:${(m.phone || '').replace(/\s+/g, '')}`}
                    className="text-sm text-[#14532D] font-semibold inline-flex items-center gap-1.5 min-h-[36px] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>{m.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Important places, with map link */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="ஊர் முக்கிய இடங்கள் / Important Places" /></h2>
            <a
              href={data.villageInfo.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold inline-flex items-center justify-center gap-2"
            >
              <MapPin className="w-5 h-5" />
              <span>கூகுள் மேப்பில் ஊரைப் பார் / View Village Map</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(data.places || []).map((place) => (
              <div
                key={place.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 flex flex-col"
              >
                <div className="h-44 bg-[#DCEFE0]">
                  <img
                    src={resolveMedia(place.photo || 'hero')}
                    alt={place.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col space-y-2">
                  <span className="self-start text-xs font-bold bg-[#DCEFE0] text-[#14532D] px-2.5 py-0.5 rounded-full">
                    {getPlaceTypeLabel(place.type)}
                  </span>
                  <h3 className="text-lg font-bold text-[#1F2937]"><Bi text={place.name} /></h3>
                  <a
                    href={place.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto min-h-[44px] px-4 py-2 rounded-xl border border-[#14532D] text-[#14532D] hover:bg-[#DCEFE0] font-bold flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>கூகுள் மேப்பில் திற / Open in Google Maps</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 10. Footer */}
      <footer className="bg-[#14532D] text-white border-t-4 border-[#B8892B] mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-lg font-bold">
              வீரன் வயல் • நம்ம ஊர் – நம்ம பெருமை || Veeran Vayal • Our Village – Our Pride
            </div>
            <p className="text-sm text-[#DCEFE0]">
              DEMO – மாதிரி தகவல்: இது மாதிரி தகவல்களுடன் இயங்கும் இணையதளம். உண்மையான ஊர் தகவல்கள் அல்ல. || DEMO – Sample data: this website runs on sample information. These are not real village details.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCreditsOpen(true)}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#DCEFE0] text-[#14532D] hover:bg-white font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Camera className="w-5 h-5" />
            <span>பட உரிமம் / Photo Credits</span>
          </button>
        </div>
      </footer>

      <ImageViewer
        open={viewer.open}
        src={viewer.src}
        title={viewer.title}
        onClose={() => setViewer({ open: false, src: '', title: '' })}
      />

      <Modal
        open={creditsOpen}
        onClose={() => setCreditsOpen(false)}
        title="பட உரிமம் / Photo Credits"
        subtitle="Wikimedia Commons & Demo Assets Attribution"
        maxWidth="max-w-4xl"
      >
        <div className="space-y-4">
          <p className="text-base text-gray-700">
            இணையதளத்தில் பயன்படுத்தப்பட்டுள்ள மாதிரி புகைப்படங்களின் உரிம விவரங்கள்:
          </p>
          <div className="hidden md:block overflow-x-auto border border-gray-200 rounded-xl">
            <table className="w-full text-left border-collapse text-sm sm:text-base">
              <thead>
                <tr className="bg-[#DCEFE0] text-[#14532D]">
                  <th className="px-3 py-2.5 font-bold">File</th>
                  <th className="px-3 py-2.5 font-bold">Title</th>
                  <th className="px-3 py-2.5 font-bold">Author</th>
                  <th className="px-3 py-2.5 font-bold">Licence</th>
                  <th className="px-3 py-2.5 font-bold">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {PHOTO_CREDITS.map((c) => (
                  <tr key={c.file}>
                    <td className="px-3 py-2.5 font-mono text-sm">{c.file}</td>
                    <td className="px-3 py-2.5">{c.title}</td>
                    <td className="px-3 py-2.5">{c.author}</td>
                    <td className="px-3 py-2.5">
                      {c.licenceLink ? (
                        <a
                          href={c.licenceLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#14532D] underline font-semibold"
                        >
                          {c.licence}
                        </a>
                      ) : (
                        c.licence
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      {c.sourcePage ? (
                        <a
                          href={c.sourcePage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#14532D] underline font-semibold"
                        >
                          View Source
                        </a>
                      ) : (
                        'Local Illustration'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="md:hidden space-y-3">
            {PHOTO_CREDITS.map((c) => (
              <div key={c.file} className="p-3.5 rounded-xl bg-[#FBF7EC] border border-gray-200 space-y-1 text-base">
                <div className="font-mono text-sm font-bold text-[#14532D]">{c.file}</div>
                <div className="font-bold text-[#1F2937]">{c.title}</div>
                <div className="text-sm text-gray-700">Author: {c.author}</div>
                <div className="flex flex-wrap gap-3 text-sm pt-1">
                  {c.licenceLink ? (
                    <a
                      href={c.licenceLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#14532D] underline font-semibold"
                    >
                      Licence: {c.licence}
                    </a>
                  ) : (
                    <span>Licence: {c.licence}</span>
                  )}
                  {c.sourcePage && (
                    <a
                      href={c.sourcePage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#14532D] underline font-semibold"
                    >
                      View Source
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
