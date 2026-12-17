import { Link } from 'react-router-dom';
import { ShieldCheck, Users, LayoutGrid, LogOut } from 'lucide-react';
import logoUrl from '../assets/logo.svg';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();

  return (
    <header className="no-print bg-[#14532D] text-white shadow-md border-b-4 border-[#B8892B]">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 min-w-0">
            <img
              src={logoUrl}
              alt="வீரன் வயல் சின்னம் / Veeran Vayal Logo"
              className="w-14 h-14 shrink-0 rounded-full bg-[#FBF7EC] p-0.5"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xl sm:text-2xl font-bold leading-tight text-white">
                  வீரன் வயல்
                </span>
                <span className="inline-block bg-[#B8892B] text-[#1F2937] bg-amber-100 text-xs sm:text-sm font-bold px-2.5 py-0.5 rounded-full">
                  DEMO – மாதிரி தகவல்
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#DCEFE0]">
                Veeran Vayal • நம்ம ஊர் – நம்ம பெருமை
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {isLoggedIn ? (
            <>
              <Link
                to="/app/home"
                className="min-h-[52px] px-5 py-2.5 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-2 hover:bg-white transition-colors"
              >
                <LayoutGrid className="w-5 h-5 shrink-0" />
                <span>உள்ளே செல் / Open Portal ({user.role === 'admin' ? 'தலைவர்' : 'மக்கள்'})</span>
              </Link>
              <button
                type="button"
                onClick={logout}
                className="min-h-[52px] px-4 py-2.5 rounded-xl border-2 border-[#DCEFE0] text-white font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <LogOut className="w-5 h-5 shrink-0" />
                <span>வெளியேறு / Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login/village"
                className="min-h-[52px] px-5 py-2.5 rounded-xl bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-2 hover:bg-white transition-colors"
              >
                <Users className="w-5 h-5 shrink-0" />
                <span>ஊர் மக்கள் / Village Login</span>
              </Link>
              <Link
                to="/login/admin"
                className="min-h-[52px] px-5 py-2.5 rounded-xl border-2 border-[#B8892B] bg-[#14532D] text-white font-bold flex items-center justify-center gap-2 hover:bg-[#15803D] transition-colors"
              >
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span>தலைவர் / Admin Login</span>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
