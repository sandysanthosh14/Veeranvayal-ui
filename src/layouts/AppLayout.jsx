import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Menu, LogOut } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import LangToggle from '../components/LangToggle';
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
        {/* Top bar (mobile menu + always visible demo badge & logout) */}
        <header className="no-print sticky top-0 z-30 bg-[#14532D] lg:bg-white text-white lg:text-[#1F2937] border-b-2 border-[#B8892B] px-3 sm:px-4 py-2 flex items-center justify-between gap-2 shadow-sm">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden min-h-[44px] px-3.5 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5 shrink-0" />
              <span>பட்டியல் / Menu</span>
            </button>

            <img
              src={logoUrl}
              alt="வீரன் வயல்"
              className="lg:hidden hidden min-[380px]:block w-10 h-10 rounded-full bg-[#FBF7EC] p-0.5 shrink-0"
            />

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
          <LangToggle className="hidden lg:inline-flex" />
          <LangToggle dark className="lg:hidden" />
          <button
            type="button"
            onClick={logout}
            className="min-h-[44px] px-3.5 sm:px-4 rounded-xl border border-[#B91C1C] bg-white text-[#B91C1C] hover:bg-red-50 font-bold flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">வெளியேறு / Logout</span>
          </button>
          </div>
        </header>

        <div className="no-print lg:hidden bg-amber-100 text-[#1F2937] text-center text-xs font-bold py-1.5 px-3 border-b border-[#B8892B]/40">
          {isAdmin ? 'DEMO – மாதிரி தகவல் • தலைவர் || Demo data • Admin' : 'DEMO – மாதிரி தகவல் • பார்வை மட்டும் || Demo data • View only'}
        </div>

        <main className="flex-1 min-w-0 p-4 sm:p-5 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
