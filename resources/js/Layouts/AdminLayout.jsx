import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Anchor,
  Bell,
  CalendarDays,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  MapPin,
  ScrollText,
  Settings,
  Ship,
  Sparkles,
  UserCircle,
  Users as UsersIcon,
  BarChart3,
} from 'lucide-react';
import ThemeToggle from '@/Components/ThemeToggle';

// Admin-only navigation — deliberately excludes every customer-facing link
// (Browse Yachts, Marinas search, Events, My Bookings, Payments, Memory
// Vault) that lives in the customer AppLayout. Support stays here because
// SupportTicketController shows admins/managers *every* ticket, making it
// an operational tool rather than a customer feature.
const NAV_ITEMS = [
  { label: 'Dashboard', route: 'dashboard', match: 'dashboard', icon: LayoutDashboard },
  { label: 'Users', route: 'admin.users.index', match: 'admin.users.*', icon: UsersIcon },
  { label: 'Yachts', route: 'admin.yachts.index', match: 'admin.yachts.*', icon: Ship },
  { label: 'Marinas', route: 'admin.marinas.index', match: 'admin.marinas.*', icon: MapPin },
  { label: 'Amenities', route: 'admin.amenities.index', match: 'admin.amenities.*', icon: Sparkles },
  { label: 'Events', route: 'admin.events.index', match: 'admin.events.*', icon: CalendarDays },
  { label: 'Support', route: 'support.index', match: 'support.*', icon: LifeBuoy },
  { label: 'Reports', route: 'admin.reports.index', match: 'admin.reports.*', icon: BarChart3 },
  { label: 'Settings', route: 'admin.settings.index', match: 'admin.settings.*', icon: Settings },
  { label: 'Audit Log', route: 'admin.audit-log.index', match: 'admin.audit-log.*', icon: ScrollText },
];

export default function AdminLayout({ children }) {
  const { auth, flash } = usePage().props;
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (flash?.success) toast.success(flash.success);
    if (flash?.error) toast.error(flash.error);
  }, [flash]);

  useEffect(() => {
    if (!auth?.user) return;
    fetch(route('notifications.index'))
      .then((r) => r.json())
      .then((d) => {
        setNotifications(d.notifications ?? []);
        setUnreadCount(d.unread_count ?? 0);
      })
      .catch(() => {});
  }, [auth?.user]);

  return (
    <div className="min-h-screen bg-lavender-100 dark:bg-navy-950">
      <header className="sticky top-0 z-30 border-b border-navy-900/5 dark:border-white/5 bg-navy-950">
        {/* Top bar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href={route('dashboard')} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white">
              <Anchor size={16} />
            </span>
            <span className="font-display text-lg font-semibold text-white">
              Smart Yacht <span className="text-white/50">Admin</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle className="!text-white/70 hover:!bg-white/10" />

            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative grid h-9 w-9 place-items-center rounded-full text-white/70 hover:bg-white/10"
              >
                <Bell size={17} />
                {unreadCount > 0 && (
                  <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl2 bg-white dark:bg-navy-800 p-2 shadow-card">
                  {notifications.length === 0 && (
                    <p className="p-4 text-center text-sm text-navy-900/40 dark:text-lavender-50/40">No notifications yet.</p>
                  )}
                  {notifications.map((n) => (
                    <div key={n.id} className={`rounded-xl p-3 text-sm ${n.read_at ? 'text-navy-900/50 dark:text-lavender-50/50' : 'bg-lavender-50 text-navy-900 dark:bg-navy-800 dark:text-lavender-50'}`}>
                      <p className="font-semibold">{n.data.title}</p>
                      <p className="mt-0.5 text-xs">{n.data.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link href={route('profile.edit')} className="flex items-center gap-2 text-sm text-white/80 hover:text-white">
              {auth?.user?.avatar_path ? (
                <img src={`/storage/${auth.user.avatar_path}`} alt={auth.user.name} className="h-8 w-8 rounded-full object-cover" />
              ) : (
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/60">
                  <UserCircle size={18} />
                </span>
              )}
              <span className="hidden sm:inline">{auth?.user?.name}</span>
            </Link>

            <Link href={route('logout')} method="post" as="button" className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20">
              <LogOut size={14} /> Log out
            </Link>
          </div>
        </div>

        {/* Admin section tabs */}
        <div className="border-t border-white/5">
          <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6">
            {NAV_ITEMS.map(({ label, route: routeName, match, icon: Icon }) => {
              const active = route().current(match);
              return (
                <Link
                  key={routeName}
                  href={route(routeName)}
                  className={`flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium transition ${
                    active
                      ? 'border-white text-white'
                      : 'border-transparent text-white/50 hover:text-white/80'
                  }`}
                >
                  <Icon size={14} /> {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}