import { useState, useEffect, useRef } from 'react'
import {
  Smile, Scissors, Weight, Stethoscope,
  MapPin, Phone, Clock, BadgeCheck,
  Shield, Award, Star, ChevronDown, ChevronUp
} from 'lucide-react'

// ─── Fonts & Animations ───────────────────────────────────────────────────────
const FONTS_STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
html { scroll-behavior: smooth; }
* { box-sizing: border-box; }

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes slideRight {
  from { opacity: 0; transform: translateX(-50px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes slideLeft {
  from { opacity: 0; transform: translateX(50px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.93); }
  to   { opacity: 1; transform: scale(1); }
}
.anim-hidden        { opacity: 0; }
.animate-fade-up    { animation: fadeUp    0.7s ease forwards; }
.animate-fade-in    { animation: fadeIn    0.6s ease forwards; }
.animate-slide-right{ animation: slideRight 0.7s ease forwards; }
.animate-slide-left { animation: slideLeft  0.7s ease forwards; }
.animate-scale-in   { animation: scaleIn   0.65s ease forwards; }
`

// ─── Theme ────────────────────────────────────────────────────────────────────
const NAVY   = '#0B1F3A'
const GOLD   = '#C9A84C'
const CREAM  = '#FAF6F0'
const LGOLD  = '#F5EDD8'
const WHITE  = '#FFFFFF'

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useReveal(cls = 'animate-fade-up', delay = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => { el.classList.remove('anim-hidden'); el.classList.add(cls) }, delay)
        obs.unobserve(el)
      }
    }, { threshold: 0.12 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [cls, delay])
  return ref
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Home',      href: '#hero' },
  { label: 'Services',  href: '#services' },
  { label: 'About',     href: '#about' },
  { label: 'Reviews',   href: '#reviews' },
  { label: 'FAQ',       href: '#faq' },
]

const SERVICES = [
  {
    id: 'dental',
    label: 'Dental Services',
    Icon: Smile,
    color: '#E8F4FD',
    items: ['Hollywood Smile Design', 'Dental Implants', 'Aligners & Braces', 'Veneers & Laminates', 'Teeth Whitening', 'Painless RCT', 'OPG Radiograph', 'Painless Extraction'],
    image: 'https://images.pexels.com/photos/3845625/pexels-photo-3845625.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'skin',
    label: 'Skin Care',
    Icon: Scissors,
    color: '#FDF3E8',
    items: ['Laser Skin Rejuvenation', 'Laser Hair Removal', 'Carbon Laser Peel', 'Botox & Fillers', 'Microneedling', 'Mole & Wart Removal', 'Eyebrow Microblading', 'Permanent Makeup'],
    image: 'https://images.pexels.com/photos/3985354/pexels-photo-3985354.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'hair',
    label: 'Hair Treatments',
    Icon: Stethoscope,
    color: '#EDF8F0',
    items: ['Hair Transplant (FUE)', 'PRP Hair Treatment', 'GFC Hair Treatment', 'Hair Fall Treatment', 'Anti-Dandruff Treatment', 'Scalp Analysis', 'Trichology Consultation'],
    image: 'https://images.pexels.com/photos/5069506/pexels-photo-5069506.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'weight',
    label: 'Weight Management',
    Icon: Weight,
    color: '#F3EDF8',
    items: ['Consistent Weight Loss Program', 'Weight Gain Program', 'CoolSculpting', 'Inch Loss Treatment', 'Nutritionist Diet Plan', 'Body Contouring'],
    image: 'https://images.pexels.com/photos/4498294/pexels-photo-4498294.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
]

const AWARDS = [
  { year: '2021', title: 'Indian Achievers Award', body: 'Healthcare Excellence' },
  { year: '2021', title: 'Global Healthcare Award', body: 'International Recognition' },
  { year: '2015', title: 'ISO 9001:2015 Certified', body: 'Quality Management System' },
]

const REVIEWS = [
  { name: 'Priya S.', rating: 5, tag: 'Hair Transplant', text: 'Dr. Chahal and his team are absolutely amazing. My hair transplant results exceeded all expectations. The clinic is clean, professional, and the staff is incredibly caring.' },
  { name: 'Rahul M.', rating: 5, tag: 'Dental Services', text: 'Got my Hollywood smile done here. The transformation is unbelievable. Dr. Chahal is highly skilled and the pricing is very reasonable compared to other clinics.' },
  { name: 'Sneha K.', rating: 5, tag: 'Botox & Fillers', text: 'Very natural-looking results with Botox. The doctor took time to understand what I wanted and delivered exactly that. Will definitely come back!' },
  { name: 'Arjun T.', rating: 5, tag: 'Laser Hair Removal', text: 'Completed 6 sessions of laser hair removal. Excellent results and the staff made me feel comfortable throughout. Open till 10 PM is a huge plus!' },
  { name: 'Meera R.', rating: 5, tag: 'PRP Treatment', text: 'Noticed significant hair regrowth after PRP sessions. The clinic is well-equipped with the latest technology. Dr. Chahal is very knowledgeable and approachable.' },
  { name: 'Vikram N.', rating: 5, tag: 'Skin Care', text: 'The carbon laser peel gave my skin a completely new glow. Affordable pricing, expert doctors, and open 365 days — what more could you ask for?' },
]

const FAQ_ITEMS = [
  { q: 'What services does Dr. Chahal Aesthetic Clinic offer?', a: 'We offer a comprehensive range of services across four verticals: Dental (Hollywood smile, implants, aligners, RCT), Skin (laser treatments, Botox, fillers, microblading), Hair (transplant, PRP, GFC), and Weight Management (CoolSculpting, diet plans, inch loss).' },
  { q: 'What are the clinic timings?', a: 'We are open 365 days a year from 9 AM to 10 PM — including weekends and public holidays. We understand your schedule and ensure you always have access to quality care.' },
  { q: 'Who is Dr. Chahal?', a: 'Dr. Sukhdeep Chahal is the founder and director of Dr. Chahal Aesthetic Clinic Chain. He holds a BDS, Diploma in Orthodontics (Italy), PG Diploma in Clinical Cosmetology, PG Diploma in Medical Trichology, and PG Diploma in Lasers & Advanced Medical Aesthetics. He has 21+ years of experience.' },
  { q: 'Is the clinic ISO certified?', a: 'Yes, Dr. Chahal Aesthetic Clinic is ISO 9001:2015 certified, ensuring international quality standards in all treatments and patient care protocols.' },
  { q: 'How much do treatments cost?', a: 'We pride ourselves on offering international-quality treatments at affordable, pocket-friendly prices. Exact pricing depends on the treatment and individual needs. Visit us or call for a free consultation.' },
  { q: 'Is the clinic LGBTQ+ friendly?', a: 'Absolutely. Dr. Chahal Aesthetic Clinic is a welcoming, inclusive space for all individuals regardless of gender identity or sexual orientation.' },
]

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ scrolled, menuOpen, setMenuOpen }) {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div>
          <p style={{ fontFamily: "'Playfair Display', serif", color: scrolled ? NAVY : WHITE }}
            className="text-xl font-bold leading-tight tracking-wide">Dr. Chahal</p>
          <p style={{ fontFamily: "'Inter', sans-serif", color: GOLD }}
            className="text-xs tracking-widest uppercase">Aesthetic Clinic</p>
        </div>
        {/* Desktop nav */}
        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href}
              style={{ fontFamily: "'Inter', sans-serif", color: scrolled ? NAVY : WHITE }}
              className="text-sm hover:opacity-60 transition-opacity">{l.label}</a>
          ))}
        </div>
        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:07483463698"
            style={{ fontFamily: "'Inter', sans-serif", color: scrolled ? NAVY : WHITE }}
            className="text-sm hover:opacity-60 transition-opacity">074834 63698</a>
          <a href="#book"
            style={{ fontFamily: "'Inter', sans-serif", backgroundColor: GOLD }}
            className="text-white text-sm px-5 py-2 rounded-full hover:opacity-85 transition-opacity font-medium">
            Book Now
          </a>
        </div>
        {/* Hamburger */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke={scrolled ? NAVY : WHITE} strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4 shadow-lg">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href}
              style={{ fontFamily: "'Inter', sans-serif", color: NAVY }}
              className="text-sm hover:opacity-60" onClick={() => setMenuOpen(false)}>{l.label}</a>
          ))}
          <a href="tel:07483463698"
            style={{ fontFamily: "'Inter', sans-serif", backgroundColor: GOLD }}
            className="text-white text-sm px-5 py-2 rounded-full text-center font-medium">
            Call: 074834 63698
          </a>
        </div>
      )}
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const h1Ref  = useReveal('animate-slide-right', 0)
  const subRef = useReveal('animate-fade-up', 200)
  const btnRef = useReveal('animate-fade-up', 350)

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src="https://images.pexels.com/photos/3985354/pexels-photo-3985354.jpeg?auto=compress&cs=tinysrgb&w=1400"
          alt="Dr. Chahal Clinic" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(11,31,58,0.88) 0%, rgba(11,31,58,0.65) 60%, rgba(11,31,58,0.4) 100%)' }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="max-w-2xl">
          <div className="flex flex-wrap gap-2 mb-6">
            {['⭐ 5.0 Rating', 'ISO 9001:2015', 'Open 365 Days', 'LGBTQ+ Friendly'].map(tag => (
              <span key={tag} style={{ fontFamily: "'Inter', sans-serif", backgroundColor: 'rgba(201,168,76,0.2)', borderColor: GOLD, color: GOLD }}
                className="text-xs px-3 py-1 rounded-full border">{tag}</span>
            ))}
          </div>
          <h1 ref={h1Ref} style={{ fontFamily: "'Playfair Display', serif" }}
            className="anim-hidden text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Dr. Chahal<br />
            <span style={{ color: GOLD }}>Aesthetic Clinic</span>
          </h1>
          <p ref={subRef} style={{ fontFamily: "'Inter', sans-serif" }}
            className="anim-hidden text-lg text-white/80 mb-4 max-w-xl">
            Indiranagar's premier multi-specialty aesthetic clinic — Dental, Skin, Hair & Weight Management under one roof.
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", color: GOLD }}
            className="text-sm mb-8">The Life Plus Hospital, 266/C, 80 Feet Rd, HAL 3rd Stage, Indiranagar, Bengaluru 560075</p>
          <div ref={btnRef} className="anim-hidden flex flex-wrap gap-4">
            <a href="#book" style={{ fontFamily: "'Inter', sans-serif", backgroundColor: GOLD }}
              className="text-white px-8 py-3 rounded-full text-sm font-semibold hover:opacity-85 transition-opacity">
              Book Appointment
            </a>
            <a href="tel:07483463698" style={{ fontFamily: "'Inter', sans-serif", borderColor: WHITE, color: WHITE }}
              className="border px-8 py-3 rounded-full text-sm font-medium hover:bg-white hover:text-[#0B1F3A] transition-colors">
              Call: 074834 63698
            </a>
          </div>
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-white/30 animate-pulse"></div>
        <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-white/40 text-xs tracking-widest uppercase">Scroll</p>
      </div>
    </section>
  )
}

// ─── Stats ────────────────────────────────────────────────────────────────────
function Stats() {
  const ref = useReveal('animate-fade-up', 0)
  const stats = [
    { v: '21+', l: 'Years Experience' },
    { v: '50+', l: 'Expert Doctors' },
    { v: '5.0 ⭐', l: 'Google Rating' },
    { v: '365', l: 'Days Open' },
    { v: '4', l: 'Service Verticals' },
    { v: 'ISO', l: '9001:2015 Certified' },
  ]
  return (
    <section style={{ backgroundColor: NAVY }} className="py-12 px-6">
      <div ref={ref} className="anim-hidden max-w-7xl mx-auto grid grid-cols-3 md:grid-cols-6 gap-6 text-center">
        {stats.map(s => (
          <div key={s.l}>
            <p style={{ fontFamily: "'Playfair Display', serif", color: GOLD }} className="text-2xl md:text-3xl font-bold">{s.v}</p>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs text-white/50 mt-1 uppercase tracking-wider">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Services ─────────────────────────────────────────────────────────────────
function ServiceCard({ svc, delay }) {
  const ref = useReveal('animate-scale-in', delay)
  const [open, setOpen] = useState(false)
  return (
    <div ref={ref} className="anim-hidden rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white">
      <div className="relative h-52 overflow-hidden">
        <img src={svc.image} alt={svc.label} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(11,31,58,0.7), transparent)' }} />
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <svc.Icon size={22} color="white" />
          <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-semibold text-white">{svc.label}</h3>
        </div>
      </div>
      <div className="p-5">
        <ul className="space-y-1.5 mb-4">
          {(open ? svc.items : svc.items.slice(0, 4)).map(item => (
            <li key={item} style={{ fontFamily: "'Inter', sans-serif" }} className="text-sm text-gray-600 flex items-center gap-2">
              <Star size={11} color={GOLD} fill={GOLD} /> {item}
            </li>
          ))}
        </ul>
        {svc.items.length > 4 && (
          <button onClick={() => setOpen(!open)}
            style={{ fontFamily: "'Inter', sans-serif", color: GOLD }}
            className="text-xs font-medium hover:opacity-70 transition-opacity">
            {open ? '▲ Show less' : `▼ +${svc.items.length - 4} more treatments`}
          </button>
        )}
      </div>
    </div>
  )
}

function Services() {
  const headRef = useReveal('animate-fade-up', 0)
  return (
    <section id="services" style={{ backgroundColor: CREAM }} className="py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div ref={headRef} className="anim-hidden text-center mb-14">
          <p style={{ fontFamily: "'Inter', sans-serif", color: GOLD }} className="text-xs tracking-widest uppercase mb-2">(01) Our Services</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: NAVY }} className="text-4xl md:text-5xl font-bold mb-4">
            Complete Aesthetic Care
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-gray-500 max-w-xl mx-auto text-sm">
            Four specialised verticals under one roof — Dental, Skin, Hair & Weight Management — all at affordable prices.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => <ServiceCard key={s.id} svc={s} delay={i * 100} />)}
        </div>
      </div>
    </section>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const leftRef  = useReveal('animate-slide-right', 0)
  const rightRef = useReveal('animate-slide-left', 150)
  return (
    <section id="about" className="py-20 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div ref={leftRef} className="anim-hidden">
            <p style={{ fontFamily: "'Inter', sans-serif", color: GOLD }} className="text-xs tracking-widest uppercase mb-2">(02) About Dr. Chahal</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: NAVY }} className="text-4xl md:text-5xl font-bold mb-6">
              Dr. Sukhdeep Chahal
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-gray-600 mb-4 leading-relaxed">
              Born in Chahalanwala, Punjab, Dr. Sukhdeep Chahal started with a 2-doctor dental clinic in Bengaluru in 2004. Today, he leads a team of 50+ specialists across dental, cosmetology, trichology, dermatology, and nutrition.
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-gray-600 mb-8 leading-relaxed">
              His vision: to make medical aesthetic procedures <strong>available, affordable, and accessible</strong> to every individual — with international quality at pocket-friendly prices.
            </p>
            {/* Qualifications */}
            <div className="mb-8">
              <p style={{ fontFamily: "'Playfair Display', serif", color: NAVY }} className="font-semibold mb-3">Qualifications</p>
              <div className="flex flex-col gap-2">
                {[
                  'BDS — Bachelor of Dental Surgery',
                  'Diplomat in Orthodontics (Italy)',
                  'PG Diploma in Clinical Cosmetology',
                  'PG Diploma in Medical Trichology',
                  'PG Diploma in Lasers & Advanced Medical Aesthetics',
                  'Diploma in Clinical Dietetics & Nutrition',
                ].map(q => (
                  <div key={q} style={{ fontFamily: "'Inter', sans-serif" }} className="flex items-start gap-2 text-sm text-gray-600">
                    <Award size={14} color={GOLD} className="mt-0.5 flex-shrink-0" /> {q}
                  </div>
                ))}
              </div>
            </div>
            {/* Awards */}
            <div className="flex flex-wrap gap-3">
              {AWARDS.map(a => (
                <div key={a.title} style={{ backgroundColor: LGOLD, borderColor: GOLD }}
                  className="border rounded-xl px-4 py-3 text-center">
                  <p style={{ fontFamily: "'Playfair Display', serif", color: NAVY }} className="text-sm font-semibold">{a.title}</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", color: GOLD }} className="text-xs">{a.year} · {a.body}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Right — image mosaic */}
          <div ref={rightRef} className="anim-hidden relative h-[520px] hidden md:block">
            <img src="https://images.pexels.com/photos/29021129/pexels-photo-29021129.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Clinic treatment" className="absolute top-0 left-0 w-3/5 h-72 object-cover rounded-2xl shadow-xl" />
            <img src="https://images.pexels.com/photos/3845625/pexels-photo-3845625.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Dental treatment" className="absolute top-12 right-0 w-2/5 h-56 object-cover rounded-2xl shadow-xl" />
            <img src="https://images.pexels.com/photos/5069506/pexels-photo-5069506.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Hair treatment" className="absolute bottom-0 left-8 w-2/5 h-52 object-cover rounded-2xl shadow-xl" />
            {/* USP badge */}
            <div style={{ backgroundColor: NAVY }} className="absolute bottom-4 right-0 rounded-2xl p-4 text-center w-44 shadow-xl">
              <p style={{ fontFamily: "'Playfair Display', serif", color: GOLD }} className="text-2xl font-bold">9AM–10PM</p>
              <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-white/70 text-xs mt-1">Open 365 Days a Year</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
function Stars({ n = 5 }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={GOLD}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

function Reviews() {
  const headRef = useReveal('animate-fade-up', 0)
  return (
    <section id="reviews" style={{ backgroundColor: CREAM }} className="py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div ref={headRef} className="anim-hidden text-center mb-14">
          <p style={{ fontFamily: "'Inter', sans-serif", color: GOLD }} className="text-xs tracking-widest uppercase mb-2">(03) Reviews</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: NAVY }} className="text-4xl md:text-5xl font-bold mb-3">What Clients Say</h2>
          <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-gray-500 text-sm">5.0 ⭐ on Google · Indiranagar, Bengaluru</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => {
            const ref = useReveal('animate-scale-in', i * 90)
            return (
              <div key={i} ref={ref} className="anim-hidden bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <Stars n={r.rating} />
                <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-sm text-gray-600 italic leading-relaxed mb-4">"{r.text}"</p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <p style={{ fontFamily: "'Inter', sans-serif", color: NAVY }} className="text-sm font-semibold">{r.name}</p>
                  <span style={{ fontFamily: "'Inter', sans-serif", backgroundColor: LGOLD, color: NAVY }}
                    className="text-xs px-3 py-1 rounded-full">{r.tag}</span>
                </div>
              </div>
            )
          })}
        </div>
        <div className="text-center mt-10">
          <a href="https://www.google.com/maps/place/Dr.+Chahal+Aesthetic+Clinic" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'Inter', sans-serif", borderColor: NAVY, color: NAVY }}
            className="inline-block border px-8 py-3 rounded-full text-sm hover:bg-[#0B1F3A] hover:text-white transition-colors font-medium">
            Read All Reviews on Google →
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ({ open, setOpen }) {
  const headRef = useReveal('animate-fade-up', 0)
  return (
    <section id="faq" className="py-20 px-6 md:px-16 bg-white">
      <div className="max-w-3xl mx-auto">
        <div ref={headRef} className="anim-hidden text-center mb-12">
          <p style={{ fontFamily: "'Inter', sans-serif", color: GOLD }} className="text-xs tracking-widest uppercase mb-2">(04) FAQ</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: NAVY }} className="text-4xl md:text-5xl font-bold">Frequently Asked Questions</h2>
        </div>
        {FAQ_ITEMS.map((item, idx) => {
          const ref = useReveal('animate-fade-up', idx * 70)
          return (
            <div key={idx} ref={ref} className="anim-hidden border-b border-gray-100">
              <button className="w-full flex justify-between items-center py-5 text-left"
                onClick={() => setOpen(open === idx ? null : idx)}>
                <span style={{ fontFamily: "'Inter', sans-serif", color: NAVY }} className="font-medium text-base pr-4">{item.q}</span>
                <span style={{ color: GOLD }} className="text-xl flex-shrink-0">{open === idx ? '−' : '+'}</span>
              </button>
              <div className="overflow-hidden transition-all duration-300 ease-in-out"
                style={open === idx ? { maxHeight: '300px', opacity: 1 } : { maxHeight: '0px', opacity: 0 }}>
                <div className="pb-5">
                  <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

// ─── Book / CTA ───────────────────────────────────────────────────────────────
function BookSection() {
  const ref = useReveal('animate-scale-in', 0)
  return (
    <section id="book" style={{ backgroundColor: NAVY }} className="py-24 px-6 text-center">
      <div ref={ref} className="anim-hidden max-w-3xl mx-auto">
        <p style={{ fontFamily: "'Inter', sans-serif", color: GOLD }} className="text-xs tracking-widest uppercase mb-4">Book Your Visit</p>
        <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-6xl italic font-bold text-white leading-tight mb-4">
          Your Best Self Starts Here.
        </h2>
        <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-white/60 mb-8 text-sm">
          The Life Plus Hospital, 266/C, 80 Feet Rd, HAL 3rd Stage, Indiranagar, Bengaluru 560075<br />
          Open 9 AM – 10 PM · 365 Days a Year
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="tel:07483463698"
            style={{ fontFamily: "'Inter', sans-serif", backgroundColor: GOLD }}
            className="text-white px-10 py-4 rounded-full text-sm font-semibold hover:opacity-85 transition-opacity">
            Call: 074834 63698
          </a>
          <a href="https://wa.me/917483463698" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'Inter', sans-serif", borderColor: GOLD, color: GOLD }}
            className="border px-10 py-4 rounded-full text-sm font-medium hover:bg-[#C9A84C] hover:text-white transition-colors">
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const ref = useReveal('animate-fade-up', 0)
  return (
    <footer style={{ backgroundColor: '#060F1E' }} className="py-16 px-6 md:px-16 text-white">
      <div ref={ref} className="anim-hidden max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif", color: WHITE }} className="text-2xl font-bold mb-1">Dr. Chahal</p>
            <p style={{ fontFamily: "'Inter', sans-serif", color: GOLD }} className="text-xs tracking-widest uppercase mb-4">Aesthetic Clinic</p>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-white/50 text-sm mb-6">
              Making medical aesthetic procedures available, affordable & accessible to every individual.
            </p>
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map(l => (
                <a key={l.href} href={l.href}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  className="text-sm text-white/40 hover:text-white transition-colors w-fit">{l.label}</a>
              ))}
            </div>
          </div>
          {/* Services */}
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="font-semibold text-white mb-4">Our Services</p>
            <div className="flex flex-col gap-2">
              {SERVICES.map(s => (
                <div key={s.id} className="flex items-center gap-2">
                  <s.Icon size={13} color={GOLD} />
                  <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-sm text-white/40">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Contact */}
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="font-semibold text-white mb-4">Contact Us</p>
            <div className="flex flex-col gap-3">
              {[
                { Icon: MapPin,     text: 'The Life Plus Hospital, 266/C, 80 Feet Rd, HAL 3rd Stage, Indiranagar, Bengaluru 560075' },
                { Icon: Phone,      text: '074834 63698', href: 'tel:07483463698' },
                { Icon: Clock,      text: 'Open 9 AM – 10 PM · 365 Days' },
                { Icon: BadgeCheck, text: 'ISO 9001:2015 Certified' },
              ].map((c, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-white/50">
                  <c.Icon size={15} color={GOLD} className="mt-0.5 flex-shrink-0" />
                  {c.href
                    ? <a href={c.href} style={{ fontFamily: "'Inter', sans-serif" }} className="hover:text-white transition-colors">{c.text}</a>
                    : <span style={{ fontFamily: "'Inter', sans-serif" }}>{c.text}</span>
                  }
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 text-center">
          <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs text-white/25">
            © 2026 Dr. Chahal Aesthetic Clinic, Indiranagar, Bengaluru. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── WhatsApp Float ───────────────────────────────────────────────────────────
function WhatsApp() {
  return (
    <a href="https://wa.me/917483463698" target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
      aria-label="WhatsApp">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>
    </a>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [openFaq, setOpenFaq]     = useState(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <style>{FONTS_STYLE}</style>
      <div style={{ fontFamily: "'Inter', sans-serif" }}>
        <Navbar scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <Hero />
        <Stats />
        <Services />
        <About />
        <Reviews />
        <FAQ open={openFaq} setOpen={setOpenFaq} />
        <BookSection />
        <Footer />
        <WhatsApp />
      </div>
    </>
  )
}
