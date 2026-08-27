const STYLES = {
  pending: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  approved: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  paid: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  rejected: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
  failed: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
  cancelled: 'bg-navy-900/10 text-navy-900/60 dark:bg-white/10 dark:text-lavender-50/60',
  completed: 'bg-indigo-600/15 text-indigo-700 dark:text-indigo-300',
  refunded: 'bg-navy-900/10 text-navy-900/60 dark:bg-white/10 dark:text-lavender-50/60',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`status-pill capitalize ${STYLES[status] ?? 'bg-navy-900/10 text-navy-900/60 dark:bg-white/10 dark:text-lavender-50/60'}`}>
      {status}
    </span>
  );
}
