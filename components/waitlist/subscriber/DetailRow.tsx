// ============================================================
// DETAIL ROW
// ============================================================

export default function DetailRow({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] items-center gap-4 border-b border-[#e9edf5] px-1 py-[11px] last:border-b-0 max-sm:grid-cols-1 max-sm:gap-1">
      <dt className="text-[15px] font-medium text-[#10164d] sm:text-[16px]">
        {label}
      </dt>

      <dd className="min-w-0 break-words text-[15px] text-[#10164d] sm:text-[16px]">
        {children ?? value ?? "—"}
      </dd>
    </div>
  );
}
