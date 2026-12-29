// ============================================================
// COMPONENT: TABLE SKELETON
// ============================================================

export default function TableSkeleton() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, index) => (
        <tr key={index} className="border-b border-[#e9edf5]">
          {Array.from({ length: 7 }).map((_, cellIndex) => (
            <td key={cellIndex} className="px-5 py-5">
              <div
                className={`h-4 animate-pulse rounded-md bg-[#edf1f8] ${
                  cellIndex === 0 ? "w-44" : cellIndex === 1 ? "w-24" : "w-20"
                }`}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
