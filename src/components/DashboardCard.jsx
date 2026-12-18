import { useLang } from '../i18n/LangContext';

export default function DashboardCard({
  titleTa,
  titleEn,
  value,
  icon: Icon,
  tone = 'neutral', // 'income' | 'expense' | 'balance' | 'neutral'
}) {
  const styles = {
    income: {
      card: 'bg-white border border-[#15803D]/30',
      iconWrap: 'bg-[#DCEFE0] text-[#15803D]',
      value: 'text-[#15803D]',
    },
    expense: {
      card: 'bg-white border border-[#B91C1C]/30',
      iconWrap: 'bg-red-100 text-[#B91C1C]',
      value: 'text-[#B91C1C]',
    },
    balance: {
      card: 'bg-[#DCEFE0] border border-[#14532D]',
      iconWrap: 'bg-[#14532D] text-white',
      value: 'text-[#14532D]',
    },
    neutral: {
      card: 'bg-white border border-[#B8892B]/50',
      iconWrap: 'bg-[#FBF7EC] text-[#14532D] border border-[#B8892B]',
      value: 'text-[#1F2937]',
    },
  };

  const { lang } = useLang();
  const s = styles[tone] || styles.neutral;

  return (
    <div className={`print-card rounded-xl p-3.5 sm:p-4 shadow-sm ${s.card}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-sm font-bold text-gray-700 leading-snug">
            {lang === 'ta' ? titleTa : titleEn}
          </div>
        </div>
        {Icon && (
          <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${s.iconWrap}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      <div className={`mt-2 text-2xl sm:text-[28px] leading-tight font-bold break-words ${s.value}`}>
        {value}
      </div>
    </div>
  );
}
