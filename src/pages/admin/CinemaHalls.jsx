import { useOutletContext } from 'react-router-dom'
import { useState } from 'react'
import { Plus, Accessibility, Car, UtensilsCrossed, Pencil, Trash2 } from 'lucide-react'
import AdminTopbar from '../../components/layout/AdminTopbar'
import Button from '../../components/ui/Button'
import NepalMap from '../../components/map/NepalMap'
import { CINEMAS, CITIES } from '../../data/cinemas'

const ACCESS_ICONS = { wheelchair: Accessibility, parking: Car, foodcourt: UtensilsCrossed }

export default function AdminCinemaHalls() {
  const { openMobileSidebar } = useOutletContext()
  const [toggles, setToggles] = useState({ Kathmandu: { wheelchair: true, visual: true }, Pokhara: { wheelchair: false, visual: true } })

  return (
    <div>
      <AdminTopbar placeholder="Search cinema halls..." onMenuClick={openMobileSidebar} />
      <div className="p-4 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl">Cinema Halls Management</h1>
            <p className="text-sm text-muted">Configure physical locations, screens, and seating capacities across the TicketPasa network.</p>
          </div>
          <Button><Plus size={15} /> Add Location</Button>
        </div>

        <div className="flex flex-wrap gap-8 bg-card border border-border rounded-2xl p-5 mb-6 text-sm">
          <div><p className="text-muted text-xs uppercase mb-1">Total Halls</p><p className="font-display font-bold text-2xl">{CINEMAS.length}</p></div>
          <div><p className="text-muted text-xs uppercase mb-1">Active Cities</p><p className="font-display font-bold text-2xl">{CITIES.length}</p></div>
          <div><p className="text-muted text-xs uppercase mb-1">Total Screens</p><p className="font-display font-bold text-2xl">{CINEMAS.reduce((s, c) => s + c.screens, 0)}</p></div>
          <div><p className="text-muted text-xs uppercase mb-1">System Capacity</p><p className="font-display font-bold text-2xl">{(CINEMAS.reduce((s, c) => s + c.capacity, 0) / 1000).toFixed(1)}k</p></div>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted border-b border-border">
                  <th className="py-3 px-6">Cinema Name</th>
                  <th className="py-3 px-3">City</th>
                  <th className="py-3 px-3">Screens</th>
                  <th className="py-3 px-3">Capacity</th>
                  <th className="py-3 px-3">Accessibility</th>
                  <th className="py-3 px-6">Actions</th>
                </tr>
              </thead>
              <tbody>
                {CINEMAS.map((c) => (
                  <tr key={c.id} className="border-b border-border/60">
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <img src={c.image} alt="" className="w-14 h-9 object-cover rounded-md" />
                        <div>
                          <p className="font-medium">{c.name}</p>
                          <p className="text-xs text-muted">{c.address}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted">{c.city}</td>
                    <td className="py-3 px-3">{String(c.screens).padStart(2, '0')} Screens</td>
                    <td className="py-3 px-3">{c.capacity} Seats</td>
                    <td className="py-3 px-3">
                      <div className="flex gap-1.5">
                        {c.accessibility.map((a) => {
                          const Icon = ACCESS_ICONS[a]
                          return <Icon key={a} size={14} className="text-muted" />
                        })}
                      </div>
                    </td>
                    <td className="py-3 px-6">
                      <div className="flex gap-3">
                        <button className="text-muted hover:text-gold cursor-pointer"><Pencil size={15} /></button>
                        <button className="text-muted hover:text-cancelled cursor-pointer"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 text-xs text-muted">Showing {CINEMAS.length} of {CINEMAS.length} cinema halls</div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl p-5">
            <p className="font-bold mb-1">Accessibility Toggle Center</p>
            <p className="text-xs text-muted mb-4">Quickly enable/disable accessibility features for all halls in a city.</p>
            <div className="flex flex-col gap-4">
              {Object.entries(toggles).map(([city, opts]) => (
                <div key={city} className="flex items-center justify-between bg-white/5 rounded-xl p-3">
                  <span className="text-sm font-medium">{city} District</span>
                  <div className="flex gap-4">
                    {Object.entries(opts).map(([key, val]) => (
                      <label key={key} className="flex items-center gap-2 text-xs text-muted cursor-pointer capitalize">
                        {key}
                        <button
                          onClick={() => setToggles((t) => ({ ...t, [city]: { ...t[city], [key]: !val } }))}
                          className={`w-8 h-4.5 rounded-full relative transition-colors cursor-pointer ${val ? 'bg-gold' : 'bg-white/10'}`}
                        >
                          <span className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white transition-transform ${val ? 'translate-x-3.5' : ''}`} />
                        </button>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5">
            <p className="font-bold mb-3">Location Density</p>
            <NepalMap pins={CINEMAS} className="aspect-16/10" />
          </div>
        </div>
      </div>
    </div>
  )
}
