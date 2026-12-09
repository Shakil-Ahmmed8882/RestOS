import type { TBlogStatus } from "@/modules/dashboard/admin/blogs/types";

type Props = {
  status?: TBlogStatus | string;
};

const STYLE: Record<string, string> = {
  approved: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  "test-approved": "bg-primary/10 text-primary",
  pending: "bg-primary/10 text-primary",
};

const LABEL: Record<string, string> = {
  approved: "Approved",
  "test-approved": "Test approved",
  pending: "Pending",
};

export function BlogStatusPill(props: Props) {
  const status = props.status ?? "pending";
  const cls = STYLE[status] ?? "bg-zinc-500/10 text-zinc-500";
  const label = LABEL[status] ?? status;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cls}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
