export default function FormField({
  label,
  required = false,
  error = '',
  hint = '',
  htmlFor,
  children,
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={htmlFor}
        className="block text-base font-bold text-[#1F2937] leading-snug"
      >
        <span>{label}</span>
        {required && (
          <span className="ml-2 inline-block text-sm font-bold text-[#B91C1C] bg-red-50 border border-red-200 px-2 py-0.5 rounded-md">
            கட்டாயம் / Required
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="text-sm text-gray-600">{hint}</p>}
      {error && (
        <p className="text-base font-semibold text-[#B91C1C] bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClass =
  'w-full min-h-[50px] px-3.5 py-2.5 rounded-xl border-2 border-gray-300 bg-white text-[#1F2937] text-base focus:outline-none focus:border-[#14532D]';

export const textareaClass =
  'w-full min-h-[104px] px-4 py-3 rounded-xl border-2 border-gray-300 bg-white text-[#1F2937] text-base focus:outline-none focus:border-[#14532D]';
