import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AdminUsersIndex({ users, roles, filters }) {
  const { data, setData, get } = useForm({ q: filters.q ?? '' });

  const search = (e) => {
    e.preventDefault();
    get(route('admin.users.index'), { preserveState: true });
  };

  const updateUser = (user, field, value) => {
    router.patch(route('admin.users.update', user.id), {
      role_id: field === 'role_id' ? value : user.role_id,
      is_active: field === 'is_active' ? value : user.is_active,
    }, { preserveScroll: true });
  };

  return (
    <AdminLayout>
      <Head title="Manage Users" />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="mt-6 flex items-center justify-between">
          <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Users</h1>
          <form onSubmit={search}>
            <input
              value={data.q}
              onChange={(e) => setData('q', e.target.value)}
              placeholder="Search name or email…"
              className="input-field w-64"
            />
          </form>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl2 bg-white dark:bg-navy-800 shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-lavender-100 dark:bg-navy-950 text-xs uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-900/5">
              {users.data.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3 font-medium text-navy-900 dark:text-lavender-50">{u.name}</td>
                  <td className="px-5 py-3 text-navy-900/60 dark:text-lavender-50/60">{u.email}</td>
                  <td className="px-5 py-3">
                    <select
                      value={u.role_id ?? ''}
                      onChange={(e) => updateUser(u, 'role_id', e.target.value)}
                      className="rounded-lg border border-navy-900/10 dark:border-white/10 px-2 py-1 text-sm"
                    >
                      {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-3">
                    <input
                      type="checkbox"
                      checked={!!u.is_active}
                      onChange={(e) => updateUser(u, 'is_active', e.target.checked)}
                      className="h-4 w-4 rounded text-indigo-600 dark:text-indigo-300"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}