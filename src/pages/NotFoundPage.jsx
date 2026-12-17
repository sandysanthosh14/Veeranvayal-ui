import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';
import Bi from '../components/Bi';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-md border-2 border-[#B8892B] p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#DCEFE0] text-[#14532D] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-9 h-9" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#14532D]">
          பக்கம் கிடைக்கவில்லை
        </h1>
        <p className="text-lg text-[#1F2937]">
          Page not found. நீங்கள் தேடும் பக்கம் இங்கே இல்லை.
        </p>
        <Link
          to="/"
          className="min-h-[52px] px-6 py-3 rounded-xl bg-[#14532D] text-white font-bold inline-flex items-center justify-center gap-2 hover:bg-[#15803D] transition-colors"
        >
          <Home className="w-5 h-5" />
          <span>முகப்புப் பக்கம் / Go Home</span>
        </Link>
      </div>
    </div>
  );
}
