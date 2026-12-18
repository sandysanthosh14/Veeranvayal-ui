import { useState, useEffect } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { ShieldCheck, Users, LogIn, Sparkles, ArrowLeft, AlertTriangle, Eye, EyeOff, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { inputClass } from '../components/FormField';
import Bi from '../components/Bi';

export default function LoginPage({ mode = 'village' }) {
  const isAdminMode = mode === 'admin';
  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setUsername('');
    setPassword('');
    setShowPass(false);
    setError('');
  }, [mode]);

  if (isLoggedIn) {
    return <Navigate to="/app/home" replace />;
  }

  const demoUser = isAdminMode ? 'admin' : 'village';
  const demoPass = isAdminMode ? 'admin123' : 'village123';

  const handleFill = () => {
    setUsername(demoUser);
    setPassword(demoPass);
    setError('');
  };

  const handleOneTapDemo = () => {
    const res = login(demoUser, demoPass);
    if (res.ok) {
      navigate('/app/home', { replace: true });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(username, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/app/home', { replace: true });
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-5">
        <Link
          to="/"
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#14532D] text-[#14532D] bg-white font-bold inline-flex items-center gap-2 hover:bg-[#DCEFE0]"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>பொதுப் பக்கம் / Back to Home</span>
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-[#B8892B] overflow-hidden">
        <div className="bg-[#14532D] text-white p-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-[#DCEFE0] text-[#14532D] flex items-center justify-center shrink-0">
            {isAdminMode ? <ShieldCheck className="w-6 h-6" /> : <Users className="w-6 h-6" />}
          </div>
          <div>
            <h1 className="text-lg sm:text-2xl font-bold text-white leading-tight"><Bi text={isAdminMode ? 'தலைவர் உள்நுழைவு / Admin Login' : 'ஊர் மக்கள் உள்நுழைவு / Village Login'} /></h1>
            <p className="text-[#DCEFE0] text-base mt-1">
              {isAdminMode
                ? 'வரவு செலவு சேர்க்க, திருத்த மற்றும் பார்க்க / View, add, edit and delete'
                : 'ஊர் தகவல்களை பார்வையிட மட்டும் / View only'}
            </p>
          </div>
        </div>

        <div className="p-5 space-y-6">
          {/* Demo Warning Notice */}
          <div className="p-4 rounded-xl bg-amber-50 border border-[#B8892B] flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#B8892B] shrink-0 mt-0.5" />
            <div className="text-base text-[#1F2937]">
              <div className="font-bold">
                மாதிரி உள்நுழைவு மட்டும். பாதுகாப்பானது அல்ல / Demo login only. Not secure.
              </div>
              <div className="text-sm text-gray-700 mt-0.5">
                உண்மையான தகவல்களை இதில் சேர்க்க வேண்டாம். || Do not enter any real data here.
              </div>
            </div>
          </div>

          {/* 1-Tap Quick Entry for Elderly / Demo Users */}
          <button
            type="button"
            onClick={handleOneTapDemo}
            className="w-full min-h-[56px] px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#14532D] text-white text-lg font-bold flex items-center justify-center gap-2.5 shadow-md cursor-pointer"
          >
            <Zap className="w-6 h-6 shrink-0" />
            <span>உடனே உள்ளே செல் || Instant 1-Tap Login</span>
          </button>

          {/* Demo credentials box + Fill for me */}
          <div className="p-4 rounded-xl bg-[#DCEFE0]/60 border border-[#14532D]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 text-base">
              <div className="font-bold text-[#14532D]">
                மாதிரி உள்நுழைவு விவரம் / Demo Credentials:
              </div>
              <div>
                Username: <code className="font-bold bg-white px-2 py-0.5 rounded">{demoUser}</code>
              </div>
              <div>
                Password: <code className="font-bold bg-white px-2 py-0.5 rounded">{demoPass}</code>
              </div>
            </div>
            <button
              type="button"
              onClick={handleFill}
              className="w-full sm:w-auto min-h-[48px] px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>எனக்காக நிரப்பு / Fill for me</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-[#B91C1C] text-[#B91C1C] font-bold text-base">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="login-username" className="block text-base font-bold text-[#1F2937]">
                பயனர்பெயர் / Username
              </label>
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={demoUser}
                autoComplete="username"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="block text-base font-bold text-[#1F2937]">
                கடவுச்சொல் / Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className={`${inputClass} pr-14`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[42px] px-2.5 rounded-lg text-[#14532D] hover:bg-[#DCEFE0] flex items-center justify-center cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[52px] px-4 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white text-lg font-bold flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <LogIn className="w-5 h-5" />
              <span>உள்ளே செல் / Login</span>
            </button>
          </form>

          <div className="pt-4 border-t border-gray-200 text-center">
            {isAdminMode ? (
              <Link
                to="/login/village"
                className="min-h-[44px] px-4 py-2 rounded-xl text-[#14532D] font-bold inline-flex items-center gap-2 hover:bg-[#DCEFE0]"
              >
                <Users className="w-5 h-5" />
                <span>ஊர் மக்கள் உள்நுழைவுக்கு செல் / Switch to Village Login</span>
              </Link>
            ) : (
              <Link
                to="/login/admin"
                className="min-h-[44px] px-4 py-2 rounded-xl text-[#14532D] font-bold inline-flex items-center gap-2 hover:bg-[#DCEFE0]"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>தலைவர் உள்நுழைவுக்கு செல் / Switch to Admin Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
