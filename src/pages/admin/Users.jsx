import { useOutletContext } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import AdminTopbar from '../../components/layout/AdminTopbar'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import { Pill, StatusBadge } from '../../components/ui/Badge'
import { ADMIN_USERS } from '../../data/users'

const TIERS = ['All Tiers', 'Silver', 'Gold', 'Platinum']

export default function AdminUsers() {
  const { openMobileSidebar } = useOutletContext()
  const [tier, setTier] = useState('All Tiers')

  const filtered = useMemo(() => (tier === 'All Tiers' ? ADMIN_USERS : ADMIN_USERS.filter((u) => u.tier === tier)), [tier])

  return (
    <div>
      <AdminTopbar placeholder="Search users by name or email..." onMenuClick={openMobileSidebar} />
      <div className="p-4 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl">User Directory</h1>
            <p className="text-sm text-muted">Manage and audit your cinematic community across all membership levels.</p>
          </div>
          <div className="flex gap-2">
            <select value={tier} onChange={(e) => setTier(e.target.value)} className="bg-card border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-gold cursor-pointer">
              {TIERS.map((t) => <option key={t}>{t}</option>)}
            </select>
            <Button size="sm"><Plus size={13} /> Create User</Button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div className="bg-card border border-border rounded-2xl p-5"><p className="text-xs text-muted uppercase mb-1">Total Users</p><p className="font-display font-bold text-2xl">12,842</p><p className="text-[11px] text-confirmed mt-1">+185 this month</p></div>
          <div className="bg-gold text-black rounded-2xl p-5"><p className="text-xs uppercase mb-1 opacity-70">Gold Tier Members</p><p className="font-display font-bold text-2xl">1,240</p><p className="text-[11px] mt-1 opacity-70">Premium Experience Active</p></div>
          <div className="bg-card border border-border rounded-2xl p-5"><p className="text-xs text-muted uppercase mb-1">Active Bookings</p><p className="font-display font-bold text-2xl">432</p><p className="text-[11px] text-muted mt-1">Current screening cycle</p></div>
          <div className="bg-card border border-border rounded-2xl p-5"><p className="text-xs text-muted uppercase mb-1">New Signups</p><p className="font-display font-bold text-2xl">82</p><p className="text-[11px] text-muted mt-1">Last 24 hours</p></div>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted border-b border-border">
                  <th className="py-3 px-6">User Profile</th>
                  <th className="py-3 px-3">Role</th>
                  <th className="py-3 px-3">Loyalty Tier</th>
                  <th className="py-3 px-3">Bookings</th>
                  <th className="py-3 px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id} className="border-b border-border/60">
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <Avatar name={u.name} size={32} />
                        <div>
                          <p className="font-medium">{u.name}</p>
                          <p className="text-xs text-muted">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3"><Pill tone={u.role === 'Admin' ? 'gold' : 'subtle'}>{u.role}</Pill></td>
                    <td className="py-3 px-3"><Pill tone="subtle">{u.tier}</Pill></td>
                    <td className="py-3 px-3">{u.bookings}</td>
                    <td className="py-3 px-6"><StatusBadge status={u.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 text-xs text-muted">Showing {filtered.length} of 12,842 users</div>
        </div>
      </div>
    </div>
  )
}
