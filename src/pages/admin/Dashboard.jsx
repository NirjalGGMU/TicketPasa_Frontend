import { useOutletContext } from 'react-router-dom'
import { DollarSign, Film, Building2, Download, Plus } from 'lucide-react'
import AdminTopbar from '../../components/layout/AdminTopbar'
import StatTile from '../../components/ui/StatTile'
import VerticalBarChart from '../../components/admin/VerticalBarChart'
import { StatusBadge } from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { REVENUE_BY_MONTH, LIVE_OCCUPANCY } from '../../data/analytics'
import { BOOKINGS } from '../../data/bookings'

export default function Dashboard() {
  const { openMobileSidebar } = useOutletContext()

  return (
    <div>
      <AdminTopbar placeholder="Search screenings, movies, or users..." onMenuClick={openMobileSidebar} />
      <div className="p-4 md:p-8">
        <h1 className="font-display font-bold text-2xl mb-6">Super Admin Dashboard</h1>

        <div className="grid sm:grid-cols-3 gap-5 mb-8">
          <StatTile icon={DollarSign} label="Total Sales" value="NPR 4.2M" trend={12.5} trendLabel="Fiscal year performance" badge="+12.5%" />
          <StatTile icon={Film} label="Active Screenings" value="184" badge="Active" />
          <StatTile icon={Building2} label="Occupancy Rate" value="78.4%" badge="Optimal" progress={78} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-card border border-gold/30 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-bold">Revenue Analytics</h3>
                <p className="text-xs text-muted">Comparative monthly performance in NPR (millions)</p>
              </div>
            </div>
            <VerticalBarChart data={REVENUE_BY_MONTH} seriesALabel="Current Year" seriesBLabel="Last Year" />
          </div>

          <div className="bg-card border border-gold/30 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-confirmed animate-pulse" />
              <h3 className="font-bold text-sm">Live Occupancy</h3>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              {LIVE_OCCUPANCY.map((o) => (
                <div key={o.movie}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{o.movie}</span>
                    <span className="text-gold font-semibold">{o.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-1">
                    <div className="h-full bg-gold rounded-full" style={{ width: `${o.pct}%` }} />
                  </div>
                  <p className="text-[11px] text-muted">{o.hall}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-4">View All Halls</Button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between p-6 pb-4">
            <h3 className="font-bold">Recent Bookings</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm"><Download size={13} /> Export CSV</Button>
              <Button size="sm"><Plus size={13} /> New Booking</Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted border-y border-border">
                  <th className="py-3 px-6">Transaction ID</th>
                  <th className="py-3 px-3">Movie / Venue</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Date/Time</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {BOOKINGS.map((b) => (
                  <tr key={b.id} className="border-b border-border/60">
                    <td className="py-3.5 px-6 font-medium">#{b.id}</td>
                    <td className="py-3.5 px-3">
                      <p>{b.movie}</p>
                      <p className="text-xs text-muted">{b.cinema}</p>
                    </td>
                    <td className="py-3.5 px-3 text-muted">{b.customer}</td>
                    <td className="py-3.5 px-3 text-muted">{b.date} · {b.time}</td>
                    <td className="py-3.5 px-3 font-medium">NPR {b.amount.toLocaleString()}</td>
                    <td className="py-3.5 px-6"><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between p-4 text-xs text-muted">
            <span>Showing {BOOKINGS.length} of 2,451 results</span>
          </div>
        </div>
      </div>
    </div>
  )
}
