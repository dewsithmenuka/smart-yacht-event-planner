import { Link } from '@inertiajs/react';

const TABS = [
  { key: 'users', label: 'Users', route: 'admin.users.index' },
  { key: 'yachts', label: 'Yachts', route: 'admin.yachts.index' },
  { key: 'marinas', label: 'Marinas', route: 'admin.marinas.index' },
  { key: 'amenities', label: 'Amenities', route: 'admin.amenities.index' },
  { key: 'events', label: 'Events', route: 'admin.events.index' },
  { key: 'reports', label: 'Reports', route: 'admin.reports.index' },
  { key: 'settings', label: 'Settings', route: 'admin.settings.index' },
  { key: 'audit-log', label: 'Audit Log', route: 'admin.audit-log.index' },
];

export default function AdminNav({ active }) {
  return (
    <div className="flex flex-wrap gap-2 rounded-full bg-white dark:bg-navy-800 p-1.5 shadow-sm w-fit">
      {TABS.map((tab) => (
        <Link
          key={tab.key}
          href={route(tab.route)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            active === tab.key ? 'bg-navy-900 text-white dark:bg-lavender-50 dark:text-navy-950' : 'text-navy-900/60 hover:bg-lavender-50 dark:text-lavender-50/60 dark:hover:bg-white/10'
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}
