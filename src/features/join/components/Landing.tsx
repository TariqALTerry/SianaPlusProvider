import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Check,
  GraduationCap,
  House,
  Inbox,
  LayoutDashboard,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { JoinCategoryOption } from '@/api/types'
import { LogoMark } from '@/features/auth/AuthLayout'
import { cn } from '@/lib/utils'
import earnings from '../assets/tech-earnings.webp'
import job from '../assets/tech-job.webp'
import today from '../assets/tech-today.webp'

/** Screenshots of the real technician app (siana_app, technician side, demo data on a local server). */
const SHOTS: Array<{ key: 'today' | 'job' | 'earnings'; src: string }> = [
  { key: 'today', src: today },
  { key: 'job', src: job },
  { key: 'earnings', src: earnings },
]

const NAV = ['about', 'offer', 'why', 'how'] as const
const TRUST = ['free', 'noPassword', 'minutes'] as const
const JOURNEY: Array<{ key: 'order' | 'prepare' | 'deliver' | 'paid'; icon: LucideIcon }> = [
  { key: 'order', icon: House },
  { key: 'prepare', icon: Sparkles },
  { key: 'deliver', icon: Smartphone },
  { key: 'paid', icon: ShieldCheck },
]
const OFFER: Array<{ key: 'orders' | 'paid' | 'prices' | 'day' | 'dashboard' | 'training'; icon: LucideIcon; wide?: boolean }> = [
  { key: 'orders', icon: Inbox, wide: true },
  { key: 'paid', icon: ShieldCheck },
  { key: 'prices', icon: BadgeCheck },
  { key: 'day', icon: CalendarClock },
  { key: 'dashboard', icon: LayoutDashboard },
  { key: 'training', icon: GraduationCap, wide: true },
]
const WHY = ['find', 'price', 'paid', 'day'] as const
const HOW: Array<{ key: 'apply' | 'call' | 'train' | 'go'; icon: LucideIcon }> = [
  { key: 'apply', icon: MessageCircle },
  { key: 'call', icon: PhoneCall },
  { key: 'train', icon: GraduationCap },
  { key: 'go', icon: Zap },
]
const FAQ = ['cost', 'who', 'city', 'papers'] as const

const wrap = 'mx-auto w-full max-w-6xl px-5 sm:px-8'
const section = 'scroll-mt-16 py-14 sm:py-20'
const kicker = 'text-sm font-bold text-primary'
const h2 = 'mt-2 text-balance text-[1.7rem] font-bold leading-snug sm:text-4xl sm:leading-snug'
const yellow =
  'inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-brand-yellow px-7 text-[1.05rem] font-bold text-brand-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0'

function Tile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={cn('flex size-[3.25rem] shrink-0 items-center justify-center rounded-2xl', className)}>
      <Icon className="size-6" aria-hidden />
    </span>
  )
}

/**
 * The page before the application (note 90, rebuilt as the providers' introduction): who we are, what the provider
 * gets, why, how to join, and «احجز اسمك» which opens the conversation with the name already answered. Every button
 * opens the same conversation. The section list comes from the real catalog; nothing here promises a perk.
 */
export function Landing({
  onStart,
  resume,
  categories,
}: {
  /** Opens the conversation; a name typed in «احجز اسمك» is passed as its first answer. */
  onStart: (name?: string) => void
  /** This device already holds a registration: the buttons continue it. */
  resume: boolean
  /** The catalog's sections (`GET catalog`); the strip is hidden until they arrive. */
  categories: JoinCategoryOption[]
}) {
  const { t, i18n } = useTranslation('join')
  const rtl = i18n.dir() === 'rtl'
  const Forward = rtl ? ArrowLeft : ArrowRight
  const [lead, setLead] = useState('')
  const name = lead.trim()
  const cta = resume ? t('landing.resume') : t('landing.cta')

  const reserve = (e: FormEvent) => {
    e.preventDefault()
    onStart(name || undefined)
  }

  return (
    <div className="min-h-[100dvh] scroll-smooth bg-background pb-24 motion-reduce:scroll-auto sm:pb-0">
      <nav className="sticky top-0 z-30 border-b border-white/10 bg-brand-deep/95 text-white backdrop-blur" aria-label={t('brand')}>
        <div className={cn(wrap, 'flex h-16 items-center gap-3')}>
          <LogoMark className="size-9" />
          <div className="min-w-0 leading-tight">
            <div className="font-bold">{t('brand')}</div>
            <div className="truncate text-xs text-brand-mint">{t('partners')}</div>
          </div>
          <div className="ms-auto hidden items-center gap-1 lg:flex">
            {NAV.map((key) => (
              <a key={key} href={`#join-${key}`} className="rounded-full px-3.5 py-2 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white">
                {t(`landing.nav.${key}`)}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onStart()}
            className="ms-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-yellow px-5 text-sm font-bold text-brand-deep lg:ms-2"
          >
            {resume ? t('landing.resume') : t('landing.nav.cta')} <Forward className="size-4" aria-hidden />
          </button>
        </div>
      </nav>

      <header className="hero-gradient relative overflow-hidden text-white">
        <div className="brand-pattern absolute inset-0 opacity-80" aria-hidden />
        <div className={cn(wrap, 'relative grid items-center gap-10 pb-0 pt-10 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6')}>
          <div className="lg:pb-20">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-mint/40 bg-white/5 px-4 py-1.5 text-sm font-medium text-brand-mint">
              <span className="size-2 rounded-full bg-brand-yellow" aria-hidden /> {t('landing.eyebrow')}
            </p>
            <h1 className="mt-5 text-balance text-[2.5rem] font-bold leading-[1.25] sm:text-6xl sm:leading-[1.2]">
              {t('landing.headlineA')} <span className="text-brand-yellow">{t('landing.headlineB')}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-loose text-white/85">{t('landing.sub')}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => onStart()} className={cn(yellow, 'w-full sm:w-auto')}>
                {cta} <Forward className="size-5" aria-hidden />
              </button>
              <a
                href="#join-about"
                className="inline-flex min-h-14 w-full items-center justify-center rounded-full border border-white/40 px-7 text-[1.05rem] font-bold text-white hover:bg-white/10 sm:w-auto"
              >
                {t('landing.more')}
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
              {TRUST.map((key) => (
                <li key={key} className="flex items-center gap-2">
                  <Check className="size-4 text-brand-yellow" strokeWidth={3} aria-hidden /> {t(`landing.trust.${key}`)}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[19rem] self-end">
            <div className="overflow-hidden rounded-t-[2.2rem] border-[6px] border-b-0 border-brand-ink bg-brand-ink shadow-2xl">
              <img src={today} alt={t('landing.app.shots.today')} decoding="async" className="block h-[25rem] w-full object-cover object-top sm:h-[29rem]" />
            </div>
            <p className="absolute -start-4 top-28 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-sm font-bold text-brand-ink shadow-xl sm:-start-16 lg:-start-32">
              <ShieldCheck className="size-5 text-brand-primary" aria-hidden /> {t('landing.chips.paid')}
            </p>
            <p className="absolute -end-3 top-56 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-sm font-bold text-brand-ink shadow-xl sm:-end-12 lg:-end-8">
              <BadgeCheck className="size-5 text-brand-primary" aria-hidden /> {t('landing.chips.price')}
            </p>
          </div>
        </div>
      </header>

      {categories.length > 0 && (
        <div className="border-b bg-surface">
          <div className={cn(wrap, 'flex flex-wrap items-center gap-2.5 py-5')}>
            <p className="me-2 text-sm font-semibold text-muted-foreground">{t('landing.strip')}</p>
            {categories.map((c) => (
              <span key={c.id} className="inline-flex min-h-10 items-center gap-2 rounded-full border bg-background px-4 text-sm font-semibold">
                {c.iconUrl ? <img src={c.iconUrl} alt="" className="size-5 object-contain" /> : <Wrench className="size-4 text-primary" aria-hidden />}
                {c.nameAr}
              </span>
            ))}
          </div>
        </div>
      )}

      <section id="join-about" className={section}>
        <div className={cn(wrap, 'grid gap-10 lg:grid-cols-2 lg:gap-16')}>
          <div>
            <p className={kicker}>{t('landing.about.kicker')}</p>
            <h2 className={h2}>{t('landing.about.title')}</h2>
            <p className="mt-5 text-lg leading-loose text-muted-foreground">{t('landing.about.p1')}</p>
            <p className="mt-4 border-s-4 border-brand-yellow ps-4 text-lg font-semibold leading-loose">{t('landing.about.p2')}</p>
          </div>
          <div className="rounded-3xl border bg-surface p-6 shadow-sm sm:p-8">
            <h3 className="text-sm font-bold text-muted-foreground">{t('landing.about.journeyTitle')}</h3>
            <ol className="mt-5">
              {JOURNEY.map(({ key, icon: Icon }, i) => (
                <li key={key} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < JOURNEY.length - 1 && <span className="absolute bottom-0 start-[1.45rem] top-12 w-0.5 bg-border" aria-hidden />}
                  <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div className="pt-0.5">
                    <p className="font-bold leading-snug">{t(`landing.about.journey.${key}.title`)}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{t(`landing.about.journey.${key}.body`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="join-offer" className={cn(section, 'bg-surface')}>
        <div className={wrap}>
          <p className={kicker}>{t('landing.offer.kicker')}</p>
          <h2 className={h2}>{t('landing.offer.title')}</h2>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OFFER.map(({ key, icon, wide }, i) => {
              const dark = i === 0
              return (
                <li
                  key={key}
                  className={cn(
                    'rounded-3xl border p-6',
                    wide && 'lg:col-span-2',
                    dark ? 'hero-gradient border-transparent text-white' : key === 'training' ? 'border-brand-yellow/60 bg-brand-cream text-brand-ink' : 'bg-background',
                  )}
                >
                  <Tile icon={icon} className={dark ? 'bg-brand-yellow text-brand-deep' : 'bg-primary-soft text-primary'} />
                  <h3 className="mt-4 text-lg font-bold leading-snug">{t(`landing.offer.cards.${key}.title`)}</h3>
                  <p className={cn('mt-1.5 leading-relaxed', dark ? 'text-white/85' : key === 'training' ? 'text-brand-ink/80' : 'text-muted-foreground')}>
                    {t(`landing.offer.cards.${key}.body`)}
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <p className={kicker}>{t('landing.app.kicker')}</p>
          <h2 className={h2}>{t('landing.app.title')}</h2>
          <p className="mt-3 text-muted-foreground">{t('landing.app.sub')}</p>
          {/* Scrolls sideways inside its own box only; the page itself never does. */}
          <div className="-mx-5 mt-8 overflow-x-auto overscroll-x-contain px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
            <ul className="flex snap-x snap-mandatory gap-5 sm:grid sm:grid-cols-3 sm:gap-8">
              {SHOTS.map(({ key, src }) => (
                <li key={key} className="w-[68%] max-w-[17rem] shrink-0 snap-start sm:w-auto sm:max-w-none">
                  <figure className="sm:mx-auto sm:max-w-[17rem]">
                    <div className="overflow-hidden rounded-[1.6rem] border-[5px] border-brand-ink bg-brand-ink shadow-lg">
                      <img src={src} alt={t(`landing.app.shots.${key}`)} loading="lazy" decoding="async" className="block h-auto w-full" />
                    </div>
                    <figcaption className="mt-3 text-sm font-medium text-muted-foreground">{t(`landing.app.shots.${key}`)}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="join-why" className={cn(section, 'hero-gradient relative overflow-hidden text-white')}>
        <div className="brand-pattern absolute inset-0 opacity-60" aria-hidden />
        <div className={cn(wrap, 'relative')}>
          <p className="text-sm font-bold text-brand-mint">{t('landing.why.kicker')}</p>
          <h2 className={h2}>{t('landing.why.title')}</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            <WhyColumn title={t('landing.why.alone')} className="border border-white/15 bg-white/5">
              {WHY.map((key) => (
                <li key={key} className="flex items-start gap-3 text-white/75">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <X className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {t(`landing.why.rows.${key}.alone`)}
                </li>
              ))}
            </WhyColumn>
            <WhyColumn title={t('landing.why.withUs')} className="bg-white text-brand-ink shadow-2xl">
              {WHY.map((key) => (
                <li key={key} className="flex items-start gap-3 font-semibold">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-deep">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {t(`landing.why.rows.${key}.us`)}
                </li>
              ))}
            </WhyColumn>
          </div>
        </div>
      </section>

      <section id="join-how" className={section}>
        <div className={wrap}>
          <p className={kicker}>{t('landing.how.kicker')}</p>
          <h2 className={h2}>{t('landing.how.title')}</h2>
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW.map(({ key, icon }, i) => (
              <li key={key} className="relative overflow-hidden rounded-3xl border bg-surface p-6">
                <span dir="ltr" className="absolute -top-3 end-3 font-latin text-7xl font-bold text-primary/10 tabular" aria-hidden>
                  0{i + 1}
                </span>
                <Tile icon={icon} className="bg-primary-soft text-primary" />
                <h3 className="mt-4 text-lg font-bold leading-snug">{t(`landing.how.steps.${key}.title`)}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{t(`landing.how.steps.${key}.body`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="join-reserve" className={cn(section, 'overflow-hidden bg-brand-cream text-brand-ink')}>
        <div className={cn(wrap, 'grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]')}>
          <div>
            <p className="text-sm font-bold text-brand-primary">{t('landing.reserve.kicker')}</p>
            <h2 className={h2}>{t('landing.reserve.title')}</h2>
            <p className="mt-4 max-w-xl text-lg leading-loose text-brand-ink/80">{t('landing.reserve.body')}</p>
            <form onSubmit={reserve} className="mt-7 flex max-w-xl flex-wrap gap-3" noValidate>
              <label htmlFor="join-lead" className="sr-only">
                {t('landing.reserve.name')}
              </label>
              <input
                id="join-lead"
                value={lead}
                onChange={(e) => setLead(e.target.value)}
                maxLength={150}
                autoComplete="name"
                placeholder={t('landing.reserve.name')}
                className="h-14 min-w-0 flex-[1_1_14rem] rounded-full border-2 border-brand-ink/15 bg-white px-6 text-base text-brand-ink outline-none placeholder:text-brand-muted focus:border-brand-primary"
              />
              <button type="submit" className="inline-flex min-h-14 flex-[1_1_auto] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-brand-deep px-7 text-[1.05rem] font-bold text-white hover:bg-brand-deep2">
                {t('landing.reserve.cta')} <Forward className="size-5" aria-hidden />
              </button>
            </form>
            <p className="mt-3 text-sm text-brand-ink/70">{t('landing.reserve.note')}</p>
          </div>

          <div className="hero-gradient relative mx-auto aspect-[1.6] w-full max-w-md -rotate-2 overflow-hidden rounded-3xl p-6 text-white shadow-2xl motion-reduce:rotate-0" aria-hidden>
            <div className="brand-pattern absolute inset-0 opacity-80" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <LogoMark className="size-10" />
                <span className="rounded-full border border-brand-yellow/70 px-3 py-1 text-xs font-bold text-brand-yellow">{t('landing.reserve.kicker')}</span>
              </div>
              <div>
                <p className="text-xs text-brand-mint">{t('landing.reserve.cardName')}</p>
                <p className={cn('mt-1 truncate text-2xl font-bold', !name && 'text-brand-mint/70')}>{name || t('landing.reserve.cardEmpty')}</p>
              </div>
              <div className="flex items-end justify-between gap-3 text-xs text-white/70">
                <span>{t('landing.place')}</span>
                <span>{t('landing.reserve.cardNumber')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <h2 className={h2}>{t('landing.faq.title')}</h2>
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {FAQ.map((key) => (
              <div key={key} className="rounded-2xl border bg-surface p-5">
                <dt className="font-bold">{t(`landing.faq.items.${key}.q`)}</dt>
                <dd className="mt-1.5 text-muted-foreground">{t(`landing.faq.items.${key}.a`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <footer className="hero-gradient relative overflow-hidden text-white">
        <div className="brand-pattern absolute inset-0 opacity-70" aria-hidden />
        <div className={cn(wrap, 'relative py-16 text-center')}>
          <h2 className="text-3xl font-bold sm:text-5xl">{t('landing.closing.title')}</h2>
          <p className="mt-4 text-lg text-white/85">{t('landing.closing.body')}</p>
          <button type="button" onClick={() => onStart()} className={cn(yellow, 'mt-8')}>
            <MessageCircle className="size-5" aria-hidden /> {resume ? t('landing.resume') : t('landing.closing.cta')}
          </button>
          <p className="mt-4 text-sm text-white/70">{t('landing.footer')}</p>
          <div className="mt-12 flex items-center justify-center gap-3 border-t border-white/15 pt-6 text-sm text-white/70">
            <LogoMark className="size-8" />
            <span>{t('landing.place')}</span>
          </div>
        </div>
      </footer>

      {/* Phones keep the one action in reach while reading. */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 border-t bg-surface/95 px-4 pt-3 backdrop-blur sm:hidden"
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <button type="button" onClick={() => onStart()} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-deep text-base font-bold text-white">
          <MessageCircle className="size-5" aria-hidden /> {cta}
        </button>
      </div>
    </div>
  )
}

function WhyColumn({ title, className, children }: { title: string; className: string; children: ReactNode }) {
  return (
    <div className={cn('rounded-3xl p-6 sm:p-8', className)}>
      <h3 className="text-xl font-bold">{title}</h3>
      <ul className="mt-5 space-y-4 text-[1.05rem] leading-relaxed">{children}</ul>
    </div>
  )
}
