import { ChevronDown } from "lucide-react";

// ============================================================
// SELECT FILTER
// ============================================================

export default function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative min-w-0 flex-1">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-[52px] w-full appearance-none rounded-xl border border-[#dce3f0] bg-white px-4 pr-10 text-[14px] font-medium text-[#10164d] outline-none transition-all hover:border-[#a9c5ef] focus:border-[#0866e8] focus:ring-2 focus:ring-[#0866e8]/10"
      >
        <option value="">{label}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={19}
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#10164d]"
      />
    </div>
  );
}
