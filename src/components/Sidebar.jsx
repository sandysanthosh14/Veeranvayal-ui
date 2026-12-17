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
import { useAuth } from '../context/AuthContext';

export const MODULE_LINKS = [
  { to: '/app/home', icon: Home, ta: '1. முகப்பு', en: 'Home' },
  { to: '/app/committee', icon: Users, ta: '2. நிர்வாகிகள்', en: 'Committee' },
  { to: '/app/accounts', icon: IndianRupee, ta: '3. வரவு செலவு', en: 'Income & Expense' },
  { to: '/app/lease', icon: FileText, ta: '4. குத்தகை', en: 'Lease' },
  { to: '/app/temples', icon: Landmark, ta: '5. கோவில் & திருவிழா', en: 'Temple & Festival' },
  { to: '/app/meetings', icon: CalendarDays, ta: '6. கூட்டங்கள்', en: 'Meetings' },
  { to: '/app/gallery', icon: Images, ta: '7. படங்கள் & வரைபடம்', en: 'Gallery & Map' },
  { to: '/app/notices', icon: Megaphone, ta: '8. அறிவிப்புகள்', en: 'Notice Board' },
  { to: '/app/reports', icon: BarChart3, ta: '9. அறிக்கைகள்', en: 'Reports' },
];

export default function Sidebar({ open, onClose }) {
  const { user, isAdmin, logout } = useAuth();

  const navContent = (
    <div className="flex flex-col h-full bg-[#14532D] text-white">
      <div className="p-4 border-b border-white/15 flex items-center justify-between gap-2">
        <Link to="/" onClick={onClose} className="flex items-center gap-3 min-w-0">
          <img
            src={logoUrl}
            alt="வீரன் வயல் சின்னம் / Logo"
            className="w-12 h-12 rounded-full bg-[#FBF7EC] p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <div className="font-bold text-xl leading-tight truncate">வீரன் வயல்</div>
            <div className="text-sm text-[#DCEFE0] truncate">Veeran Vayal</div>
          </div>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden min-h-[48px] px-3 py-2 rounded-xl bg-white/15 text-white font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <X className="w-5 h-5" />
            <span>மூடு / Close</span>
          </button>
        )}
      </div>

      <div className="px-4 py-3 bg-black/15 border-b border-white/15 space-y-1.5">
        <div className="inline-block bg-amber-100 text-[#1F2937] text-xs font-bold px-2.5 py-0.5 rounded-full">
          DEMO – மாதிரி தகவல்
        </div>
        <div className="text-sm text-[#DCEFE0] font-semibold">
          {isAdmin ? 'தலைவர் (Admin) – முழு அனுமதி' : 'ஊர் மக்கள் – பார்வை மட்டும்'}
        </div>
        <div className="text-xs text-white/80">
          {user?.label}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1.5" aria-label="Module Navigation">
        {MODULE_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `min-h-[52px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 transition-colors ${
                  isActive
                    ? 'bg-[#DCEFE0] text-[#14532D] font-bold shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`
              }
            >
              <Icon className="w-6 h-6 shrink-0" />
              <div className="leading-snug min-w-0">
                <div className="text-base font-bold truncate">{item.ta}</div>
                <div className="text-xs opacity-85 truncate">{item.en}</div>
              </div>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/15 space-y-2">
        <Link
          to="/"
          onClick={onClose}
          className="min-h-[48px] px-3.5 py-2 rounded-xl border border-white/30 text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
        >
          <ExternalLink className="w-5 h-5 shrink-0" />
          <span>பொதுப் பக்கம் / Public Page</span>
        </Link>
        <button
          type="button"
          onClick={() => {
            if (onClose) onClose();
            logout();
          }}
          className="w-full min-h-[52px] px-4 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span>வெளியேறு / Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="no-print hidden lg:block w-72 shrink-0 min-h-screen sticky top-0 h-screen border-r-4 border-[#B8892B]">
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
