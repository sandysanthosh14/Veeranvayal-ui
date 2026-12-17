import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Menu, LogOut } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import logoUrl from '../assets/logo.svg';
import { useAuth } from '../context/AuthContext';

export default function AppLayout() {
  const { isLoggedIn, isAdmin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!isLoggedIn) {
    return <Navigate to="/login/village" replace />;
  }

  return (
    <div className="min-h-screen flex bg-[#FBF7EC] text-[#1F2937] overflow-x-hidden">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar (mobile menu + always visible demo badge & logout) */}
        <header className="no-print sticky top-0 z-30 bg-[#14532D] lg:bg-white text-white lg:text-[#1F2937] border-b-2 border-[#B8892B] px-3 sm:px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-sm">
          <div className="flex items-center justify-between sm:justify-start gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden min-h-[52px] px-4 py-2 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Menu className="w-6 h-6 shrink-0" />
              <span>☰ பட்டியல் / Menu</span>
            </button>

            <div className="flex items-center gap-2 lg:hidden min-w-0">
              <img
                src={logoUrl}
                alt="வீரன் வயல்"
                className="w-10 h-10 rounded-full bg-[#FBF7EC] p-0.5 shrink-0"
              />
              <span className="bg-amber-100 text-[#1F2937] text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                DEMO – மாதிரி
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <span className="bg-amber-100 text-[#1F2937] border border-[#B8892B] text-sm font-bold px-3 py-1 rounded-full">
                DEMO – மாதிரி தகவல்
              </span>
              <span className="text-base font-bold text-[#14532D]">
                {isAdmin
                  ? 'தலைவர் உள்நுழைவு / Admin Mode'
                  : 'ஊர் மக்கள் பார்வை / Village View Only'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="w-full sm:w-auto min-h-[52px] sm:min-h-[48px] px-4 py-2 rounded-xl border-2 border-[#B91C1C] bg-white text-[#B91C1C] hover:bg-red-50 font-bold flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span>வெளியேறு / Logout</span>
          </button>
        </header>

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
