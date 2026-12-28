export default function SubscriberTableSkeleton() {
  return (
    <div className="animate-pulse space-y-4 p-5">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="flex items-center gap-4">
          <div className="h-5 flex-1 rounded bg-[#edf1f7]" />
          <div className="h-6 w-20 rounded-full bg-[#edf1f7]" />
          <div className="h-5 w-24 rounded bg-[#edf1f7]" />
        </div>
      ))}
    </div>
  );
}
