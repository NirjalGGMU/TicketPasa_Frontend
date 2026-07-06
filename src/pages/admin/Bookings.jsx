import { useOutletContext } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { Download, SlidersHorizontal, Eye, HelpCircle } from 'lucide-react'
import AdminTopbar from '../../components/layout/AdminTopbar'
import Button from '../../components/ui/Button'
import { StatusBadge } from '../../components/ui/Badge'
import { BOOKINGS, ADMIN_LOGS } from '../../data/bookings'

const STATUS_FILTERS = ['All', 'Confirmed', 'Pending', 'Cancelled']

export default function AdminBookings() {
  const { openMobileSidebar } = useOutletContext()
  const [status, setStatus] = useState('All')

  const filtered = useMemo(() => (status === 'All' ? BOOKINGS : BOOKINGS.filter((b) => b.status === status)), [status])
  const totalRevenue = BOOKINGS.reduce((s, b) => (b.status !== 'Cancelled' ? s + b.amount : s), 0)
  const cancellations = BOOKINGS.filter((b) => b.status === 'Cancelled').length
  const pending = BOOKINGS.filter((b) => b.status === 'Pending').length

  return (
    <div>
      <AdminTopbar placeholder="Search by Transaction ID or Customer..." onMenuClick={openMobileSidebar} />
      <div className="p-4 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl">Bookings</h1>
            <p className="text-sm text-muted">Track and manage all movie ticket transactions across cinemas.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><SlidersHorizontal size={13} /> Filter</Button>
            <Button size="sm"><Download size={13} /> Export CSV</Button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div className="bg-card border border-border rounded-2xl p-5"><p className="text-xs text-muted uppercase mb-1">Total Revenue</p><p className="font-display font-bold text-2xl">NPR {totalRevenue.toLocaleString()}</p></div>
          <div className="bg-card border border-border rounded-2xl p-5"><p className="text-xs text-muted uppercase mb-1">Tickets Sold</p><p className="font-display font-bold text-2xl">1,284</p></div>
          <div className="bg-card border border-border rounded-2xl p-5"><p className="text-xs text-muted uppercase mb-1">Pending Approvals</p><p className="font-display font-bold text-2xl">{pending}</p></div>
          <div className="bg-card border border-border rounded-2xl p-5"><p className="text-xs text-muted uppercase mb-1">Cancellations</p><p className="font-display font-bold text-2xl text-cancelled">{cancellations}</p></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl overflow-hidden">
            <div className="flex gap-2 p-4 border-b border-border">
              {STATUS_FILTERS.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    status === s ? 'bg-gold text-black border-gold' : 'border-border text-white/70 hover:border-gold/40'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase text-muted border-b border-border">
                    <th className="py-3 px-4">Transaction</th>
                    <th className="py-3 px-3">Movie</th>
                    <th className="py-3 px-3">Customer</th>
                    <th className="py-3 px-3">Amount</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b) => (
                    <tr key={b.id} className="border-b border-border/60">
                      <td className="py-3 px-4 font-medium">#{b.id}</td>
                      <td className="py-3 px-3">{b.movie}</td>
                      <td className="py-3 px-3 text-muted">{b.customer}</td>
                      <td className="py-3 px-3">NPR {b.amount.toLocaleString()}</td>
                      <td className="py-3 px-3"><StatusBadge status={b.status} /></td>
                      <td className="py-3 px-4"><button className="text-muted hover:text-gold cursor-pointer"><Eye size={15} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 text-xs text-muted">Showing 1 to {filtered.length} of 1,284 entries</div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-bold mb-4 text-sm">Recent Logs</h3>
              <div className="flex flex-col gap-3">
                {ADMIN_LOGS.map((log) => (
                  <div key={log.id} className="flex gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${log.tone === 'success' ? 'bg-confirmed' : log.tone === 'danger' ? 'bg-cancelled' : 'bg-muted'}`} />
                    <div>
                      <p className="text-xs">{log.text}</p>
                      <p className="text-[10px] text-muted">{log.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-gold/30 rounded-2xl p-5 text-center">
              <HelpCircle className="text-gold mx-auto mb-2" size={22} />
              <p className="font-bold text-sm mb-1">Need Help?</p>
              <p className="text-xs text-muted mb-4">Contact TicketPasa technical support for any system-wide issues or booking discrepancies.</p>
              <Button variant="outline" size="sm" className="w-full">Submit Support Ticket</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
