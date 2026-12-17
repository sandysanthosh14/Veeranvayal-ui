import { formatMoney } from '../utils/format';
import { getCategoryLabel } from '../data/options';

export default function BarList({ items = [] }) {
  if (!items.length) {
    return (
      <p className="text-base text-gray-600 py-3">
        இந்த ஆண்டில் செலவு பதிவுகள் இல்லை / No expense records for this period.
      </p>
    );
  }

  const maxVal = Math.max(...items.map((i) => i.total), 1);

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const barWidth = Math.max(4, Math.round((item.total / maxVal) * 100));
        return (
          <div key={item.category} className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-base font-bold text-[#1F2937]">
                {getCategoryLabel(item.category)}
              </span>
              <span className="text-base font-bold text-[#B91C1C]">
                {formatMoney(item.total)} ({item.percent}%)
              </span>
            </div>
            <div className="w-full h-5 bg-[#DCEFE0]/60 rounded-full overflow-hidden border border-[#14532D]/15">
              <div
                className="h-full bg-[#14532D] rounded-full transition-all"
                style={{ width: `${barWidth}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
