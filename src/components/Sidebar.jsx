import { NavLink, Link } from 'react-router-dom';
import {
  Home,
  Users,
  IndianRupee,
  FileText,
  Landmark,
  CalendarDays,
  Images,
  Megaphone,
  BarChart3,
  LogOut,
  X,
  ExternalLink,
} from 'lucide-react';
import logoUrl from '../assets/logo.svg';
import TextSizeToggle from './TextSizeToggle';
import { useLang } from '../i18n/LangContext';
import { useAuth } from '../context/AuthContext';

export const MODULE_LINKS = [
  { to: '/app/home', icon: Home, ta: 'முகப்பு', en: 'Home' },
  { to: '/app/committee', icon: Users, ta: 'நிர்வாகிகள்', en: 'Committee' },
  { to: '/app/accounts', icon: IndianRupee, ta: 'வரவு செலவு', en: 'Income & Expense' },
  { to: '/app/lease', icon: FileText, ta: 'குத்தகை', en: 'Lease' },
  { to: '/app/temples', icon: Landmark, ta: 'கோவில் & திருவிழா', en: 'Temple & Festival' },
  { to: '/app/meetings', icon: CalendarDays, ta: 'கூட்டங்கள்', en: 'Meetings' },
  { to: '/app/gallery', icon: Images, ta: 'படங்கள் & வரைபடம்', en: 'Gallery & Map' },
  { to: '/app/notices', icon: Megaphone, ta: 'அறிவிப்புகள்', en: 'Notice Board' },
  { to: '/app/reports', icon: BarChart3, ta: 'அறிக்கைகள்', en: 'Reports' },
];

export default function Sidebar({ open, onClose }) {
  const { isAdmin, logout } = useAuth();
  const { lang } = useLang();

  const navContent = (
    <div className="flex flex-col h-full bg-[#14532D] text-white">
      <div className="px-3 py-2.5 border-b border-white/15 flex items-center justify-between gap-2">
        <Link to="/" onClick={onClose} className="flex items-center gap-2.5 min-w-0">
          <img
            src={logoUrl}
            alt="வீரன் வயல் சின்னம் / Logo"
            className="w-10 h-10 rounded-full bg-[#FBF7EC] p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <div className="font-bold text-base leading-tight truncate">வீரன் வயல் / Veeran Vayal</div>
            <div className="text-xs text-[#DCEFE0] truncate">நம்ம ஊர் – நம்ம பெருமை / Our Village – Our Pride</div>
          </div>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="மூடு / Close"
            data-tour="drawer-close"
            className="lg:hidden w-10 h-10 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="px-3 py-2 bg-black/15 border-b border-white/15 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="inline-block bg-amber-100 text-[#1F2937] text-xs font-bold px-2.5 py-0.5 rounded-full">
          DEMO – மாதிரி / Demo
        </span>
        <span className="text-sm text-[#DCEFE0] font-semibold">
          {isAdmin ? 'தலைவர் – முழு அனுமதி / Admin – Full access' : 'ஊர் மக்கள் – பார்வை மட்டும் / Villager – View only'}
        </span>
      </div>

      <nav data-tour="nav" className="flex-1 overflow-y-auto p-2.5 space-y-1" aria-label="Module Navigation">
        {MODULE_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `min-h-[50px] px-3.5 py-2 rounded-xl flex items-center gap-3 transition-colors ${
                  isActive
                    ? 'bg-[#DCEFE0] text-[#14532D] font-bold shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <div className="leading-snug min-w-0">
                <div className="text-base font-semibold truncate">{lang === 'ta' ? item.ta : item.en}</div>
              </div>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/15 space-y-2">
        <div data-tour="textsize"><TextSizeToggle className="justify-between px-1 pb-1" /></div>
        <div className="grid grid-cols-1 gap-1.5">
        <Link
          to="/"
          onClick={onClose}
          className="min-h-[46px] px-3 py-1.5 rounded-xl border border-white/30 text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors text-center leading-tight"
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          <span className="text-sm whitespace-nowrap">பொதுப் பக்கம் / Public page</span>
        </Link>
        <button
          type="button"
          onClick={() => {
            if (onClose) onClose();
            logout();
          }}
          data-tour="logout"
          className="min-h-[46px] px-3 py-1.5 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span className="text-sm whitespace-nowrap">வெளியேறு / Logout</span>
        </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="no-print hidden lg:block w-64 shrink-0 min-h-screen sticky top-0 h-screen border-r-4 border-[#B8892B]">
        {navContent}
      </aside>

      {/* Mobile full drawer */}
      {open && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="relative z-10 w-80 max-w-[90vw] h-full shadow-2xl">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
