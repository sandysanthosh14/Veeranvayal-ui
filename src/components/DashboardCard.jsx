export default function DashboardCard({
  titleTa,
  titleEn,
  value,
  icon: Icon,
  tone = 'neutral', // 'income' | 'expense' | 'balance' | 'neutral'
}) {
  const styles = {
    income: {
      card: 'bg-white border-2 border-[#15803D]/30',
      iconWrap: 'bg-[#DCEFE0] text-[#15803D]',
      value: 'text-[#15803D]',
    },
    expense: {
      card: 'bg-white border-2 border-[#B91C1C]/30',
      iconWrap: 'bg-red-100 text-[#B91C1C]',
      value: 'text-[#B91C1C]',
    },
    balance: {
      card: 'bg-[#DCEFE0] border-2 border-[#14532D]',
      iconWrap: 'bg-[#14532D] text-white',
      value: 'text-[#14532D]',
    },
    neutral: {
      card: 'bg-white border-2 border-[#B8892B]/50',
      iconWrap: 'bg-[#FBF7EC] text-[#14532D] border border-[#B8892B]',
      value: 'text-[#1F2937]',
    },
  };

  const s = styles[tone] || styles.neutral;

  return (
    <div className={`print-card rounded-2xl p-4 sm:p-5 shadow-sm ${s.card}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-lg font-bold text-[#1F2937] leading-snug">{titleTa}</div>
          <div className="text-sm font-semibold text-gray-600">{titleEn}</div>
        </div>
        {Icon && (
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${s.iconWrap}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
      <div className={`mt-2 sm:mt-3 text-[28px] sm:text-[32px] leading-tight font-bold break-words ${s.value}`}>
        {value}
      </div>
    </div>
  );
}
