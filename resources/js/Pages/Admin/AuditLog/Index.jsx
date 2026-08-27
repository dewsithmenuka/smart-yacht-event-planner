import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';

export default function AdminAuditLogIndex({ logs }) {
  return (
    <AppLayout>
      <Head title="Audit Log" />
      <div className="mx-auto max-w-5xl px-6 py-12">
        <AdminNav active="audit-log" />
        <h1 className="mt-6 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Audit log</h1>

        <div className="mt-6 overflow-hidden rounded-xl2 bg-white dark:bg-navy-800 shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-lavender-100 dark:bg-navy-950 text-xs uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
              <tr>
                <th className="px-5 py-3">User</th>
                <th className="px-5 py-3">Action</th>
                <th className="px-5 py-3">Subject</th>
                <th className="px-5 py-3">IP</th>
                <th className="px-5 py-3">When</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-900/5">
              {logs.data.map((log) => (
                <tr key={log.id}>
                  <td className="px-5 py-3 font-medium text-navy-900 dark:text-lavender-50">{log.user?.name ?? 'System'}</td>
                  <td className="px-5 py-3"><code className="text-xs text-indigo-700 dark:text-indigo-300">{log.action}</code></td>
                  <td className="px-5 py-3 text-navy-900/60 dark:text-lavender-50/60">
                    {log.subject_type ? `${log.subject_type.split('\\').pop()} #${log.subject_id}` : '—'}
                  </td>
                  <td className="px-5 py-3 text-navy-900/40 dark:text-lavender-50/40">{log.ip_address}</td>
                  <td className="px-5 py-3 text-navy-900/40 dark:text-lavender-50/40">{log.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
