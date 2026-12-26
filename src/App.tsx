import { cloneElement, useEffect, useRef, useState, type FormEvent, type ReactElement, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { TruckIcon } from './components/icons/truck'
import type { TruckIconHandle } from './components/icons/truck'
import { SearchIcon } from './components/icons/search'
import { ArrowRightIcon } from './components/icons/arrow-right'
import { SparklesIcon } from './components/icons/sparkles'
import { HeartIcon } from './components/icons/heart'
import { LeafIcon } from './components/icons/leaf'
import { ShieldCheckIcon } from './components/icons/shield-check'
import type { ShieldCheckIconHandle } from './components/icons/shield-check'
import { MapPinIcon } from './components/icons/map-pin'
import type { MapPinIconHandle } from './components/icons/map-pin'
import { PhoneIcon } from './components/icons/phone'
import type { PhoneIconHandle } from './components/icons/phone'
import { PlusIcon } from './components/icons/plus'
import { ChevronDownIcon } from './components/icons/chevron-down'
import { MenuIcon } from './components/icons/menu'
import { XIcon } from './components/icons/x'
import { CheckIcon } from './components/icons/check'
import { InstagramIcon } from './components/icons/instagram'
import type { InstagramIconHandle } from './components/icons/instagram'
import { FacebookIcon } from './components/icons/facebook'
import type { FacebookIconHandle } from './components/icons/facebook'
import { PartyPopperIcon } from './components/icons/party-popper'
import { UsersIcon } from './components/icons/users'
import { ClockIcon } from './components/icons/clock'
import { MessageCircleIcon } from './components/icons/message-circle'
import type { MessageCircleIconHandle } from './components/icons/message-circle'
import { CircleCheckIcon } from './components/icons/circle-check'
import { CartIcon, StarIcon, PackageIcon, GiftIcon, MailIcon, MinusIcon, TrashIcon } from './components/icons/fallback'
import { Music2 } from 'lucide-react'
import { FooterAnimatedIcon, type FooterAnimatedIconHandle } from './components/icons/footer-animated'
import { CottonCandyWordmark } from './components/cotton-candy-wordmark'

type FooterIconHandle = { startAnimation: () => void; stopAnimation: () => void }

const PRICE = 250
const FREE = 2000

type Flavour = { id: string; name: string; desc: string; img: string; icon: string; grad: string; color: string }
const FLAVOURS: Flavour[] = [
  { id: 'green-apple', name: 'Green Apple', desc: 'Crisp, tangy and refreshingly sweet.', img: '/images/flavour-green-apple-reference.png', icon: '/images/icon-apple.png', grad: 'from-[#DFF5D8]', color: '#3E9B2F' },
  { id: 'blue-raspberry', name: 'Blue Raspberry', desc: 'Bold berry sweetness in every bite.', img: '/images/flavour-blue-berry-reference.png', icon: '/images/icon-berry.png', grad: 'from-[#DCEEFF]', color: '#2B6CB0' },
  { id: 'watermelon', name: 'Watermelon', desc: 'Fresh, juicy and full of summer flavour.', img: '/images/flavour-watermelon-reference.png', icon: '/images/icon-watermelon.png', grad: 'from-[#FFE0EC]', color: '#D81B60' },
  { id: 'bubblegum', name: 'Grape', desc: 'Rich, sweet grape flavour.', img: '/images/flavour-grape-reference.png', icon: '/images/icon-grape.png', grad: 'from-[#EFE0FF]', color: '#7C3AED' },
]
const CELEBRATIONS = [
  { name: 'Birthdays', text: 'Sweet buckets that make every birthday brighter.', img: '/images/celebration-birthdays.webp' },
  { name: 'Weddings', text: 'Elegant sweetness for your special day.', img: '/images/celebration-weddings.webp' },
  { name: 'Mehndi', text: 'Colourful floss for mehndi celebrations.', img: '/images/celebration-mehndi.webp' },
  { name: 'Baby Showers', text: 'Soft, fluffy treats for little arrivals.', img: '/images/celebration-baby-showers.webp' },
  { name: 'Corporate Events', text: 'Bulk gifting that leaves a sweet impression.', img: '/images/celebration-corporate.webp' },
  { name: 'Family Gatherings', text: 'Share fluffy, colourful treats with everyone at the table.', img: '/images/celebration-family-gathering.png' },
]
const FAQS = [
  ['Which flavours are available?', 'Four signature flavours: Green Apple, Blue Raspberry, Watermelon and Bubblegum — each in a 50g bucket for Rs. 250.'],
  ['Where do you deliver and how long does it take?', 'We deliver in Okara and nearby areas. Fresh orders are usually delivered the same day or the next day.'],
  ['When is delivery free?', 'Delivery is free on all orders of Rs. 2,000 or more.'],
  ['Do you take bulk and event orders?', 'Yes — birthdays, weddings, mehndi, baby showers and corporate gifting. Order on WhatsApp for bulk pricing.'],
  ['How long does cotton candy stay fresh?', 'Keep the bucket sealed in a cool, dry place and enjoy within a few days for the best fluffy texture.'],
  ['How can I pay?', 'Cash on Delivery is available on all orders.'],
]

const fadeUp = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.55 } }

function Eyebrow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full bg-petal px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.14em] text-magenta">{icon}{children}</span>
}
function Heading({ children }: { children: ReactNode }) {
  return <h2 className="mt-4 font-display text-4xl font-bold italic leading-tight text-plum sm:text-5xl">{children}</h2>
}
function MagentaButton({ children, onClick, className = '' }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={onClick}
      className={`btn-magenta group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 font-bold text-white shadow-soft ${className}`}>
      {children}
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-magenta"><ArrowRightIcon size={18} /></span>
    </motion.button>
  )
}

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({})
  const [qty, setQty] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [lang, setLang] = useState<'EN' | 'UR'>('EN')
  const [faq, setFaq] = useState(-1)
  const [dot, setDot] = useState(2)
  const [order, setOrder] = useState({ name: '', phone: '', address: '', payment: 'Cash on Delivery' })
  const [orderMsg, setOrderMsg] = useState('')
  const [toast, setToast] = useState('')
  const [activeSection, setActiveSection] = useState('home')
  const [showBackToTop, setShowBackToTop] = useState(false)
  const footerIconRefs = useRef<Record<string, FooterIconHandle | null>>({})
  const bindFooterIcon = (key: string) => (icon: FooterIconHandle | null) => { footerIconRefs.current[key] = icon }
  const footerIconEvents = (key: string) => ({
    onMouseEnter: () => footerIconRefs.current[key]?.startAnimation(),
    onMouseLeave: () => footerIconRefs.current[key]?.stopAnimation(),
    onFocus: () => footerIconRefs.current[key]?.startAnimation(),
    onBlur: () => footerIconRefs.current[key]?.stopAnimation(),
  })

  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const subtotal = count * PRICE
  const progress = Math.min(100, (subtotal / FREE) * 100)

  const showToast = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2600) }
  const addToCart = (f: Flavour, n = 1) => {
    setCart(c => ({ ...c, [f.id]: (c[f.id] || 0) + n }))
    showToast(`${f.name} added to cart`)
  }
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }

  const submitOrder = (e: FormEvent) => {
    e.preventDefault()
    if (!order.name.trim() || order.phone.replace(/\D/g, '').length < 10 || !order.address.trim()) {
      setOrderMsg('Please fill your name, a valid phone number and address.'); return
    }
    setOrderMsg(`Thank you ${order.name}! Your order request is received. We will confirm on WhatsApp shortly. (Demo — connect the client's WhatsApp number to go live.)`)
    setCart({})
  }

  const navLinks: [string, string][] = [['Home', 'home'], ['Shop', 'flavours'], ['Flavours', 'flavours'], ['Bundles', 'celebrations'], ['About Us', 'about'], ['Contact', 'order']]
  useEffect(() => {
    const sectionIds = ['home', 'flavours', 'celebrations', 'about', 'order']
    const updateActiveSection = () => {
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= 160) current = id
      }
      setActiveSection(current)
      const hero = document.getElementById('home')
      setShowBackToTop(Boolean(hero && window.scrollY > hero.offsetTop + hero.offsetHeight - window.innerHeight * 0.55))
    }
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [])

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* 1. Announcement marquee */}
      <div className="flex h-[54px] items-center overflow-hidden bg-gradient-to-r from-magenta to-[#E91E8C] text-white">
        <div className="animate-marquee relative -top-0.5 flex h-full w-max items-center justify-center gap-10 whitespace-nowrap text-center text-[13px] font-black leading-none tracking-[0.18em]">
          {[0, 1].map(half => (
            <span key={half} className="flex items-center gap-10">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="flex items-center gap-3"><TruckIcon size={18} /> FREE DELIVERY UNLOCKED (Rs. 2,000+) <span className="opacity-70">•</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>
      {/* 2. Floating sticky nav */}
      <header className="sticky top-3 z-40 mx-auto w-[min(1280px,calc(100%-32px))]">
        <div className="flex items-center justify-between gap-3 rounded-[22px] border border-white/70 bg-white/55 px-4 py-2.5 shadow-[0_8px_28px_rgba(120,35,92,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl sm:px-6">
          <button onClick={() => scrollTo('home')} className="flex shrink-0 items-center gap-2 text-left">
            <img src="/images/fm-logo.png" alt="Fm" className="h-8 w-auto object-contain" />
            <span className="hidden text-lg font-black tracking-wide text-plum sm:block">FLOSS MAHAL</span>
          </button>
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map(([label, id]) => (
              <button key={label} onClick={() => scrollTo(id)}
                className={`nav-link relative flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[13px] font-bold text-plum transition-colors ${activeSection === id && label !== 'Flavours' ? 'is-active' : ''}`}>
                {label}
                
                {label === 'Bundles' && <span className="absolute -right-1 -top-1.5 rounded-full bg-magenta px-1 py-px text-[8px] font-black leading-tight text-white">New</span>}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button aria-label="Search" onClick={() => setSearchOpen(true)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-pink-100 text-plum hover:text-magenta"><SearchIcon size={19} /></button>
            <div className="hidden items-center rounded-full border border-pink-100 p-1 text-[13px] font-bold sm:flex">
              <button onClick={() => setLang('EN')} className={`rounded-full px-2.5 py-1 ${lang === 'EN' ? 'btn-magenta text-white' : 'text-plum'}`}>EN</button>
              <button onClick={() => setLang('UR')} className={`rounded-full px-2.5 py-1 ${lang === 'UR' ? 'btn-magenta text-white' : 'text-plum'}`}>اردو</button>
            </div>
            <a aria-label="Instagram" href="#" className="hidden h-10 w-10 items-center justify-center rounded-full text-plum hover:text-magenta md:flex"><InstagramIcon size={19} /></a>
            <a aria-label="Facebook" href="#" className="hidden h-10 w-10 items-center justify-center rounded-full text-plum hover:text-magenta md:flex"><FacebookIcon size={19} /></a>
            <button aria-label="Cart" onClick={() => setCartOpen(true)} className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-plum hover:text-magenta">
              <CartIcon size={20} />
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-magenta px-1 text-[11px] font-black text-white">{count}</span>
            </button>
            <button aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-plum lg:hidden">{menuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}</button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-plum/50 lg:hidden" onClick={() => setMenuOpen(false)} />
              <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }}
                className="fixed right-0 top-0 z-50 flex h-full w-[min(360px,88vw)] flex-col bg-white shadow-soft lg:hidden">
                <div className="flex items-center justify-between border-b border-pink-100 px-5 py-5">
                  <div className="flex items-center gap-2"><img src="/images/fm-logo.png" alt="Fm" className="h-8 w-auto object-contain" /><span className="font-black tracking-wide text-plum">Menu</span></div>
                  <button aria-label="Close menu" onClick={() => setMenuOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full text-plum hover:bg-blush hover:text-magenta"><XIcon size={20} /></button>
                </div>
                <nav className="flex-1 overflow-y-auto p-4">
                  {navLinks.map(([label, id]) => (
                    <button key={label} onClick={() => scrollTo(id)} className="block w-full rounded-xl px-4 py-3.5 text-left font-bold text-plum transition hover:bg-blush hover:text-magenta">{label}</button>
                  ))}
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* 3. Hero — Figma 1440 frame: bucket 607x584 at left 684 / top 187 */}
      <section id="home" className="relative -mt-[76px] overflow-hidden">
        <img src="/images/hero-bg.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/20 to-[#F8D4EE]/60" />
        <div className="relative mx-auto grid min-h-[600px] w-[min(1280px,calc(100%-32px))] items-center gap-8 py-24 lg:min-h-[680px] lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-6 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <img src="/images/hero-eyebrow.png" alt="Fresh Cotton Candy in Okara" className="h-auto w-[240px] max-w-full sm:w-[323px]" />
            <h1 className="mt-3 font-display text-[clamp(3.1rem,8.5vw,5.8rem)] font-bold italic leading-[0.95] text-magenta-deep sm:mt-4 lg:text-[92px]">Watermelon</h1>
            <p className="mt-3 whitespace-nowrap text-right text-[11px] font-black uppercase tracking-[0.13em] text-magenta-dark sm:text-[16px] sm:tracking-[0.28em]">Sweet Clouds for Every Occasion</p>
            <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-plum/80 sm:text-[16px]">Fresh, juicy watermelon flavour cotton candy that melts in your mouth.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <MagentaButton onClick={() => { addToCart(FLAVOURS[2]); setCartOpen(true) }}>
                <CartIcon size={18} /> Buy Now
              </MagentaButton>
              
      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setCartOpen(true)}
                className="rounded-full border-2 border-magenta/30 bg-white px-7 py-3 font-bold text-magenta shadow-card">View Order</motion.button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-black tracking-wider text-plum">
              <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 shadow-card"><motion.svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-magenta" whileHover={{ y: [0, -2, 0] }} transition={{ duration: 0.35 }}><path d="M4 7h16l-1.5 14h-13L4 7Z" /><path d="M3 7h18M9 7V4h6v3" /></motion.svg>50G BUCKET</span>
              <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 shadow-card"><LeafIcon size={15} className="text-magenta" />MADE FRESH</span>
              <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 shadow-card"><TruckIcon size={15} className="text-magenta" />FREE DELIVERY (Rs. 2,000+)</span>
            </div>
            <p className="mt-5 text-sm font-bold tracking-[0.2em] text-plum/60">FROM <span className="text-2xl font-black tracking-normal text-magenta">Rs. 250</span></p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}
            className="relative mx-auto aspect-square w-full max-w-[520px] lg:aspect-auto lg:h-[520px] lg:w-full lg:max-w-none">
            <motion.img src="/images/hero-watermelon.png" alt="Floss Mahal Watermelon cotton candy bucket, PKR 250, 50g"
              className="h-full w-full object-contain" />

          </motion.div>
        </div>
      </section>

      {/* 4. Explore Our Flavours */}
      <section id="flavours" className="bg-gradient-to-b from-[#FFFEFF] to-[#FFD8F0] py-20 sm:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-32px))] text-center">
          <motion.div {...fadeUp}>
            <Eyebrow icon={<SparklesIcon size={14} />}>Our Flavours</Eyebrow>
            <Heading>Explore Our <span className="text-magenta">Flavours</span></Heading>
            <p className="mx-auto mt-4 max-w-xl text-plum/70">Four signature flavours, freshly spun and packed in 50g buckets.</p>
          </motion.div>
          <div className="mobile-card-slider mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-4 text-left sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 xl:grid-cols-4">
            {FLAVOURS.map((f, i) => {
              const q = qty[f.id] || 0
              return (
                <motion.article key={f.id} {...fadeUp} transition={{ duration: 0.55, delay: i * 0.08 }} whileHover={{ y: -8 }}
                  className={`relative w-[min(86vw,320px)] shrink-0 snap-center overflow-hidden rounded-[32px] border-2 border-white bg-gradient-to-b ${f.grad} to-white p-5 shadow-card sm:w-auto sm:shrink`}>
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-card" style={{ color: f.color }}>
                    <motion.img src={f.icon} alt="" className="h-7 w-7 object-contain" whileHover={{ rotate: [0, -12, 12, 0], scale: [1, 1.15, 1] }} transition={{ duration: 0.45 }} />
                  </span>
                  <img src={f.img} alt={`${f.name} cotton candy bucket`} className="mx-auto h-[170px] w-auto object-contain" loading="lazy" />
                  <h3 className="mt-3 font-display text-[25px] font-bold italic" style={{ color: f.color }}>{f.name}</h3>
                  <p className="mt-1 min-h-[40px] text-[14px] leading-relaxed text-plum/70">{f.desc}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="rounded-full bg-petal px-4 py-1.5 font-black text-magenta">Rs. 250</span>
                    <div className="flex items-center gap-2 rounded-full border border-pink-100 bg-white px-2 py-1">
                      <button aria-label="Decrease" onClick={() => setQty(s => ({ ...s, [f.id]: Math.max(0, q - 1) }))} className="flex h-7 w-7 items-center justify-center rounded-full text-magenta hover:bg-blush"><MinusIcon size={15} /></button>
                      <span className="w-5 text-center font-black">{q}</span>
                      <button aria-label="Increase" onClick={() => setQty(s => ({ ...s, [f.id]: q + 1 }))} className="flex h-7 w-7 items-center justify-center rounded-full text-magenta hover:bg-blush"><PlusIcon size={15} /></button>
                    </div>
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={() => addToCart(f, Math.max(1, q))}
                    style={{ color: f.color }}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-white/70 bg-white/35 py-2.5 font-bold shadow-[0_6px_18px_rgba(120,35,92,0.1),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-colors hover:bg-white/55">
                    <CartIcon size={17} /> Add to Cart
                  </motion.button>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Celebrations */}
      <section id="celebrations" className="bg-blush py-20 sm:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-32px))] text-center">
          <motion.div {...fadeUp}>
            <Eyebrow icon={<PartyPopperIcon size={14} />}>Celebrations</Eyebrow>
            <Heading>Made for Every <span className="text-magenta">Celebration</span></Heading>
            <p className="mx-auto mt-4 max-w-xl text-plum/70">Add a little sweetness to your events with fresh Floss Mahal buckets for every occasion.</p>
            <MagentaButton className="mt-7" onClick={() => scrollTo('order')}><CartIcon size={17} /> Plan Your Event Order</MagentaButton>
          </motion.div>
          <div className="mobile-card-slider mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 text-left sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
            {CELEBRATIONS.map((c, i) => (
              <motion.article key={c.name} {...fadeUp} transition={{ duration: 0.55, delay: (i % 3) * 0.08 }} whileHover={{ y: -4 }}
                className="relative flex h-[220px] min-w-[86vw] max-w-[360px] shrink-0 snap-center items-center overflow-hidden rounded-[26px] sm:min-w-0 sm:max-w-none sm:shrink border-2 border-white bg-gradient-to-br from-[#FFF9FC] to-[#F7C5DE] p-4 shadow-card sm:h-[220px]">
                <div className="relative z-10 flex h-full w-[62%] flex-col items-start">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-petal text-magenta shadow-card">
                      {i === 0 ? <PartyPopperIcon size={20} /> : i === 1 ? <HeartIcon size={20} /> : i === 2 ? <LeafIcon size={20} /> : i === 3 ? <GiftIcon size={20} /> : i === 4 ? <UsersIcon size={20} /> : <SparklesIcon size={20} />}
                    </span>
                    <h3 className="font-display text-lg font-bold italic leading-tight text-plum">{c.name}</h3>
                  </div>
                  <p className="mt-2 max-w-[175px] text-[12px] leading-relaxed text-plum/80">{c.text}</p>
                  <button aria-label={`Order for ${c.name}`} onClick={() => scrollTo('order')}
                    className="mt-auto flex h-9 w-9 items-center justify-center rounded-full bg-white text-magenta shadow-card transition-transform hover:scale-110"><ArrowRightIcon size={18} /></button>
                </div>
                <img src={c.img} alt={`${c.name} cotton candy products`} className={`absolute bottom-0 right-0 object-contain object-bottom ${c.name === 'Family Gatherings' ? 'h-[208px] w-[55%]' : 'h-full w-[60%]'}`} loading="lazy" />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. About — Figma 613.51x586.49, radius 162.12 blob artwork */}
      <section id="about" className="py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1280px,calc(100%-32px))] items-center gap-12 lg:grid-cols-[614px_1fr]">
          <motion.img {...fadeUp} src="/images/hero-watermelon.png" alt="Floss Mahal watermelon cotton candy bucket with watermelon slices"
            className="about-product-image mx-auto block w-full max-w-[520px] object-contain mix-blend-multiply" loading="lazy" />
          <motion.div {...fadeUp}>
            <Eyebrow icon={<HeartIcon size={14} />}>About Us</Eyebrow>
            <Heading>The Story of <span className="text-magenta">Floss Mahal</span></Heading>
            <p className="mt-6 border-l-4 border-magenta pl-5 text-[17px] leading-relaxed text-plum/80">
              Floss Mahal is Okara's own cotton candy brand, bringing joy, colour and sweetness to every
              occasion. We make fresh, fluffy and delicious cotton candy in exciting flavours that kids
              and families love.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                [<SparklesIcon size={20} />, 'Made Fresh', 'Always soft, fluffy and full of flavour.'],
                [<ShieldCheckIcon size={20} />, 'Premium Quality', 'High-quality ingredients for the best taste.'],
                [<GiftIcon size={20} />, 'Perfect for Every Occasion', 'Birthdays, weddings, mehndi and more.'],
              ].map(([icon, title, text], i) => (
                <motion.div key={i} whileHover={{ y: -5 }} className="rounded-3xl border border-pink-100 bg-blush p-5 shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-petal text-magenta">{icon}</span>
                  <h3 className="mt-3 font-black text-plum">{title}</h3>
                  <p className="mt-1 text-sm text-plum/70">{text}</p>
                </motion.div>
              ))}
            </div>
            <MagentaButton className="mt-8" onClick={() => scrollTo('flavours')}>Learn More About Us</MagentaButton>
          </motion.div>
        </div>
      </section>

      {/* 7. Why Choose Us */}
      <section id="faq" className="bg-blush py-20 sm:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-32px))] text-center">
          <motion.div {...fadeUp}>
            <Eyebrow icon={<StarIcon size={14} />}>Why Choose Us</Eyebrow>
            <Heading>Why Choose <span className="text-magenta">Floss Mahal?</span></Heading>
            <p className="mx-auto mt-4 max-w-xl text-plum/70">More than just cotton candy — it's freshness, quality and care in every bucket.</p>
          </motion.div>
          <div className="mt-12 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
            {[
              [<ClockIcon size={22} />, 'Freshly Spun / Made to Order', 'Every bucket is spun fresh when you order, so it arrives soft and fluffy.'],
              [<LeafIcon size={22} />, 'Premium Ingredients', 'Quality ingredients and natural colours for the best taste in every bite.'],
              [<PackageIcon size={22} />, 'Hygienic Packaging', 'Sealed 50g buckets that keep your cotton candy fresh and safe.'],
              [<TruckIcon size={22} />, 'Free Delivery (Rs. 2,000+)', 'Orders of Rs. 2,000 or more are delivered free, right to your door.'],
              [<PartyPopperIcon size={22} />, 'Perfect for Events', 'Birthdays, weddings, mehndi and corporate gifting — we cover it all.'],
              [<UsersIcon size={22} />, 'Loved by Families', 'Kids and families across Okara love our sweet, colourful flavours.'],
            ].map(([icon, title, text], i) => (
              <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: (i % 3) * 0.08 }} whileHover={{ y: -6 }}
                className="rounded-[28px] border border-pink-100 bg-white p-7 shadow-card">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-petal text-magenta">{icon}</span>
                <h3 className="mt-4 text-lg font-black text-plum">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-plum/70">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Order — Figma image 660x493, radius 60.4 */}
      <section id="order" className="py-20 sm:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-32px))]">
          <motion.div {...fadeUp} className="text-center">
            <Eyebrow icon={<CartIcon size={14} />}>Order Now</Eyebrow>
            <Heading>Order <span className="text-magenta">Cotton Candy</span></Heading>
          </motion.div>
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[660px_1fr]">
            <motion.img {...fadeUp} src="/images/order-fruit-display.png" alt="Three Floss Mahal cotton candy buckets with fruit"
              className="order-product-image mx-auto w-full max-w-[660px] object-contain mix-blend-multiply" loading="lazy" />
            <motion.form {...fadeUp} onSubmit={submitOrder} className="rounded-[32px] border border-pink-100 bg-white p-7 shadow-soft sm:p-9">
              <h3 className="font-display text-3xl font-bold italic text-plum">Place Your Order</h3>
              <label className="mt-6 block text-sm font-bold text-plum">Your Name
                <input value={order.name} onChange={e => setOrder({ ...order, name: e.target.value })} placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-2xl border border-pink-100 bg-blush px-4 py-3 font-medium outline-none focus:border-magenta" />
              </label>
              <label className="mt-4 block text-sm font-bold text-plum">Phone Number
                <input value={order.phone} onChange={e => setOrder({ ...order, phone: e.target.value })} placeholder="03XX-XXXXXXX" inputMode="tel"
                  className="mt-1.5 w-full rounded-2xl border border-pink-100 bg-blush px-4 py-3 font-medium outline-none focus:border-magenta" />
              </label>
              <label className="mt-4 block text-sm font-bold text-plum">Your Address
                <span className="relative mt-1.5 block">
                  <input value={order.address} onChange={e => setOrder({ ...order, address: e.target.value })} placeholder="Enter your address"
                    className="w-full rounded-2xl border border-pink-100 bg-blush px-4 py-3 pr-32 font-medium outline-none focus:border-magenta" />
                  <button type="button" onClick={() => showToast('Location sharing will be enabled with the live WhatsApp number')}
                    className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-full bg-petal px-3 py-1.5 text-xs font-black text-magenta">
                    <MapPinIcon size={13} /> Use Location
                  </button>
                </span>
              </label>
              <label className="mt-4 block text-sm font-bold text-plum">Payment Method
                <select value={order.payment} onChange={e => setOrder({ ...order, payment: e.target.value })}
                  className="mt-1.5 w-full rounded-2xl border border-pink-100 bg-blush px-4 py-3 font-medium outline-none focus:border-magenta">
                  <option>Cash on Delivery</option>
                </select>
              </label>
              {subtotal > 0 && <p className="mt-4 rounded-2xl bg-blush px-4 py-3 text-sm font-bold text-plum">Cart total: Rs. {subtotal.toLocaleString()} {subtotal >= FREE ? '· Free delivery unlocked' : `· Add Rs. ${(FREE - subtotal).toLocaleString()} for free delivery`}</p>}
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} type="submit"
                className="btn-magenta mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-lg font-black text-white shadow-soft">
                <MessageCircleIcon size={20} /> Order on WhatsApp
              </motion.button>
              {orderMsg && <p className="mt-4 flex items-start gap-2 rounded-2xl bg-petal px-4 py-3 text-sm font-bold text-magenta-dark"><CircleCheckIcon size={18} className="mt-0.5 shrink-0" />{orderMsg}</p>}
            </motion.form>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="bg-blush py-20 sm:py-24">
        <div className="mx-auto w-[min(820px,calc(100%-32px))] text-center">
          <motion.div {...fadeUp}>
            <Eyebrow icon={<SparklesIcon size={14} />}>FAQs</Eyebrow>
            <Heading>Frequently Asked <span className="text-magenta">Questions</span></Heading>
          </motion.div>
          <div className="mt-8 space-y-2.5 text-left">
            {FAQS.map(([q, a], i) => (
              <motion.div key={q} {...fadeUp} className="overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-card">
                <button onClick={() => setFaq(faq === i ? -1 : i)} className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-[15px] font-black text-plum sm:px-5">
                  {q}
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-petal text-magenta transition-transform ${faq === i ? 'rotate-180' : ''}`}><ChevronDownIcon size={15} /></span>
                </button>
                <AnimatePresence initial={false}>
                  {faq === i && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden px-5 text-[14px] leading-relaxed text-plum/70">
                      <span className="block pb-4">{a}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA banner — Figma 1313x653, radius 58 */}
      <section className="py-20 sm:py-24">
        <motion.div {...fadeUp} className="relative mx-auto w-[min(1313px,calc(100%-32px))] overflow-hidden rounded-[58px] shadow-soft">
          <img src="/images/cta-banner.webp" alt="Floss Mahal cotton candy buckets" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#FFF4FA]/95 via-[#FFF4FA]/82 to-[#FFF4FA]/30 sm:from-transparent sm:via-transparent sm:to-transparent" />
          <div className="relative max-w-[560px] px-8 py-16 sm:px-14 sm:py-24">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[13px] font-black uppercase tracking-[0.14em] text-magenta"><SparklesIcon size={14} /> Order Now</span>
            <h2 className="mt-5 font-display text-4xl font-bold italic leading-tight text-plum sm:text-5xl">Craving Something <span className="text-magenta">Sweet &amp; Fluffy?</span></h2>
            <p className="mt-4 text-[17px] leading-relaxed text-plum/75">Order your favourite Floss Mahal cotton candy today and enjoy a burst of delicious flavours!</p>
            <MagentaButton className="mt-7" onClick={() => scrollTo('order')}><MessageCircleIcon size={17} /> Order on WhatsApp</MagentaButton>
          </div>
        </motion.div>
      </section>

      {/* 11. Footer */}
      <footer className="bg-gradient-to-b from-blush to-petal pt-14 sm:pt-16">
        <div className="mx-auto grid w-[min(1280px,calc(100%-32px))] grid-cols-2 gap-x-4 gap-y-8 pb-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-[1.1fr_0.9fr_1.1fr_1.2fr] lg:gap-0">
          <div className="col-span-2 lg:col-span-1 lg:pr-8">
            <div className="flex items-center gap-2">
              <img src="/images/fm-logo.png" alt="Fm" className="h-10 w-auto object-contain" />
              <span className="footer-brand-wordmark relative inline-block cursor-default text-xl font-black tracking-wide text-plum"><span>FLOSS MAHAL</span><span className="footer-candy-bubbles" aria-hidden="true"><i /><i /><i /><i /><i /></span></span>
            </div>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-plum/75">Delicious, fluffy cotton candy in exciting flavours for every sweet moment.</p>
            <div className="mt-5 flex gap-2">
              <a href="#order" aria-label="WhatsApp" {...footerIconEvents('social-whatsapp')} className="footer-social flex h-10 w-10 items-center justify-center rounded-full bg-petal text-magenta transition hover:-translate-y-0.5 hover:bg-magenta hover:text-white"><MessageCircleIcon ref={bindFooterIcon('social-whatsapp')} size={20} /></a>
              <a href="#" aria-label="Instagram" {...footerIconEvents('social-instagram')} className="footer-social flex h-10 w-10 items-center justify-center rounded-full bg-petal text-magenta transition hover:-translate-y-0.5 hover:bg-magenta hover:text-white"><InstagramIcon ref={bindFooterIcon('social-instagram')} size={20} /></a>
              <a href="#" aria-label="Facebook" {...footerIconEvents('social-facebook')} className="footer-social flex h-10 w-10 items-center justify-center rounded-full bg-petal text-magenta transition hover:-translate-y-0.5 hover:bg-magenta hover:text-white"><FacebookIcon ref={bindFooterIcon('social-facebook')} size={20} /></a>
              <a href="#" aria-label="TikTok" {...footerIconEvents('social-tiktok')} className="footer-social flex h-10 w-10 items-center justify-center rounded-full bg-petal text-magenta transition hover:-translate-y-0.5 hover:bg-magenta hover:text-white"><motion.span className="footer-music-icon inline-flex" whileHover={{ rotate: [0, -12, 12, 0], y: [0, -2, 0] }} transition={{ duration: 0.4 }}><Music2 size={20} /></motion.span></a>
              <a href="#" aria-label="YouTube" {...footerIconEvents('social-youtube')} className="footer-social flex h-10 w-10 items-center justify-center rounded-full bg-petal text-magenta transition hover:-translate-y-0.5 hover:bg-magenta hover:text-white"><FooterAnimatedIcon ref={bindFooterIcon('social-youtube')} name="youtube" size={20} /></a>
            </div>
          </div>

          <nav className="min-w-0 border-pink-200/70 sm:border-l sm:pl-6 lg:px-8">
            <h3 className="text-xl whitespace-nowrap font-black text-plum sm:text-2xl">Quick Links</h3>
            <span className="mt-2 block h-1 w-16 rounded-full bg-magenta" />
            <ul className="mt-4 space-y-2.5 text-xs text-plum/85 min-[380px]:text-[13px] sm:text-[15px]">
              {[[<FooterAnimatedIcon name="home" size={20} />, 'Home', 'home', 'quick-home'], [<FooterAnimatedIcon name="info" size={20} />, 'About Us', 'about', 'quick-about'], [<FooterAnimatedIcon name="layout-grid" size={20} />, 'Our Flavours', 'flavours', 'quick-flavours'], [<FooterAnimatedIcon name="calendar" size={20} />, 'Events & Parties', 'celebrations', 'quick-events'], [<FooterAnimatedIcon name="mail" size={20} />, 'Contact Us', 'order', 'quick-contact']].map(([icon, label, id, iconKey]) => (
                <li key={String(label)}><button onClick={() => scrollTo(String(id))} {...footerIconEvents(String(iconKey))} className="footer-link group flex items-center gap-2 text-left whitespace-nowrap transition hover:text-magenta">{cloneElement(icon as ReactElement<{ ref?: (instance: FooterIconHandle | null) => void; className?: string }>, { ref: bindFooterIcon(String(iconKey)), className: 'footer-link-icon inline-flex text-magenta' })}{label}</button></li>
              ))}
            </ul>
          </nav>

          <nav className="min-w-0 border-pink-200/70 sm:border-l sm:pl-6 lg:px-8">
            <h3 className="text-xl whitespace-nowrap font-black text-plum sm:text-2xl">Help &amp; Info</h3>
            <span className="mt-2 block h-1 w-16 rounded-full bg-magenta" />
            <ul className="mt-4 space-y-2.5 text-xs text-plum/85 min-[380px]:text-[13px] sm:text-[15px]">
              {[[<FooterAnimatedIcon name="circle-help" size={20} />, 'FAQs', 'faq', 'help-faq'], [<TruckIcon size={20} />, 'Delivery Information', 'order', 'help-delivery'], [<FooterAnimatedIcon name="credit-card" size={20} />, 'Payment Methods', 'order', 'help-payment'], [<ShieldCheckIcon size={20} />, 'Terms & Conditions', 'order', 'help-terms'], [<FooterAnimatedIcon name="lock" size={20} />, 'Privacy Policy', 'order', 'help-privacy']].map(([icon, label, id, iconKey]) => (
                <li key={String(label)}><button onClick={() => scrollTo(String(id))} {...footerIconEvents(String(iconKey))} className="footer-link group flex items-center gap-2 text-left whitespace-nowrap transition hover:text-magenta">{cloneElement(icon as ReactElement<{ ref?: (instance: FooterIconHandle | null) => void; className?: string }>, { ref: bindFooterIcon(String(iconKey)), className: 'footer-link-icon inline-flex text-magenta' })}{label}</button></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 border-pink-200/70 sm:border-l sm:pl-6 lg:col-span-1 lg:pl-8">
            <h3 className="text-2xl font-black text-plum">Get in Touch</h3>
            <span className="mt-2 block h-1 w-16 rounded-full bg-magenta" />
            <div className="mt-4 space-y-3">
              <div tabIndex={0} {...footerIconEvents('contact-phone')} className="footer-contact flex items-center gap-3 rounded-full border border-pink-200 bg-white/70 px-4 py-3 font-bold text-plum shadow-card"><PhoneIcon ref={bindFooterIcon('contact-phone')} size={20} className="footer-contact-icon shrink-0 text-magenta" />03XX-XXXXXXX</div>
              <button onClick={() => scrollTo('order')} {...footerIconEvents('contact-whatsapp')} className="footer-contact flex w-full items-center gap-3 rounded-full border border-pink-200 bg-white/70 px-4 py-3 text-left font-bold text-plum shadow-card transition hover:border-magenta"><MessageCircleIcon ref={bindFooterIcon('contact-whatsapp')} size={20} className="footer-contact-icon shrink-0 text-magenta" />Order on WhatsApp</button>
              <div tabIndex={0} {...footerIconEvents('contact-location')} className="footer-contact flex items-center gap-3 rounded-full border border-pink-200 bg-white/70 px-4 py-3 font-bold text-plum shadow-card"><MapPinIcon ref={bindFooterIcon('contact-location')} size={20} className="footer-contact-icon shrink-0 text-magenta" />Okara, Pakistan</div>
            </div>
          </div>
        </div>
        <p className="border-t border-pink-200/70 py-5 text-center text-sm text-plum/75">&copy; 2026 Floss Mahal. All Rights Reserved.</p>
        <CottonCandyWordmark />
      </footer>
      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-plum/50 p-4 pt-28" onClick={() => setSearchOpen(false)}>
            <motion.div initial={{ y: -16 }} animate={{ y: 0 }} onClick={e => e.stopPropagation()}
              className="w-full max-w-lg rounded-[28px] bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold italic text-plum">Search flavours</h3>
                <button aria-label="Close search" onClick={() => setSearchOpen(false)} className="text-plum hover:text-magenta"><XIcon size={20} /></button>
              </div>
              <div className="mt-4 space-y-2">
                {FLAVOURS.map(f => (
                  <button key={f.id} onClick={() => { setSearchOpen(false); scrollTo('flavours') }}
                    className="flex w-full items-center gap-4 rounded-2xl bg-blush px-4 py-3 text-left hover:bg-petal">
                    <img src={f.img} alt="" className="h-12 w-10 object-contain" />
                    <span className="font-black text-plum">{f.name}</span>
                    <span className="ml-auto font-black text-magenta">Rs. 250</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-plum/50" onClick={() => setCartOpen(false)} />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 z-50 flex h-full w-[min(400px,92vw)] flex-col bg-white shadow-soft">
              <div className="flex items-center justify-between border-b border-pink-100 px-6 py-5">
                <h3 className="flex items-center gap-2 font-display text-2xl font-bold italic text-plum"><CartIcon size={20} className="text-magenta" /> Your Cart</h3>
                <button aria-label="Close cart" onClick={() => setCartOpen(false)} className="text-plum hover:text-magenta"><XIcon size={20} /></button>
              </div>
              <div className="px-6 pt-5">
                <p className="flex items-center gap-2 text-sm font-bold text-plum"><TruckIcon size={17} className="text-magenta" />
                  {subtotal >= FREE ? 'Free delivery unlocked!' : `Add Rs. ${(FREE - subtotal).toLocaleString()} more for free delivery`}</p>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-petal">
                  <motion.div className="btn-magenta h-full rounded-full" animate={{ width: `${progress}%` }} />
                </div>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
                {count === 0 && <p className="py-10 text-center font-medium text-plum/60">Your cart is empty. Add a flavour to get started.</p>}
                {FLAVOURS.filter(f => cart[f.id]).map(f => (
                  <div key={f.id} className="flex items-center gap-3 rounded-3xl bg-blush p-3">
                    <img src={f.img} alt="" className="h-16 w-12 object-contain" />
                    <div className="flex-1">
                      <p className="font-black text-plum">{f.name}</p>
                      <p className="text-sm font-bold text-magenta">Rs. {(cart[f.id] * PRICE).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button aria-label="Decrease" onClick={() => setCart(c => ({ ...c, [f.id]: Math.max(0, c[f.id] - 1) }))} className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-magenta"><MinusIcon size={14} /></button>
                      <span className="w-5 text-center font-black">{cart[f.id]}</span>
                      <button aria-label="Increase" onClick={() => setCart(c => ({ ...c, [f.id]: c[f.id] + 1 }))} className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-magenta"><PlusIcon size={14} /></button>
                      <button aria-label="Remove" onClick={() => setCart(c => ({ ...c, [f.id]: 0 }))} className="ml-1 text-plum/50 hover:text-magenta"><TrashIcon size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-pink-100 px-6 py-5">
                <p className="flex justify-between text-lg font-black text-plum"><span>Subtotal</span><span>Rs. {subtotal.toLocaleString()}</span></p>
                <MagentaButton className="mt-4 w-full justify-between" onClick={() => { setCartOpen(false); scrollTo('order') }}>Place Order</MagentaButton>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {showBackToTop && (
      <motion.button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="back-top-button fixed bottom-6 right-6 z-[55] flex h-[50px] w-[50px] items-center justify-center overflow-hidden rounded-full border-0 bg-plum shadow-[0_0_0_4px_rgba(216,27,96,0.16)] transition-[width,border-radius,background-color] duration-300 hover:w-[140px] hover:rounded-full hover:bg-magenta focus-visible:w-[140px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta focus-visible:ring-offset-2"
      >
        <svg className="back-top-icon h-3 w-3 shrink-0" viewBox="0 0 384 512" aria-hidden="true"><path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" /></svg>
        <span className="back-top-label absolute text-[13px] font-bold text-white">Back to Top</span>
      </motion.button>
      )}
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-plum px-5 py-3 font-bold text-white shadow-soft">
            <CircleCheckIcon size={18} className="text-pink-300" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
