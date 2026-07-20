import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { MapPin, Phone, Ticket, Users } from 'lucide-react'
import { p } from '../data/images'
import NepalMap from '../components/map/NepalMap'
import Button from '../components/ui/Button'
import { FieldGroup, Input, Textarea, Select } from '../components/ui/Field'

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Enter a valid email address'),
  subject: z.string(),
  message: z.string().min(10, 'Message should be at least 10 characters'),
})

const OFFICES = [
  { id: 'ktm', x: 52, y: 46, name: 'Kathmandu Office', address: 'Level 5, Cinema Heights, Durbar Marg, Kathmandu, Nepal', phone: '+977-1-4400XXX' },
  { id: 'pkr', x: 30, y: 52, name: 'Pokhara Office', address: 'Lakeside Hub, Ward 6, Pokhara, Nepal', phone: '+977-61-53XXXX' },
]

export default function AboutContact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { subject: 'General Inquiry' },
  })

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 700))
    toast.success('Message sent! We will get back to you shortly.')
    reset({ fullName: '', email: '', subject: 'General Inquiry', message: '' })
  }

  return (
    <div className="pt-16">
      <section className="relative h-[52vh] min-h-[380px] flex items-end">
        <img src={p('ornateGoldTheater', 1920, 1080)} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/70 to-black/30" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 pb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Our Legacy</p>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl max-w-xl mb-4">Redefining the Cinematic Journey in Nepal</h1>
          <p className="text-white/75 max-w-xl text-sm md:text-base">
            TicketPasa was born from a simple dream: to make the magic of the big screen accessible to everyone with a single tap.
            We aren’t just a booking platform; we are the bridge between you and the stories that move the world.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-gold font-bold text-sm uppercase tracking-wide mb-3">Our Mission</h2>
          <p className="text-white/80 leading-relaxed">
            To empower movie enthusiasts with a seamless, world-class digital ticketing ecosystem that enhances the theater experience
            through technology, exclusive rewards, and an unwavering commitment to our users. We strive to bring the latest blockbusters
            and local masterpieces to the fingertips of millions across the nation.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="bg-card border border-border rounded-2xl p-6 flex items-center gap-4">
            <Ticket className="text-gold" size={28} />
            <div>
              <p className="font-display font-bold text-2xl">50+</p>
              <p className="text-xs text-muted uppercase tracking-wide">Partner Cinemas</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 flex items-center gap-4">
            <Users className="text-gold" size={28} />
            <div>
              <p className="font-display font-bold text-2xl">1M+</p>
              <p className="text-xs text-muted uppercase tracking-wide">Tickets Sold</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-display font-bold text-2xl mb-5">Our Headquarters</h2>
          <div className="flex flex-col gap-5">
            {OFFICES.map((o) => (
              <div key={o.id} className="flex gap-3">
                <MapPin className="text-gold shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="font-semibold">{o.name}</p>
                  <p className="text-sm text-muted">{o.address}</p>
                  <p className="text-sm text-muted flex items-center gap-1.5 mt-1">
                    <Phone size={12} /> {o.phone}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <NepalMap pins={OFFICES} className="aspect-16/10" />
          <p className="text-sm text-muted text-center">Visit us Monday - Friday: 9AM to 6PM</p>
        </div>
      </section>

      <section id="contact" className="max-w-3xl mx-auto px-4 md:px-8 pb-20">
        <h2 className="font-display font-bold text-2xl md:text-3xl text-center mb-2">Get in Touch</h2>
        <p className="text-muted text-center mb-8">Have a question or feedback? We’d love to hear from you.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col gap-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <FieldGroup label="Full Name" required error={errors.fullName?.message}>
              <Input placeholder="John Doe" {...register('fullName')} error={!!errors.fullName} />
            </FieldGroup>
            <FieldGroup label="Email Address" required error={errors.email?.message}>
              <Input placeholder="john@example.com" {...register('email')} error={!!errors.email} />
            </FieldGroup>
          </div>
          <FieldGroup label="Subject">
            <Select {...register('subject')}>
              <option>General Inquiry</option>
              <option>Booking Issue</option>
              <option>Corporate Bookings</option>
              <option>Partnership</option>
            </Select>
          </FieldGroup>
          <FieldGroup label="Your Message" required error={errors.message?.message}>
            <Textarea placeholder="Tell us how we can help..." {...register('message')} error={!!errors.message} />
          </FieldGroup>
          <Button type="submit" size="lg" disabled={isSubmitting} className="self-start">
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </section>

      <section className="bg-card border-y border-border py-16 text-center px-4">
        <h2 className="font-display font-bold text-2xl md:text-3xl mb-3">Ready for the Show?</h2>
        <p className="text-muted max-w-md mx-auto mb-6">Skip the queue and secure the best seats for the latest releases. Your cinematic adventure starts here.</p>
        <Button to="/now-showing" size="lg">Book Now</Button>
      </section>
    </div>
  )
}
