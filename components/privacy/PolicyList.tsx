import { CheckCircle2 } from "lucide-react";

const PolicyList = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2.5">
        <CheckCircle2
          size={15}
          strokeWidth={2.5}
          className="mt-1 shrink-0 text-blue-500"
          aria-hidden="true"
        />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default PolicyList;
