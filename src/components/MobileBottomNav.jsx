import { NavLink } from 'react-router-dom';
import { Home, IndianRupee, FileText, Megaphone, Menu } from 'lucide-react';
import { useLang } from '../i18n/LangContext';

const BOTTOM_ITEMS = [
  { to: '/app/home', icon: Home, ta: 'முகப்பு', en: 'Home' },
  { to: '/app/accounts', icon: IndianRupee, ta: 'கணக்கு', en: 'Accounts' },
  { to: '/app/lease', icon: FileText, ta: 'குத்தகை', en: 'Lease' },
  { to: '/app/notices', icon: Megaphone, ta: 'அறிவிப்பு', en: 'Notices' },
];

export default function MobileBottomNav({ onOpenMenu }) {
  const { lang } = useLang();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="no-print lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-[#B8892B] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 gap-1 px-1.5 py-1.5">
        {BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `min-h-[58px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive
                    ? 'bg-[#DCEFE0] text-[#14532D] font-bold'
                    : 'text-gray-700 hover:bg-gray-100 font-semibold'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="text-[12px] leading-tight text-center truncate max-w-full">
                {lang === 'ta' ? item.ta : item.en}
              </span>
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={onOpenMenu}
          className="min-h-[58px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 text-[#14532D] hover:bg-[#DCEFE0]/50 font-bold cursor-pointer"
        >
          <Menu className="w-5 h-5 shrink-0" />
          <span className="text-[12px] leading-tight text-center">
            {lang === 'ta' ? 'பட்டியல்' : 'Menu'}
          </span>
        </button>
      </div>
    </nav>
  );
}
