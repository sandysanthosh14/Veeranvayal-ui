import { Inbox } from 'lucide-react';

export default function EmptyState({
  title = 'தகவல் இல்லை / No records found',
  description = '',
  action,
}) {
  return (
    <div className="bg-white rounded-2xl border-2 border-dashed border-[#B8892B]/60 p-8 text-center space-y-3">
      <div className="w-14 h-14 rounded-full bg-[#DCEFE0] text-[#14532D] flex items-center justify-center mx-auto">
        <Inbox className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-bold text-[#1F2937]">{title}</h3>
      {description && <p className="text-base text-gray-600">{description}</p>}
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
