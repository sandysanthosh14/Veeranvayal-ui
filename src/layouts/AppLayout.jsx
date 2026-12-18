import { useState } from 'react';
import { Outlet, Navigate, Link } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import MobileBottomNav from '../components/MobileBottomNav';
import LangToggle from '../components/LangToggle';
import HelpButton from '../components/HelpButton';
import DemoTour, { startTour } from '../components/DemoTour';
import { PlayCircle } from 'lucide-react';
import Bi from '../components/Bi';
import logoUrl from '../assets/logo.svg';
import { useAuth } from '../context/AuthContext';

export default function AppLayout() {
  const { isLoggedIn, isAdmin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!isLoggedIn) {
    return <Navigate to="/login/village" replace />;
  }

  return (
    <div className="min-h-screen flex bg-[#FBF7EC] text-[#1F2937] overflow-x-clip">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar (mobile brand + lang toggle + clear logout) */}
        <header className="no-print sticky top-0 z-30 bg-[#14532D] lg:bg-white text-white lg:text-[#1F2937] border-b-2 border-[#B8892B] px-3 sm:px-4 py-2 flex items-center justify-between gap-2 shadow-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link to="/app/home" data-tour="brand" className="lg:hidden flex items-center gap-2 min-w-0">
              <img
                src={logoUrl}
                alt="வீரன் வயல்"
                className="w-10 h-10 rounded-full bg-[#FBF7EC] p-0.5 shrink-0"
              />
              <span className="font-bold text-base text-white truncate">
                <Bi text="வீரன் வயல் / Veeran Vayal" />
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-3">
              <span className="bg-amber-100 text-[#1F2937] border border-[#B8892B] text-sm font-bold px-3 py-1 rounded-full">
                DEMO – மாதிரி தகவல் / Demo data
              </span>
              <span className="text-base font-bold text-[#14532D]">
                {isAdmin
                  ? 'தலைவர் உள்நுழைவு / Admin Mode'
                  : 'ஊர் மக்கள் பார்வை / Village View Only'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden lg:block"><TourButton /></div>
            <div className="hidden lg:block" data-tour="help"><HelpButton /></div>
            <div className="hidden lg:block" data-tour="lang"><LangToggle /></div>
            <div className="lg:hidden" data-tour="lang"><LangToggle dark /></div>
            <button
              type="button"
              onClick={logout}
              data-tour="logout"
              aria-label="வெளியேறு / Logout"
              className="hidden lg:flex min-h-[48px] px-4 rounded-xl border border-[#B91C1C] bg-white text-[#B91C1C] hover:bg-red-50 font-bold items-center justify-center gap-1.5 shrink-0 cursor-pointer text-base"
            >
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>வெளியேறு / Logout</span>
            </button>
          </div>
        </header>

        <div className="no-print lg:hidden bg-amber-50 text-[#1F2937] text-xs font-bold py-1.5 px-3 border-b border-[#B8892B]/40 flex items-center justify-between gap-2">
          <span>{isAdmin ? 'DEMO – மாதிரி தகவல் • தலைவர் || Demo data • Admin' : 'DEMO – மாதிரி தகவல் • பார்வை மட்டும் || Demo data • View only'}</span>
          <div className="flex items-center gap-1.5 shrink-0"><TourButton /><span data-tour="help"><HelpButton /></span></div>
        </div>

        <main className="flex-1 min-w-0 p-3.5 sm:p-5 lg:p-8 pb-24 lg:pb-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      <MobileBottomNav onOpenMenu={() => setMenuOpen(true)} />
      <DemoTour />
    </div>
  );
}

function TourButton() {
  return (
    <button
      type="button"
      data-tour="tour"
      onClick={startTour}
      className="no-print min-h-[44px] px-3 rounded-xl bg-[#14532D] text-white font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer hover:bg-[#15803D]"
    >
      <PlayCircle className="w-5 h-5 shrink-0" />
      <span>டெமோ / Demo</span>
    </button>
  );
}
