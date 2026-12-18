import { Link } from 'react-router-dom';
import { ShieldCheck, Users, LayoutGrid, LogOut } from 'lucide-react';
import logoUrl from '../assets/logo.svg';
import Bi from './Bi';
import LangToggle from './LangToggle';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { isLoggedIn, logout } = useAuth();

  const btn = 'min-h-[50px] px-3 lg:px-5 py-2 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors';

  return (
    <header className="no-print bg-[#14532D] text-white shadow-md border-b-4 border-[#B8892B]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex items-start justify-between gap-2">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <img
              src={logoUrl}
              alt="வீரன் வயல் சின்னம் / Veeran Vayal Logo"
              className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-full bg-[#FBF7EC] p-0.5"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="text-lg sm:text-xl font-bold leading-tight text-white">
                  வீரன் வயல் / Veeran Vayal
                </span>
                <span className="inline-block bg-amber-100 text-[#1F2937] text-xs font-bold px-2 py-0.5 rounded-full">
                  DEMO – மாதிரி / Demo
                </span>
              </div>
              <p className="text-xs sm:text-base text-[#DCEFE0] leading-snug">
                நம்ம ஊர் – நம்ம பெருமை / Our Village – Our Pride
              </p>
            </div>
          </Link>
          <div className="lg:hidden shrink-0">
            <LangToggle dark />
          </div>
        </div>

        <nav className="grid grid-cols-2 lg:flex gap-2 lg:items-center">
          <div className="hidden lg:block"><LangToggle dark /></div>
          {isLoggedIn ? (
            <>
              <Link
                to="/app/home"
                className={`${btn} bg-[#DCEFE0] text-[#14532D] hover:bg-white`}
              >
                <LayoutGrid className="w-5 h-5 shrink-0" />
                <Bi text="உள்ளே செல் / Open Portal" className="text-center sm:text-left" />
              </Link>
              <button
                type="button"
                onClick={logout}
                className={`${btn} border border-[#DCEFE0] text-white hover:bg-white/10 cursor-pointer`}
              >
                <LogOut className="w-5 h-5 shrink-0" />
                <Bi text="வெளியேறு / Logout" className="text-center sm:text-left" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login/village"
                className={`${btn} bg-[#DCEFE0] text-[#14532D] hover:bg-white`}
              >
                <Users className="w-5 h-5 shrink-0" />
                <Bi text="ஊர் மக்கள் / Village Login" className="text-center sm:text-left" />
              </Link>
              <Link
                to="/login/admin"
                className={`${btn} border border-[#B8892B] bg-[#14532D] text-white hover:bg-[#15803D]`}
              >
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <Bi text="தலைவர் / Admin Login" className="text-center sm:text-left" />
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
