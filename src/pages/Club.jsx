import { Star, Shield, Gem, Popcorn, Ticket, Cake, CreditCard, ArrowRight } from 'lucide-react'
import { MEMBERSHIP_TIERS, REWARD_MILESTONES, PRIVILEGES } from '../data/users'
import { useAuth } from '../context/AuthContext'
import { useLoyalty } from '../context/LoyaltyContext'
import Button from '../components/ui/Button'

const TIER_ICON = { silver: Shield, gold: Star, platinum: Gem }
const PRIV_ICON = { popcorn: Popcorn, ticket: Ticket, cake: Cake, 'credit-card': CreditCard }

export default function Club() {
  const { isAuthenticated, user } = useAuth()
  const { loyalty, currentTier, nextTier, pointsToNextTier, progressPercent } = useLoyalty()

  const nextMilestone = REWARD_MILESTONES.find((m) => m.points > loyalty.points) || REWARD_MILESTONES[REWARD_MILESTONES.length - 1]
  const prevPoints = REWARD_MILESTONES[REWARD_MILESTONES.indexOf(nextMilestone) - 1]?.points || 0
  const milestonePct = Math.min(100, Math.round(((loyalty.points - prevPoints) / (nextMilestone.points - prevPoints)) * 100))
  const milestonePointsAway = Math.max(0, nextMilestone.points - loyalty.points)

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-28 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted mb-1">Membership Profile</p>
          <h1 className="font-display font-bold text-3xl">{isAuthenticated ? user.name : 'Join Club TicketPasa'}</h1>
          {isAuthenticated && (
            <p className="text-muted text-sm mt-1">
              Member since {new Date(loyalty.memberSince).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          )}
        </div>
        {isAuthenticated ? (
          <div className="bg-card border border-gold/40 rounded-2xl px-6 py-4 flex items-center gap-3">
            <Star className="text-gold fill-gold" size={22} />
            <div>
              <p className="text-xs text-muted uppercase">Total Balance</p>
              <p className="font-display font-bold text-2xl text-gold">{loyalty.points.toLocaleString()} <span className="text-sm text-white">PTS</span></p>
            </div>
          </div>
        ) : (
          <Button to="/login" size="lg">Login / Register <ArrowRight size={16} /></Button>
        )}
      </div>

      <h2 className="font-display font-bold text-xl mb-5">Membership Tiers</h2>
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        {MEMBERSHIP_TIERS.map((tier) => {
          const Icon = TIER_ICON[tier.id]
          const isCurrent = isAuthenticated && tier.id === currentTier.id
          return (
            <div
              key={tier.id}
              className={`rounded-2xl p-6 border flex flex-col transition-shadow ${
                isCurrent ? 'bg-gold text-black border-gold shadow-[0_0_35px_rgba(245,197,24,0.45)]' : 'bg-card border-border'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon size={26} className={isCurrent ? 'text-black' : 'text-gold'} />
                {isCurrent && <span className="text-[11px] font-bold bg-black/15 px-2 py-0.5 rounded-full">CURRENT TIER</span>}
                {!isCurrent && <span className="text-[11px] font-bold text-muted uppercase">{tier.id === 'silver' ? 'Base Tier' : 'Elite Tier'}</span>}
              </div>
              <h3 className="font-display font-bold text-xl mb-2">{tier.name}</h3>
              <ul className={`text-sm flex flex-col gap-1.5 mb-4 flex-1 ${isCurrent ? 'text-black/80' : 'text-white/70'}`}>
                {tier.perks.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${isCurrent ? 'bg-black/60' : 'bg-gold'}`} />
                    {p}
                  </li>
                ))}
              </ul>
              <p className={`text-xs font-semibold ${isCurrent ? 'text-black/60' : 'text-muted'}`}>{tier.range}</p>
            </div>
          )
        })}
      </div>

      {isAuthenticated && (
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-14">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-xl">Tier Progress</h2>
            <span className="text-sm font-semibold text-gold">{currentTier.name}{nextTier ? ` → ${nextTier.name}` : ' (Top Tier)'}</span>
          </div>
          <div className="h-2.5 bg-white/10 rounded-full overflow-hidden mb-3">
            <div className="h-full bg-gold rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="text-sm text-muted">
            {nextTier ? (
              <>You need <span className="text-gold font-bold">{pointsToNextTier.toLocaleString()} more points</span> to reach {nextTier.name} tier.</>
            ) : (
              'You’ve reached the highest membership tier — enjoy every Platinum privilege!'
            )}
          </p>

          <div className="border-t border-border mt-6 pt-6">
            <h3 className="font-display font-bold text-lg mb-5">Next Reward Milestone</h3>
            <div className="relative pt-2">
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gold rounded-full transition-all" style={{ width: `${milestonePct}%` }} />
              </div>
              <div className="flex justify-between mt-3">
                {REWARD_MILESTONES.map((m) => (
                  <div key={m.points} className="flex flex-col items-center text-center" style={{ width: `${100 / REWARD_MILESTONES.length}%` }}>
                    <span className={`w-2.5 h-2.5 rounded-full mb-1.5 ${loyalty.points >= m.points ? 'bg-gold' : 'bg-white/20'}`} />
                    <span className="text-xs font-semibold">{m.points.toLocaleString()}</span>
                    <span className="text-[11px] text-muted">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-center text-sm text-muted mt-6">
              You are only <span className="text-gold font-bold">{milestonePointsAway.toLocaleString()} points</span> away from your next reward!
            </p>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-bold text-xl">Your Privileges</h2>
        <button className="text-sm font-semibold text-gold hover:underline cursor-pointer">View All Benefits</button>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        {PRIVILEGES.map((p) => {
          const Icon = PRIV_ICON[p.icon]
          return (
            <div key={p.title} className="bg-card border border-border rounded-2xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-gold" />
              </div>
              <div>
                <p className="font-semibold">{p.title}</p>
                <p className="text-sm text-muted">{p.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
