import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  placeholder = 'தேடு / Search...',
  label = 'தேடு / Search',
}) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-bold text-[#1F2937]">{label}</label>
      <div className="relative flex items-center">
        <Search className="w-5 h-5 text-gray-500 absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full min-h-[50px] pl-11 pr-12 py-2.5 rounded-xl border-2 border-gray-300 bg-white text-[#1F2937] text-base focus:outline-none focus:border-[#14532D]"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute right-2 min-h-[40px] px-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-[#1F2937] font-bold flex items-center gap-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
