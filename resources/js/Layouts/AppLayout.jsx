import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Anchor, Bell, Camera, LayoutDashboard, LifeBuoy, LogOut, Menu, Search, ShieldCheck, UserCircle, X } from 'lucide-react';
import ThemeToggle from '@/Components/ThemeToggle';

export default function AppLayout({ children }) {
  const { auth, flash } = usePage().props;
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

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

  useEffect(() => {
    setMobileNavOpen(false);
  }, [usePage().url]);

  const navLinks = (
    <>
      <Link href={route('yachts.index')} className="flex items-center gap-1.5 hover:text-navy-900 dark:hover:text-lavender-50">
        <Search size={15} /> Browse Yachts
      </Link>
      <Link href={route('marinas.index')} className="hover:text-navy-900 dark:hover:text-lavender-50">Marinas</Link>
      <Link href={route('events.index')} className="hover:text-navy-900 dark:hover:text-lavender-50">Events</Link>
      {auth?.user && (
        <>
          <Link href={route('bookings.index')} className="hover:text-navy-900 dark:hover:text-lavender-50">My Bookings</Link>
          <Link href={route('payments.index')} className="hover:text-navy-900 dark:hover:text-lavender-50">Payments</Link>
          <Link href={route('memories.index')} className="flex items-center gap-1.5 hover:text-navy-900 dark:hover:text-lavender-50">
            <Camera size={15} /> Memory Vault
          </Link>
          <Link href={route('support.index')} className="flex items-center gap-1.5 hover:text-navy-900 dark:hover:text-lavender-50">
            <LifeBuoy size={15} /> Support
          </Link>
          <Link href={route('dashboard')} className="flex items-center gap-1.5 hover:text-navy-900 dark:hover:text-lavender-50">
            <LayoutDashboard size={15} /> Dashboard
          </Link>
          {auth.user.role?.slug === 'admin' && (
            <Link href={route('admin.users.index')} className="flex items-center gap-1.5 hover:text-navy-900 dark:hover:text-lavender-50">
              <ShieldCheck size={15} /> Admin Console
            </Link>
          )}
        </>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-lavender-100 dark:bg-navy-950">
      <header className="sticky top-0 z-30 border-b border-navy-900/5 dark:border-white/5 bg-white/80 dark:bg-navy-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href={route('home')} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-900 text-white">
              <Anchor size={16} />
            </span>
            <span className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Smart Yacht</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-navy-900/70 dark:text-lavender-50/70 lg:flex">
            {navLinks}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <ThemeToggle />
            {auth?.user ? (
              <>
                <div className="relative">
                  <button
                    onClick={() => setNotifOpen((o) => !o)}
                    className="relative grid h-9 w-9 place-items-center rounded-full text-navy-900/60 dark:text-lavender-50/60 hover:bg-lavender-50"
                  >
                    <Bell size={17} />
                    {unreadCount > 0 && (
                      <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  {notifOpen && (
                    <div className="absolute right-0 mt-2 w-72 max-w-[90vw] rounded-xl2 bg-white dark:bg-navy-800 p-2 shadow-card sm:w-80">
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
                <Link href={route('profile.edit')} className="hidden items-center gap-2 text-sm text-navy-900/70 dark:text-lavender-50/70 hover:text-navy-900 dark:hover:text-lavender-50 sm:flex">
                  {auth.user.avatar_path ? (
                    <img src={`/storage/${auth.user.avatar_path}`} alt={auth.user.name} className="h-8 w-8 rounded-full object-cover" />
                  ) : (
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-lavender-50 dark:bg-navy-800 text-navy-900/50 dark:text-lavender-50/50">
                      <UserCircle size={18} />
                    </span>
                  )}
                  <span className="hidden lg:inline">Hi, {auth.user.name.split(' ')[0]}</span>
                </Link>
                <Link href={route('logout')} method="post" as="button" className="btn-secondary hidden !px-4 !py-2 lg:inline-flex">
                  <LogOut size={14} className="mr-1.5" /> Log out
                </Link>
              </>
            ) : (
              <>
                <Link href={route('login')} className="hidden text-sm font-semibold text-navy-900/70 dark:text-lavender-50/70 hover:text-navy-900 dark:hover:text-lavender-50 sm:inline">
                  Log in
                </Link>
                <Link href={route('register')} className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
                  Sign up
                </Link>
              </>
            )}

            <button
              onClick={() => setMobileNavOpen((o) => !o)}
              className="grid h-9 w-9 place-items-center rounded-full text-navy-900/70 dark:text-lavender-50/70 hover:bg-lavender-50 lg:hidden"
              aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="border-t border-navy-900/5 bg-white px-4 py-4 dark:border-white/5 dark:bg-navy-950 lg:hidden">
            <nav className="flex flex-col gap-1 text-sm font-medium text-navy-900/70 dark:text-lavender-50/70">
              {navLinks}
            </nav>

            <div className="mt-4 flex flex-col gap-1 border-t border-navy-900/5 pt-4 dark:border-white/5">
              {auth?.user ? (
                <>
                  <Link href={route('profile.edit')} className="flex items-center gap-2 py-1.5 text-sm text-navy-900/70 dark:text-lavender-50/70">
                    <UserCircle size={16} /> {auth.user.name}
                  </Link>
                  <Link href={route('logout')} method="post" as="button" className="flex items-center gap-2 py-1.5 text-sm text-navy-900/70 dark:text-lavender-50/70">
                    <LogOut size={16} /> Log out
                  </Link>
                </>
              ) : (
                <>
                  <Link href={route('login')} className="py-1.5 text-sm font-semibold text-navy-900/70 dark:text-lavender-50/70">Log in</Link>
                  <Link href={route('register')} className="btn-primary mt-1 w-full justify-center !py-2.5">Sign up</Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="mt-24 border-t border-navy-900/5 dark:border-white/5 bg-white dark:bg-navy-800">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-navy-900/50 dark:text-lavender-50/50 sm:px-6">
          © {new Date().getFullYear()} Smart Yacht Event Planner & Memory Vault. All rights reserved.
        </div>
      </footer>
    </div>
  );
}