import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatusBadge from '@/Components/StatusBadge';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Anchor, DollarSign, ListChecks, Ship, Users } from 'lucide-react';

const STAT_CARDS = [
  { key: 'totalUsers', label: 'Users', icon: Users },
  { key: 'totalYachts', label: 'Yachts', icon: Ship },
  { key: 'totalBookings', label: 'Bookings', icon: Anchor },
  { key: 'revenue', label: 'Revenue', icon: DollarSign, prefix: '$' },
  { key: 'pendingApprovals', label: 'Pending', icon: ListChecks },
];

export default function AdminDashboard({ stats, recentBookings }) {
  const chartData = recentBookings.map((b) => ({
    name: b.reference.replace('SYE-', ''),
    total: Number(b.total_price),
  }));

  return (
    <AppLayout>
      <Head title="Admin Dashboard" />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">Admin overview</h1>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {STAT_CARDS.map(({ key, label, icon: Icon, prefix }) => (
            <div key={key} className="surface-card p-5">
              <Icon size={18} className="text-indigo-600 dark:text-indigo-300" />
              <p className="mt-3 text-2xl font-semibold text-navy-900 dark:text-lavender-50">
                {prefix ?? ''}{Number(stats[key]).toLocaleString()}
              </p>
              <p className="text-xs text-navy-900/50 dark:text-lavender-50/50">{label}</p>
            </div>
          ))}
        </div>

        <section className="mt-10 surface-card p-6">
          <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Recent booking values</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#1E2340' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#1E2340' }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#EEF1FB' }} />
                <Bar dataKey="total" fill="#3D3F94" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Recent bookings</h2>
          <div className="mt-3 overflow-hidden rounded-xl2 bg-white dark:bg-navy-800 shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-lavender-100 dark:bg-navy-950 text-xs uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
                <tr>
                  <th className="px-5 py-3">Reference</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Yacht</th>
                  <th className="px-5 py-3">Total</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-900/5">
                {recentBookings.map((b) => (
                  <tr key={b.id}>
                    <td className="px-5 py-3 font-medium text-navy-900 dark:text-lavender-50">{b.reference}</td>
                    <td className="px-5 py-3">{b.user?.name}</td>
                    <td className="px-5 py-3">{b.yacht?.name}</td>
                    <td className="px-5 py-3">${Number(b.total_price).toLocaleString()}</td>
                    <td className="px-5 py-3"><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
