import { BadgeCheck, CalendarClock, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import earnings from '../assets/tech-earnings.webp'
import job from '../assets/tech-job.webp'
import today from '../assets/tech-today.webp'
import { JoinHeader, JoinScreen } from './Kit'

const CARDS: Array<{ key: 'paid' | 'prices' | 'day' | 'ai'; icon: LucideIcon }> = [
  { key: 'paid', icon: ShieldCheck },
  { key: 'prices', icon: BadgeCheck },
  { key: 'day', icon: CalendarClock },
  { key: 'ai', icon: Sparkles },
]

/** Screenshots of the real technician app (siana_app, technician side, demo data on a local server). */
const SHOTS: Array<{ key: 'today' | 'job' | 'earnings'; src: string }> = [
  { key: 'today', src: today },
  { key: 'job', src: job },
  { key: 'earnings', src: earnings },
]

/** The page before the form (note 90): one headline, four short cards, the technician app, one button. */
export function Landing({ onStart, resume }: { onStart: () => void; resume: boolean }) {
  const { t } = useTranslation('join')
  return (
    <JoinScreen
      header={
        <JoinHeader>
          <div className="relative mx-auto max-w-xl px-4 pb-8 pt-4">
            <p className="text-sm font-medium text-brand-mint">{t('landing.eyebrow')}</p>
            <h1 className="mt-2 text-[1.85rem] font-bold leading-tight sm:text-4xl">{t('landing.headline')}</h1>
            <p className="mt-3 text-base text-white/85">{t('landing.sub')}</p>
            <Button
              onClick={onStart}
              className="mt-6 h-12 w-full bg-brand-yellow text-base font-semibold text-brand-deep hover:bg-brand-yellow/90 sm:w-auto sm:px-8"
            >
              {resume ? t('landing.resume') : t('landing.cta')}
            </Button>
          </div>
        </JoinHeader>
      }
    >
      <ul className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
        {CARDS.map(({ key, icon: Icon }) => (
          <li key={key} className="rounded-xl border bg-surface p-4 shadow-sm">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <Icon className="size-5" aria-hidden />
            </span>
            <h2 className="mt-3 font-semibold leading-snug">{t(`landing.cards.${key}.title`)}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t(`landing.cards.${key}.body`)}</p>
          </li>
        ))}
      </ul>

      <section className="mt-8" aria-labelledby="join-shots">
        <h2 id="join-shots" className="text-lg font-bold">
          {t('landing.shotsTitle')}
        </h2>
        {/* Scrolls sideways inside its own box only; the page itself never does. */}
        <div className="-mx-4 mt-3 overflow-x-auto overscroll-x-contain px-4 pb-2 [scrollbar-width:none]">
          <ul className="flex snap-x snap-mandatory gap-3">
            {SHOTS.map(({ key, src }) => (
              <li key={key} className="w-[62%] max-w-[15rem] shrink-0 snap-start">
                <figure>
                  <div className="overflow-hidden rounded-[1.4rem] border-4 border-brand-deep bg-brand-deep shadow-md">
                    <img src={src} alt={t(`landing.shots.${key}`)} loading="lazy" decoding="async" className="block h-auto w-full" />
                  </div>
                  <figcaption className="mt-2 text-sm text-muted-foreground">{t(`landing.shots.${key}`)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-8 space-y-2">
        <Button onClick={onStart} className="h-12 w-full text-base font-semibold">
          {resume ? t('landing.resume') : t('landing.cta')}
        </Button>
        <p className="text-center text-xs text-muted-foreground">{t('landing.footer')}</p>
      </div>
    </JoinScreen>
  )
}
