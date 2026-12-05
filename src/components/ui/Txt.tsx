import { isPending, type Text } from "@/content/types";

/**
 * Renders a content value. A `Pending` value becomes a visibly marked
 * placeholder ("Content pending confirmation"), never invented text.
 */
export function Txt({ value, pendingLabel, className = "" }: { value: Text; pendingLabel: string; className?: string }) {
  if (!isPending(value)) return <>{value}</>;
  return (
    <span
      className={`inline-flex flex-wrap items-baseline gap-x-2 rounded-sm border border-dashed border-current/40 px-2 py-0.5 align-baseline text-[0.8125rem] leading-snug font-normal tracking-normal opacity-80 ${className}`}
      data-pending
    >
      <span className="label !text-[0.6875rem]">{pendingLabel}</span>
      <span>{value.hint}</span>
    </span>
  );
}
