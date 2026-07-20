import { useOutletContext } from 'react-router-dom'
import { Download } from 'lucide-react'
import AdminTopbar from '../../components/layout/AdminTopbar'
import StatTile from '../../components/ui/StatTile'
import VerticalBarChart from '../../components/admin/VerticalBarChart'
import HorizontalBarList from '../../components/admin/HorizontalBarList'
import NepalMap from '../../components/map/NepalMap'
import Button from '../../components/ui/Button'
import { DollarSign, Ticket, Building2, Sparkles } from 'lucide-react'
import { POPULAR_MOVIES_BY_VOLUME, REGIONAL_REVENUE, CHAIN_COMPARISON } from '../../data/analytics'
import { CINEMAS } from '../../data/cinemas'

export default function AdminAnalytics() {
  const { openMobileSidebar } = useOutletContext()

  return (
    <div>
      <AdminTopbar placeholder="Search analytics, revenue, reports..." onMenuClick={openMobileSidebar} />
      <div className="p-4 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl">Performance Hub</h1>
            <p className="text-sm text-muted">Detailed insights into theater performance and ticket sales across Nepal.</p>
          </div>
          <div className="flex gap-2">
            <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-gold cursor-pointer">
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>This Year</option>
            </select>
            <Button size="sm"><Download size={13} /> Export CSV</Button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatTile icon={DollarSign} label="Total Revenue" value="NPR 14.2M" trend={12.5} trendLabel="vs last period" />
          <StatTile icon={Ticket} label="Tickets Sold" value="24,500" trend={8.2} trendLabel="vs last period" />
          <StatTile icon={Building2} label="Avg. Occupancy" value="68%" trend={0} trendLabel="Stable" />
          <StatTile icon={Sparkles} label="Club Sign-Ups" value="1,120" badge="Premium Growth" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-1">Popular Movies by Volume</h3>
            <p className="text-xs text-muted mb-5">Ticket sales across all cinemas</p>
            <HorizontalBarList data={POPULAR_MOVIES_BY_VOLUME} />
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-1">Revenue Share by Region</h3>
            <p className="text-xs text-muted mb-5">In NPR millions</p>
            <VerticalBarChart data={REGIONAL_REVENUE} seriesALabel="Current Period" seriesBLabel="Previous Period" height={180} />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-1">Chain Comparison</h3>
            <p className="text-xs text-muted mb-5">Tickets sold by cinema chain, this month</p>
            <HorizontalBarList data={CHAIN_COMPARISON} />
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-3">Sales Distribution</h3>
            <NepalMap pins={CINEMAS} className="aspect-video mb-3" />
            <div className="flex justify-between text-sm">
              <span className="text-muted">Active Cinemas <span className="text-white font-semibold">{CINEMAS.length} Venues</span></span>
              <span className="text-muted">Top Venue <span className="text-white font-semibold">QFX Civil Mall</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
