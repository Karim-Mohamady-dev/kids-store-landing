import { useEffect, useState } from 'react'
import { Baby, Check, Heart, Leaf, Minus, Plus, Ruler, ShoppingBag, Sparkle, Sun, Trash, Truck, X } from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'

type Age = 'baby' | 'toddler' | 'kids'
type Kind = 'onesie' | 'romper' | 'sleepsuit' | 'tee' | 'overalls' | 'dress' | 'joggers' | 'hoodie' | 'shorts' | 'sneakers' | 'skirt' | 'boots' | 'sandals' | 'sweater'
type Product = { id: string; nameKey: string; descKey: string; group: Age; price: number; kind: Kind; color: string; bg: string; sizes: string[] }
type CartItem = { key: string; name: string; price: number; size: string; qty: number; kind: Kind; color: string }

const PRODUCTS: Product[] = [
  { id: 'sunny-onesie', nameKey: 'p1Name', descKey: 'p1Desc', group: 'baby', price: 14, kind: 'onesie', color: '#FFC93C', bg: '#FFF3C4', sizes: ['0–6m', '6–12m', '12–18m', '18–24m'] },
  { id: 'cloud-romper', nameKey: 'p2Name', descKey: 'p2Desc', group: 'baby', price: 18, kind: 'romper', color: '#7DD3FC', bg: '#E0F2FE', sizes: ['0–6m', '6–12m', '12–18m', '18–24m'] },
  { id: 'star-sleepsuit', nameKey: 'p3Name', descKey: 'p3Desc', group: 'baby', price: 22, kind: 'sleepsuit', color: '#6EE7B7', bg: '#D1FAE5', sizes: ['0–6m', '6–12m', '12–18m', '18–24m'] },
  { id: 'duck-tee', nameKey: 'p4Name', descKey: 'p4Desc', group: 'baby', price: 12, kind: 'tee', color: '#FB7185', bg: '#FFE4E6', sizes: ['0–6m', '6–12m', '12–18m', '18–24m'] },
  { id: 'rainbow-tee', nameKey: 'p5Name', descKey: 'p5Desc', group: 'toddler', price: 16, kind: 'tee', color: '#F472B6', bg: '#FCE7F3', sizes: ['2T', '3T', '4T'] },
  { id: 'dino-overalls', nameKey: 'p6Name', descKey: 'p6Desc', group: 'toddler', price: 28, kind: 'overalls', color: '#34D399', bg: '#D1FAE5', sizes: ['2T', '3T', '4T'] },
  { id: 'twirl-dress', nameKey: 'p7Name', descKey: 'p7Desc', group: 'toddler', price: 24, kind: 'dress', color: '#F97316', bg: '#FFEDD5', sizes: ['2T', '3T', '4T'] },
  { id: 'comfy-joggers', nameKey: 'p8Name', descKey: 'p8Desc', group: 'toddler', price: 20, kind: 'joggers', color: '#60A5FA', bg: '#DBEAFE', sizes: ['2T', '3T', '4T'] },
  { id: 'adventure-hoodie', nameKey: 'p9Name', descKey: 'p9Desc', group: 'kids', price: 32, kind: 'hoodie', color: '#FFC93C', bg: '#FFF3C4', sizes: ['4', '5', '6', '7–8'] },
  { id: 'sunshine-dress', nameKey: 'p10Name', descKey: 'p10Desc', group: 'kids', price: 36, kind: 'dress', color: '#FBBF24', bg: '#FEF3C7', sizes: ['4', '5', '6', '7–8'] },
  { id: 'explorer-shorts', nameKey: 'p11Name', descKey: 'p11Desc', group: 'kids', price: 18, kind: 'shorts', color: '#2DD4BF', bg: '#CCFBF1', sizes: ['4', '5', '6', '7–8'] },
  { id: 'sunny-sneakers', nameKey: 'p12Name', descKey: 'p12Desc', group: 'kids', price: 48, kind: 'sneakers', color: '#FB7185', bg: '#FFE4E6', sizes: ['4', '5', '6', '7–8'] },
]

const TOPS = [
  { nameKey: 'top1Name', price: 16, kind: 'tee' as Kind, color: '#FFC93C' },
  { nameKey: 'top2Name', price: 28, kind: 'hoodie' as Kind, color: '#F472B6' },
  { nameKey: 'top3Name', price: 24, kind: 'sweater' as Kind, color: '#7DD3FC' },
]
const BOTTOMS = [
  { nameKey: 'bottom1Name', price: 18, kind: 'shorts' as Kind, color: '#60A5FA' },
  { nameKey: 'bottom2Name', price: 20, kind: 'skirt' as Kind, color: '#FB7185' },
  { nameKey: 'bottom3Name', price: 22, kind: 'joggers' as Kind, color: '#34D399' },
]
const SHOES = [
  { nameKey: 'shoe1Name', price: 32, kind: 'sneakers' as Kind, color: '#FB7185' },
  { nameKey: 'shoe2Name', price: 26, kind: 'boots' as Kind, color: '#F97316' },
  { nameKey: 'shoe3Name', price: 18, kind: 'sandals' as Kind, color: '#FBBF24' },
]

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.min(255, Math.max(0, (n >> 16) + amt))
  const g = Math.min(255, Math.max(0, ((n >> 8) & 0xff) + amt))
  const b = Math.min(255, Math.max(0, (n & 0xff) + amt))
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
}

function ClothingSVG({ kind, color, big }: { kind: Kind; color: string; big?: boolean }) {
  const dark = shade(color, -40)
  const light = shade(color, 40)
  const s = big ? 220 : 150
  const inner = () => {
    switch (kind) {
      case 'onesie':
        return (<><path d="M60 30 L140 30 L165 55 L145 80 L140 70 L140 150 Q140 170 120 170 L80 170 Q60 170 60 150 L60 70 L55 80 L35 55 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><circle cx="85" cy="150" r="5" fill="#fff" stroke={dark} strokeWidth="2" /><circle cx="115" cy="150" r="5" fill="#fff" stroke={dark} strokeWidth="2" /><circle cx="100" cy="55" r="10" fill={light} /></>)
      case 'romper':
        return (<><path d="M65 25 L135 25 L160 50 L142 72 L138 65 L138 120 L118 120 L100 95 L82 120 L62 120 L62 65 L58 72 L40 50 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><circle cx="100" cy="50" r="9" fill="#fff" /><circle cx="82" cy="50" r="4" fill={dark} /><circle cx="118" cy="50" r="4" fill={dark} /></>)
      case 'sleepsuit':
        return (<><path d="M65 25 L135 25 L160 50 L142 72 L138 65 L138 165 L118 165 L100 130 L82 165 L62 165 L62 65 L58 72 L40 50 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><line x1="100" y1="35" x2="100" y2="130" stroke="#fff" strokeWidth="4" strokeDasharray="8 6" /><path d="M78 45 l3 6 6 1 -5 5 1 6 -6 -3 -6 3 1 -6 -5 -5 6 -1 z" fill="#fff" /></>)
      case 'tee':
        return (<><path d="M60 30 L140 30 L170 55 L148 85 L138 72 L138 155 L62 155 L62 72 L52 85 L30 55 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><circle cx="100" cy="95" r="22" fill={light} stroke={dark} strokeWidth="3" /><circle cx="92" cy="90" r="3" fill={dark} /><circle cx="108" cy="90" r="3" fill={dark} /><path d="M92 102 Q100 110 108 102" stroke={dark} strokeWidth="3" fill="none" strokeLinecap="round" /></>)
      case 'sweater':
        return (<><path d="M60 30 L140 30 L170 55 L148 85 L138 72 L138 155 L62 155 L62 72 L52 85 L30 55 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><path d="M88 70 l4 8 9 1 -6 6 1 9 -8 -4 -8 4 1 -9 -6 -6 9 -1 z" fill="#fff" stroke={dark} strokeWidth="2" /><line x1="62" y1="140" x2="138" y2="140" stroke={dark} strokeWidth="3" /></>)
      case 'overalls':
        return (<><rect x="78" y="18" width="12" height="40" fill={color} stroke={dark} strokeWidth="3" /><rect x="110" y="18" width="12" height="40" fill={color} stroke={dark} strokeWidth="3" /><path d="M65 55 L135 55 L135 165 L112 165 L100 120 L88 165 L65 165 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><circle cx="100" cy="85" r="12" fill={light} stroke={dark} strokeWidth="3" /></>)
      case 'dress':
        return (<><path d="M70 25 L130 25 L140 85 L170 160 L30 160 L60 85 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><circle cx="100" cy="55" r="10" fill="#fff" /><path d="M60 85 L140 85" stroke={dark} strokeWidth="3" /><circle cx="75" cy="125" r="6" fill={light} /><circle cx="125" cy="125" r="6" fill={light} /></>)
      case 'joggers':
        return (<><path d="M65 30 L135 30 L135 165 L110 165 L100 95 L90 165 L65 165 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><rect x="65" y="30" width="70" height="14" fill={light} stroke={dark} strokeWidth="3" /><rect x="65" y="150" width="25" height="15" fill={light} stroke={dark} strokeWidth="2" /><rect x="110" y="150" width="25" height="15" fill={light} stroke={dark} strokeWidth="2" /></>)
      case 'shorts':
        return (<><path d="M65 30 L135 30 L140 110 L112 110 L100 70 L88 110 L60 110 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><rect x="65" y="30" width="70" height="14" fill={light} stroke={dark} strokeWidth="3" /></>)
      case 'skirt':
        return (<><rect x="65" y="30" width="70" height="16" fill={dark} /><path d="M65 46 L135 46 L160 150 L40 150 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><circle cx="100" cy="95" r="10" fill={light} /></>)
      case 'hoodie':
        return (<><path d="M70 45 C70 15 130 15 130 45 C130 60 122 68 112 72 L88 72 C78 68 70 60 70 45 Z" fill={dark} /><path d="M55 65 L145 65 L145 160 L55 160 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><path d="M55 65 L35 110 L55 120 L62 85 Z" fill={color} stroke={dark} strokeWidth="3" /><path d="M145 65 L165 110 L145 120 L138 85 Z" fill={color} stroke={dark} strokeWidth="3" /><rect x="72" y="125" width="56" height="28" rx="6" fill={light} stroke={dark} strokeWidth="3" /></>)
      case 'sneakers':
        return (<><path d="M35 115 L75 75 L95 75 L105 105 L165 105 Q175 105 175 120 L175 135 Q175 145 160 145 L45 145 Q30 145 30 130 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><rect x="35" y="135" width="140" height="14" rx="7" fill="#fff" stroke={dark} strokeWidth="3" /><line x1="85" y1="85" x2="95" y2="100" stroke="#fff" strokeWidth="4" /></>)
      case 'boots':
        return (<><path d="M75 30 L105 30 L105 105 L160 120 Q172 124 172 138 L172 148 L60 148 L60 105 Z" fill={color} stroke={dark} strokeWidth="4" strokeLinejoin="round" /><rect x="60" y="135" width="112" height="13" fill={dark} /><rect x="75" y="30" width="30" height="14" fill={light} stroke={dark} strokeWidth="3" /></>)
      case 'sandals':
        return (<><ellipse cx="100" cy="135" rx="70" ry="16" fill={color} stroke={dark} strokeWidth="4" /><path d="M70 130 Q85 95 100 95 Q115 95 130 130" fill="none" stroke={dark} strokeWidth="5" strokeLinecap="round" /><circle cx="100" cy="98" r="7" fill={light} stroke={dark} strokeWidth="3" /></>)
      default:
        return null
    }
  }
  return (<svg viewBox="0 0 200 200" width={s} height={s} role="img" aria-label={kind + ' illustration'}>{inner()}</svg>)
}

function loadCart(): CartItem[] {
  try { const raw = localStorage.getItem('kids-store-cart'); return raw ? (JSON.parse(raw) as CartItem[]) : [] } catch { return [] }
}

const SIZE_ROWS = [
  { ageKey: 'sizeRowBaby', size: '0–6m · 6–12m · 12–18m · 18–24m', height: '50–86 cm', weight: '3–12 kg' },
  { ageKey: 'sizeRowToddler', size: '2T · 3T · 4T', height: '86–104 cm', weight: '12–17 kg' },
  { ageKey: 'sizeRowKids', size: '4 · 5 · 6 · 7–8', height: '104–128 cm', weight: '17–26 kg' },
]

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [age, setAge] = useState<Age>('baby')
  const [cart, setCart] = useState<CartItem[]>(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [sizes, setSizes] = useState<Record<string, string>>({})
  const [badgePop, setBadgePop] = useState(0)
  const [toast, setToast] = useState('')
  const [step, setStep] = useState<'cart' | 'form' | 'success'>('cart')
  const [orderNo, setOrderNo] = useState('')
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '' })
  const [formErr, setFormErr] = useState('')
  const [news, setNews] = useState('')
  const [newsMsg, setNewsMsg] = useState('')
  const [topIdx, setTopIdx] = useState(0)
  const [bottomIdx, setBottomIdx] = useState(0)
  const [shoeIdx, setShoeIdx] = useState(0)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('kids-store-lang', lang) } catch { /* ignore */ }
  }, [lang])
  useEffect(() => { try { localStorage.setItem('kids-store-cart', JSON.stringify(cart)) } catch { /* ignore */ } }, [cart])
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 2200); return () => clearTimeout(id) }, [toast])

  const count = cart.reduce((s, i) => s + i.qty, 0)
  const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0)
  const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 6
  const visible = PRODUCTS.filter((p) => p.group === age)
  const outfitTotal = TOPS[topIdx].price + BOTTOMS[bottomIdx].price + SHOES[shoeIdx].price
  const outfitSize = age === 'baby' ? '12–18m' : age === 'toddler' ? '3T' : '5'

  function addItem(item: Omit<CartItem, 'qty' | 'key'>) {
    const key = item.name + '|' + item.size + '|' + item.kind
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.key === key)
      if (idx >= 0) { const next = [...prev]; next[idx] = { ...next[idx], qty: next[idx].qty + 1 }; return next }
      return [...prev, { ...item, key, qty: 1 }]
    })
    setBadgePop((n) => n + 1)
    setToast(t('added'))
  }

  function addProduct(p: Product) {
    const size = sizes[p.id]
    if (!size) { setToast(t('selectSizeFirst')); return }
    addItem({ name: t(p.nameKey), price: p.price, size, kind: p.kind, color: p.color })
  }

  function addOutfit() {
    const top = TOPS[topIdx]; const bottom = BOTTOMS[bottomIdx]; const shoe = SHOES[shoeIdx]
    addItem({ name: t(top.nameKey), price: top.price, size: outfitSize, kind: top.kind, color: top.color })
    addItem({ name: t(bottom.nameKey), price: bottom.price, size: outfitSize, kind: bottom.kind, color: bottom.color })
    addItem({ name: t(shoe.nameKey), price: shoe.price, size: outfitSize, kind: shoe.kind, color: shoe.color })
  }

  function placeOrder() {
    if (!form.name.trim()) { setFormErr(t('errName')); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) { setFormErr(t('errEmail')); return }
    if (!form.address.trim()) { setFormErr(t('errAddress')); return }
    if (!form.city.trim()) { setFormErr(t('errCity')); return }
    setFormErr('')
    setOrderNo('SS-' + String(Math.floor(1000 + Math.random() * 9000)))
    setStep('success')
    setCart([])
  }

  function subscribe() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(news.trim())) { setNewsMsg(t('newsInvalid')); return }
    setNewsMsg(t('newsSuccess')); setNews('')
  }

  const ageTabs: { id: Age; label: string; sub: string; bg: string }[] = [
    { id: 'baby', label: t('ageBaby'), sub: t('ageBabySub'), bg: 'bg-amber-400' },
    { id: 'toddler', label: t('ageToddler'), sub: t('ageToddlerSub'), bg: 'bg-rose-400' },
    { id: 'kids', label: t('ageKids'), sub: t('ageKidsSub'), bg: 'bg-sky-400' },
  ]

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-neutral-800">
      <div className="bg-coral-500 bg-[#FF6B6B] py-2 text-center text-sm font-bold text-white">{t('freeShipBanner')}</div>
      <header className="sticky top-0 z-40 bg-white/90 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-amber-400 text-amber-900"><Sun size={26} weight="fill" /></span>
            <span>
              <span className="block font-display text-2xl font-bold leading-none text-neutral-900">{t('brand')}</span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-rose-500">{t('brandTag')}</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-bold md:flex">
            <a href="#shop" className="hover:text-rose-500">{t('navShop')}</a>
            <a href="#builder" className="hover:text-rose-500">{t('navBuilder')}</a>
            <a href="#why" className="hover:text-rose-500">{t('navWhy')}</a>
            <button onClick={() => setSizeGuideOpen(true)} className="flex items-center gap-1 hover:text-rose-500"><Ruler size={18} />{t('navSizeGuide')}</button>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="rounded-full border-2 border-neutral-900 px-3 py-1.5 text-sm font-bold hover:bg-neutral-900 hover:text-white">{t('langToggle')}</button>
            <button onClick={() => { setCartOpen(true); setStep('cart') }} className="relative flex items-center gap-2 rounded-full bg-rose-500 px-4 py-2 text-sm font-bold text-white hover:bg-rose-400" aria-label={t('cartTitle')}>
              <ShoppingBag size={20} weight="bold" />
              <span className="hidden sm:inline">{t('cartTitle')}</span>
              <span key={badgePop} className={`absolute -top-2 -end-2 grid h-6 w-6 place-items-center rounded-full bg-amber-400 text-xs font-extrabold text-neutral-900 ring-2 ring-white ${badgePop ? 'badge-pop' : ''}`}>{count}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-amber-200 via-[#FFF8E7] to-[#FFF8E7]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="drift absolute left-[8%] top-16 h-16 w-24 rounded-full bg-white/90" />
          <div className="drift absolute right-[12%] top-28 h-12 w-20 rounded-full bg-white/80" />
          <div className="spin-slow absolute right-[6%] top-10 text-amber-500"><Sparkle size={36} weight="fill" /></div>
          <div className="float-y absolute left-[45%] top-10 text-rose-400"><Sparkle size={24} weight="fill" /></div>
          <div className="float-y-slow absolute bottom-24 left-[4%] h-16 w-12 rounded-full bg-rose-400/80" />
          <div className="float-y absolute bottom-32 right-[4%] h-16 w-12 rounded-full bg-sky-400/80" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-rose-600 shadow-sm">{t('heroKicker')}</p>
            <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] sm:text-6xl">{t('heroTitle')}<br /><span className="text-rose-500">{t('heroTitle2')}</span></h1>
            <p className="mt-4 max-w-lg text-lg text-neutral-600">{t('heroSub')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#shop" className="rounded-full bg-rose-500 px-6 py-3 font-bold text-white shadow-lg hover:bg-rose-400">{t('heroCtaShop')}</a>
              <a href="#builder" className="rounded-full bg-white px-6 py-3 font-bold text-neutral-900 shadow hover:bg-amber-100">{t('heroCtaBuilder')}</a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[[t('heroStat1'), t('heroStat1Sub')], [t('heroStat2'), t('heroStat2Sub')], [t('heroStat3'), t('heroStat3Sub')]].map(([a, b]) => (
                <div key={a} className="rounded-2xl bg-white p-3 shadow-sm"><p className="font-display text-base font-bold sm:text-lg">{a}</p><p className="text-xs text-neutral-500">{b}</p></div>
              ))}
            </div>
            <p className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">{t('demoNote')}</p>
          </div>
          <div className="relative mx-auto flex h-80 w-80 items-center justify-center rounded-full bg-white shadow-xl sm:h-96 sm:w-96">
            <div className="float-y absolute -top-4 -start-2 text-amber-500"><Sun size={64} weight="fill" /></div>
            <div className="text-center">
              <ClothingSVG kind="tee" color="#FFC93C" big />
              <div className="-mt-6 flex justify-center gap-2">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sky-300 text-white"><Baby size={24} weight="bold" /></span>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-rose-300 text-white"><Heart size={24} weight="fill" /></span>
              </div>
            </div>
            <span className="absolute bottom-4 end-6 rounded-full bg-mint-200 bg-emerald-200 px-3 py-1 text-sm font-bold text-emerald-800">$12 – $48</span>
          </div>
        </div>
      </section>

      {/* Shop by age */}
      <section id="shop" className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-center font-display text-4xl font-extrabold">{t('shopTitle')}</h2>
        <p className="mt-1 text-center text-neutral-600">{t('shopSub')}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3" role="tablist" aria-label={t('shopTitle')}>
          {ageTabs.map((tab) => (
            <button key={tab.id} role="tab" aria-selected={age === tab.id} onClick={() => setAge(tab.id)} className={`rounded-3xl px-6 py-4 text-start shadow-sm transition ${age === tab.id ? tab.bg + ' scale-105 text-white shadow-lg' : 'bg-white hover:bg-amber-50'}`}>
              <span className="block font-display text-xl font-bold">{tab.label}</span>
              <span className={`block text-sm ${age === tab.id ? 'text-white/90' : 'text-neutral-500'}`}>{tab.sub}</span>
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex justify-center py-4" style={{ background: p.bg }}>
                <div className="float-y-slow"><ClothingSVG kind={p.kind} color={p.color} /></div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-bold leading-tight">{t(p.nameKey)}</h3>
                  <p className="font-display text-xl font-bold text-rose-500">${p.price}</p>
                </div>
                <p className="mt-1 text-sm text-neutral-500">{t(p.descKey)}</p>
                <p className="mt-3 text-sm font-bold">{t('sizeLabel')}</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {p.sizes.map((s) => (
                    <button key={s} onClick={() => setSizes({ ...sizes, [p.id]: s })} className={`rounded-full px-3 py-1.5 text-sm font-bold ${sizes[p.id] === s ? 'bg-neutral-900 text-white' : 'bg-neutral-100 hover:bg-amber-100'}`}>{s}</button>
                  ))}
                </div>
                <button onClick={() => addProduct(p)} className="mt-4 w-full rounded-full bg-amber-400 py-2.5 font-bold text-neutral-900 hover:bg-amber-300">{t('addToCart')}</button>
                {!sizes[p.id] && <p className="mt-2 text-center text-xs font-bold text-rose-500">{t('selectSizeFirst')}</p>}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button onClick={() => setSizeGuideOpen(true)} className="inline-flex items-center gap-2 rounded-full border-2 border-neutral-900 px-5 py-2.5 font-bold hover:bg-white"><Ruler size={20} />{t('sizeGuideOpen')}</button>
        </div>
      </section>

      {/* Outfit builder */}
      <section id="builder" className="bg-sky-100 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center font-display text-4xl font-extrabold">{t('builderTitle')}</h2>
          <p className="mt-1 text-center text-neutral-600">{t('builderSub')}</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              {[
                { label: t('builderTop'), opts: TOPS, sel: topIdx, set: setTopIdx },
                { label: t('builderBottom'), opts: BOTTOMS, sel: bottomIdx, set: setBottomIdx },
                { label: t('builderShoes'), opts: SHOES, sel: shoeIdx, set: setShoeIdx },
              ].map((row) => (
                <div key={row.label}>
                  <p className="font-display text-xl font-bold">{row.label}</p>
                  <div className="mt-2 grid grid-cols-3 gap-3">
                    {row.opts.map((o, i) => (
                      <button key={o.nameKey} onClick={() => row.set(i)} className={`rounded-2xl bg-white p-3 shadow-sm ${row.sel === i ? 'ring-4 ring-rose-400' : 'hover:ring-2 hover:ring-amber-300'}`}>
                        <span className="flex justify-center"><ClothingSVG kind={o.kind} color={o.color} /></span>
                        <span className="mt-1 block text-sm font-bold">{t(o.nameKey)}</span>
                        <span className="text-sm font-bold text-rose-500">${o.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col items-center rounded-3xl bg-white p-6 shadow-lg">
              <p className="font-display text-2xl font-bold">{t('builderTitle')}</p>
              <div className="relative mt-2 flex flex-col items-center">
                <div className="-mb-8"><ClothingSVG kind={TOPS[topIdx].kind} color={TOPS[topIdx].color} /></div>
                <div className="-mb-6"><ClothingSVG kind={BOTTOMS[bottomIdx].kind} color={BOTTOMS[bottomIdx].color} /></div>
                <div><ClothingSVG kind={SHOES[shoeIdx].kind} color={SHOES[shoeIdx].color} /></div>
              </div>
              <p className="mt-2 text-center text-sm text-neutral-600">{t(TOPS[topIdx].nameKey)} · {t(BOTTOMS[bottomIdx].nameKey)} · {t(SHOES[shoeIdx].nameKey)}</p>
              <p className="mt-3 font-display text-3xl font-extrabold">{t('builderTotal')}: <span className="text-rose-500">${outfitTotal}</span></p>
              <p className="text-sm text-neutral-500">{t('sizeLabel')}: {outfitSize} ({t(age === 'baby' ? 'ageBaby' : age === 'toddler' ? 'ageToddler' : 'ageKids')})</p>
              <button onClick={addOutfit} className="mt-4 w-full rounded-full bg-rose-500 py-3.5 font-bold text-white hover:bg-rose-400">{t('builderAdd')} — ${outfitTotal}</button>
              <p className="mt-2 text-xs text-neutral-500">{t('builderEmpty')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why parents love us */}
      <section id="why" className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-center font-display text-4xl font-extrabold">{t('whyTitle')}</h2>
        <p className="mt-1 text-center text-neutral-600">{t('whySub')}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { icon: <Leaf size={32} weight="bold" />, bg: 'bg-emerald-100 text-emerald-600', title: t('why1Title'), text: t('why1Text') },
            { icon: <Sparkle size={32} weight="fill" />, bg: 'bg-amber-100 text-amber-600', title: t('why2Title'), text: t('why2Text') },
            { icon: <Truck size={32} weight="bold" />, bg: 'bg-sky-100 text-sky-600', title: t('why3Title'), text: t('why3Text') },
          ].map((f) => (
            <div key={f.title} className="rounded-3xl bg-white p-6 text-center shadow-sm">
              <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${f.bg}`}>{f.icon}</span>
              <h3 className="mt-4 font-display text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-neutral-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 pb-12">
        <div className="rounded-3xl bg-rose-500 p-8 text-center text-white shadow-lg">
          <h2 className="font-display text-3xl font-extrabold">{t('newsTitle')}</h2>
          <p className="mx-auto mt-1 max-w-xl text-rose-100">{t('newsSub')}</p>
          <div className="mx-auto mt-5 flex max-w-md gap-2">
            <input value={news} onChange={(e) => { setNews(e.target.value); setNewsMsg('') }} placeholder={t('newsPlaceholder')} type="email" className="min-w-0 flex-1 rounded-full px-4 py-3 text-sm text-neutral-900 focus:outline-none focus:ring-4 focus:ring-amber-300" />
            <button onClick={subscribe} className="rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-neutral-900 hover:bg-amber-300">{t('newsButton')}</button>
          </div>
          {newsMsg && <p className="mt-3 font-bold">{newsMsg}</p>}
        </div>
      </section>

      <footer className="bg-neutral-900 py-8 text-stone-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-sm">
          <p className="font-display text-xl font-bold text-white">{t('brand')}</p>
          <p>{t('footerShop')} · {t('footerShipping')} · {t('footerHelp')} · {t('footerContact')}</p>
          <p>© 2026 {t('brand')} — {t('footerRights')}</p>
        </div>
        <p className="mx-auto mt-4 max-w-7xl px-4 text-xs text-stone-500">{t('footerNote')}</p>
      </footer>

      {/* Size guide modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSizeGuideOpen(false)}>
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div><h3 className="font-display text-3xl font-bold">{t('sizeGuideTitle')}</h3><p className="text-neutral-600">{t('sizeGuideSub')}</p></div>
              <button onClick={() => setSizeGuideOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-neutral-100 hover:bg-neutral-200" aria-label={t('close')}><X size={20} /></button>
            </div>
            <table className="mt-5 w-full text-sm">
              <thead><tr className="bg-amber-100 text-start"><th className="rounded-s-xl p-3 text-start">{t('sizeAge')}</th><th className="p-3 text-start">{t('sizeSize')}</th><th className="p-3 text-start">{t('sizeHeight')}</th><th className="rounded-e-xl p-3 text-start">{t('sizeWeight')}</th></tr></thead>
              <tbody>
                {SIZE_ROWS.map((r) => (
                  <tr key={r.ageKey} className="border-b border-neutral-100"><td className="p-3 font-bold">{t(r.ageKey)}</td><td className="p-3">{r.size}</td><td className="p-3">{r.height}</td><td className="p-3">{r.weight}</td></tr>
                ))}
              </tbody>
            </table>
            <button onClick={() => setSizeGuideOpen(false)} className="mt-5 w-full rounded-full bg-neutral-900 py-3 font-bold text-white">{t('close')}</button>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60" onClick={() => setCartOpen(false)}>
          <aside className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b p-4">
              <h3 className="font-display text-2xl font-bold">{step === 'success' ? t('orderSuccessTitle') : step === 'form' ? t('checkoutTitle') : t('cartTitle')}</h3>
              <button onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-neutral-100" aria-label={t('close')}><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {step === 'success' ? (
                <div className="text-center">
                  <p className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-700"><Check size={32} weight="bold" /></p>
                  <p className="mt-4 font-bold">{t('orderNumber')}: {orderNo}</p>
                  <p className="mt-2 text-neutral-600">{t('orderSuccessText')}</p>
                  <button onClick={() => { setCartOpen(false); setStep('cart') }} className="mt-6 w-full rounded-full bg-neutral-900 py-3 font-bold text-white">{t('backToShop')}</button>
                </div>
              ) : step === 'form' ? (
                <div className="space-y-3">
                  {([['name', t('checkoutName'), 'text'], ['email', t('checkoutEmail'), 'email'], ['address', t('checkoutAddress'), 'text'], ['city', t('checkoutCity'), 'text']] as const).map(([k, label, type]) => (
                    <label key={k} className="block"><span className="text-sm font-bold">{label}</span><input type={type} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400" /></label>
                  ))}
                  {formErr && <p className="text-sm font-bold text-red-600">{formErr}</p>}
                  <button onClick={placeOrder} className="w-full rounded-full bg-rose-500 py-3 font-bold text-white hover:bg-rose-400">{t('placeOrder')} — ${subtotal + shipping}</button>
                  <button onClick={() => setStep('cart')} className="w-full rounded-full border-2 border-neutral-900 py-2.5 font-bold">{t('continueShopping')}</button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag size={48} className="mx-auto text-neutral-300" />
                  <p className="mt-4 font-bold">{t('cartEmpty')}</p>
                  <p className="text-neutral-500">{t('cartEmptyHint')}</p>
                  <button onClick={() => setCartOpen(false)} className="mt-6 rounded-full bg-neutral-900 px-6 py-3 font-bold text-white">{t('cartBrowse')}</button>
                </div>
              ) : (
                <>
                  <ul className="space-y-3">
                    {cart.map((item) => (
                      <li key={item.key} className="flex gap-3 rounded-2xl bg-neutral-50 p-3">
                        <div className="flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-amber-100"><ClothingSVG kind={item.kind} color={item.color} /></div>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold">{item.name}</p>
                          <p className="text-xs text-neutral-500">{item.size}</p>
                          <p className="font-bold">${item.price}</p>
                          <div className="mt-1 flex items-center gap-2">
                            <button onClick={() => setCart(cart.map((c) => c.key === item.key ? { ...c, qty: Math.max(1, c.qty - 1) } : c))} className="grid h-7 w-7 place-items-center rounded-full bg-white ring-1 ring-neutral-300" aria-label="Decrease"><Minus size={14} /></button>
                            <span className="font-bold">{item.qty}</span>
                            <button onClick={() => setCart(cart.map((c) => c.key === item.key ? { ...c, qty: c.qty + 1 } : c))} className="grid h-7 w-7 place-items-center rounded-full bg-white ring-1 ring-neutral-300" aria-label="Increase"><Plus size={14} /></button>
                            <button onClick={() => setCart(cart.filter((c) => c.key !== item.key))} className="ms-auto flex items-center gap-1 text-xs font-bold text-red-600"><Trash size={14} />{t('remove')}</button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => setCart([])} className="mt-3 text-sm font-bold text-neutral-500 underline">{t('clearCart')}</button>
                  <dl className="mt-4 space-y-1 border-t pt-4 text-sm">
                    <div className="flex justify-between"><dt>{t('subtotal')}</dt><dd className="font-bold">${subtotal}</dd></div>
                    <div className="flex justify-between"><dt>{t('shipping')}</dt><dd className="font-bold">{shipping === 0 ? t('shippingFree') : '$' + shipping}</dd></div>
                    <div className="flex justify-between text-base"><dt className="font-bold">{t('total')}</dt><dd className="font-bold">${subtotal + shipping}</dd></div>
                  </dl>
                  <p className="mt-2 text-xs text-neutral-500">{t('freeShipBanner')}</p>
                  <button onClick={() => setStep('form')} className="mt-3 w-full rounded-full bg-rose-500 py-3 font-bold text-white hover:bg-rose-400">{t('checkout')} — ${subtotal + shipping}</button>
                </>
              )}
            </div>
          </aside>
        </div>
      )}

      {toast && <p className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 whitespace-nowrap rounded-full bg-neutral-900 px-5 py-2.5 font-bold text-white shadow-xl">{toast}</p>}
    </div>
  )
}
