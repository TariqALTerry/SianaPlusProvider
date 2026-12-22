import { Check, Clock3, MapPin, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'

/**
 * Three screens of the technician app, redrawn short for the introduction: the next job, a job's steps, the earnings.
 * They follow the real screens (siana_app, technician side: «المهمة التالية», the four steps of a job, «هذا الشهر») with
 * most of the detail left out, and demo figures. They are pictures: fixed light colours whatever the page's theme.
 */

function Phone({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  const { t } = useTranslation('join')
  return (
    <div role="img" aria-label={label} className={cn('flex flex-col overflow-hidden rounded-[1.9rem] border-[5px] border-brand-ink bg-brand-ink shadow-xl', className)}>
      <div className="flex flex-1 flex-col bg-[#F5F9F7] text-brand-ink" aria-hidden>
        <div className="hero-gradient flex items-center justify-between px-3.5 py-2.5 text-white">
          <span className="flex size-7 items-center justify-center rounded-full bg-brand-cream">
            <img src="/logo-mark.png" alt="" className="size-4 object-contain" />
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[0.7rem] font-medium">
            <span className="size-1.5 rounded-full bg-brand-mint" /> {t('landing.mock.available')}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-2.5 p-3 sm:p-3.5">{children}</div>
      </div>
    </div>
  )
}

function Line({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 text-[0.78rem] text-white/90">
      <Icon className="size-3.5 shrink-0" /> {children}
    </p>
  )
}

/** «مهمتك التالية»: the greeting and the one job that comes next. */
export function NextJobScreen({ className }: { className?: string }) {
  const { t } = useTranslation('join')
  return (
    <Phone label={t('landing.mock.alt.today')} className={className}>
      <p className="text-base font-bold">{t('landing.mock.greeting')}</p>
      <div className="grid grid-cols-2 gap-2">
        {(['doneToday', 'current'] as const).map((key) => (
          <div key={key} className="rounded-xl bg-white px-3 py-2 shadow-sm">
            <p className="font-latin text-lg font-bold leading-none tabular">1</p>
            <p className="mt-1 text-[0.68rem] text-brand-muted">{t(`landing.mock.${key}`)}</p>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[0.8rem] font-bold">{t('landing.mock.nextJob')}</p>
      <div className="hero-gradient space-y-1.5 rounded-2xl p-3.5 text-white">
        <p className="text-[1.05rem] font-bold">{t('landing.mock.service')}</p>
        <Line icon={MapPin}>{t('landing.mock.place')}</Line>
        <Line icon={Clock3}>{t('landing.mock.time')}</Line>
      </div>
    </Phone>
  )
}

const STEPS = ['inspect', 'diagnose', 'quote', 'work'] as const

/** One job: the four steps, the last one in hand, and the button that ends it. */
export function JobStepsScreen({ className }: { className?: string }) {
  const { t } = useTranslation('join')
  return (
    <Phone label={t('landing.mock.alt.job')} className={className}>
      <div className="hero-gradient rounded-2xl p-3 text-white">
        <p className="text-[0.95rem] font-bold">{t('landing.mock.service')}</p>
        <p className="mt-0.5 text-[0.7rem] text-brand-mint">{t('landing.mock.inProgress')}</p>
      </div>
      <ol className="space-y-2 py-1">
        {STEPS.map((key, i) => {
          const current = i === STEPS.length - 1
          return (
            <li key={key} className="flex items-center gap-2.5">
              <span
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center rounded-full',
                  current ? 'border-2 border-brand-primary bg-white' : 'bg-brand-primary text-white',
                )}
              >
                {current ? <span className="size-2 rounded-full bg-brand-primary" /> : <Check className="size-3.5" strokeWidth={3} />}
              </span>
              <span className={cn('text-[0.8rem]', current ? 'font-bold' : 'text-brand-muted')}>{t(`landing.mock.steps.${key}`)}</span>
            </li>
          )
        })}
      </ol>
      <p className="mt-auto rounded-full bg-brand-primary py-2.5 text-center text-[0.8rem] font-bold text-white">{t('landing.mock.finish')}</p>
    </Phone>
  )
}

/** «هذا الشهر»: what the work was worth, what is still to settle, what was paid. */
export function EarningsScreen({ className }: { className?: string }) {
  const { t } = useTranslation('join')
  return (
    <Phone label={t('landing.mock.alt.earnings')} className={className}>
      <div className="hero-gradient rounded-2xl p-3 text-white sm:p-3.5">
        <p className="text-[0.7rem] text-brand-mint">{t('landing.mock.month')}</p>
        <p className="mt-1 whitespace-nowrap text-lg font-bold leading-none tabular sm:text-2xl">{t('landing.mock.amount')}</p>
        <p className="mt-1.5 text-[0.72rem] text-white/85">{t('landing.mock.worth')}</p>
      </div>
      {(['unsettled', 'paid'] as const).map((key) => (
        <div key={key} className="rounded-xl bg-white px-3 py-2 shadow-sm">
          <p className="text-[0.68rem] text-brand-muted">{t(`landing.mock.${key}`)}</p>
          <p className="mt-0.5 whitespace-nowrap text-[0.85rem] font-bold tabular">{t(`landing.mock.${key}Amount`)}</p>
        </div>
      ))}
    </Phone>
  )
}
