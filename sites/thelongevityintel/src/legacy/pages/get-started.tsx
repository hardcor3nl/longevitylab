'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen, Dumbbell, HeartPulse, Moon, Pill, Target, Thermometer, Watch } from 'lucide-react'

type Answer = 'beginner' | 'intermediate' | 'advanced' | null
type Goal = 'sleep' | 'cardio' | 'recovery' | 'supplements' | 'overall' | null

export default function GetStarted() {
  const [step, setStep] = useState<'welcome' | 'goal' | 'level' | 'budget' | 'results'>('welcome')
  const [goal, setGoal] = useState<Goal>(null)
  const [experienceLevel, setExperienceLevel] = useState<Answer>(null)
  const [budget, setBudget] = useState<'budget' | 'balanced' | 'unlimited' | null>(null)

  const handleStart = () => setStep('goal')
  const handleGoal = (g: Goal) => {
    setGoal(g)
    setStep('level')
  }
  const handleLevel = (level: Answer) => {
    setExperienceLevel(level)
    setStep('budget')
  }
  const handleBudget = (b: 'budget' | 'balanced' | 'unlimited') => {
    setBudget(b)
    setStep('results')
  }

  const reset = () => {
    setStep('welcome')
    setGoal(null)
    setExperienceLevel(null)
    setBudget(null)
  }

  // Generate recommendations
  const getRecommendations = () => {
    const recs: Array<{
      title: string
      description: string
      href: string
      icon: React.ElementType
    }> = []

    if (goal === 'sleep') {
      recs.push({
        title: 'What works for sleep',
        description: 'Six steps ranked by evidence, from a regular bedtime to caffeine and light.',
        href: '/protocols/sleep-hygiene-protocol',
        icon: Moon,
      })
      if (experienceLevel === 'advanced') {
        recs.push({
          title: 'Sleep trackers compared',
          description: 'How WHOOP, Oura and Garmin did against medical-grade tests.',
          href: '/best/best-wearables-longevity-2024',
          icon: Watch,
        })
      }
    }

    if (goal === 'cardio') {
      recs.push({
        title: 'Zone 2 heart rate calculator',
        description: 'Your easy-cardio range, and what research says about how much to do.',
        href: '/cardio',
        icon: HeartPulse,
      })
      if (budget !== 'budget') {
        recs.push({
          title: 'Fitness trackers compared',
          description: 'Accuracy, battery life and running costs side by side.',
          href: '/wearables/best-fitness-trackers-longevity',
          icon: Dumbbell,
        })
      }
    }

    if (goal === 'recovery') {
      recs.push({
        title: 'Recovery devices',
        description: 'Saunas, cold plunges, red light and massage guns: what trials found.',
        href: '/category/recovery',
        icon: Thermometer,
      })
    }

    if (goal === 'supplements') {
      recs.push({
        title: 'Supplements, graded',
        description: 'Which compounds have human trials behind them, and which do not.',
        href: '/best/best-longevity-supplements',
        icon: Pill,
      })
      if (experienceLevel === 'advanced') {
        recs.push({
          title: 'Expert Protocols',
          description: 'What Johnson, Huberman and Sinclair take, checked against trials.',
          href: '/protocols',
          icon: BookOpen,
        })
      }
    }

    if (goal === 'overall') {
      recs.push(
        {
          title: 'Sleep first',
          description: 'A regular bedtime first, then caffeine and light.',
          href: '/protocols/sleep-hygiene-protocol',
          icon: Moon,
        },
        {
          title: 'Zone 2 heart rate calculator',
          description: 'Your easy-cardio range in seconds.',
          href: '/cardio',
          icon: HeartPulse,
        },
        {
          title: 'Supplements, graded',
          description: 'See which few have good human evidence before you buy.',
          href: '/best/best-longevity-supplements',
          icon: Pill,
        },
        {
          title: 'Expert Protocols',
          description: 'What Johnson, Huberman and Sinclair take, checked against trials.',
          href: '/protocols',
          icon: BookOpen,
        }
      )
    }

    return recs
  }

  const GOALS = [
    { value: 'sleep' as const, label: 'Sleep better', description: 'A regular rhythm, light and caffeine', icon: Moon },
    { value: 'cardio' as const, label: 'Fitter heart and lungs', description: 'Easy cardio, intervals and VO₂ max', icon: HeartPulse },
    { value: 'recovery' as const, label: 'Recover faster', description: 'Sauna, cold water, red light, massage', icon: Thermometer },
    { value: 'supplements' as const, label: 'Pick supplements', description: 'What has human evidence, and what it costs', icon: Pill },
    { value: 'overall' as const, label: 'A bit of everything', description: 'The basics first, in a sensible order', icon: Target },
  ]
  const LEVELS = [
    { value: 'beginner' as const, label: 'Beginner', description: 'New to this and want the basics' },
    { value: 'intermediate' as const, label: 'Some experience', description: 'I train or take supplements already' },
    { value: 'advanced' as const, label: 'Advanced', description: 'I track my numbers and want detail' },
  ]
  const BUDGETS = [
    { value: 'budget' as const, label: 'Keep it cheap', description: 'Free and low-cost options first' },
    { value: 'balanced' as const, label: 'Some spending is fine', description: 'A tracker or a few supplements' },
    { value: 'unlimited' as const, label: 'Open to bigger buys', description: 'Devices and paid testing too' },
  ]
  // the first question shows straight away; there is no empty welcome screen to click through
  const current = step === 'welcome' ? 'goal' : step
  const index = ['goal', 'level', 'budget', 'results'].indexOf(current)
  const back = () => setStep(current === 'budget' ? 'level' : 'goal')
  const Choice = ({ icon: Icon, label, description, onClick }: { icon?: React.ElementType; label: string; description: string; onClick: () => void }) => (
    <button type="button" onClick={onClick} className="card card-link plan-choice group">
      {Icon && <span className="icon-tile"><Icon className="w-5 h-5" aria-hidden /></span>}
      <span className="flex-1 min-w-0"><span className="block font-display text-lg text-ink">{label}</span><span className="block text-[.95rem] text-muted leading-snug mt-0.5">{description}</span></span>
      <ArrowRight className="w-5 h-5 text-green shrink-0" aria-hidden />
    </button>
  )

  return (
    <div className="mast-body pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ol className="plan-steps" aria-label="Progress">
          {['Goal', 'Experience', 'Budget', 'Your list'].map((t, i) => <li key={t} data-on={i <= index} aria-current={i === index ? 'step' : undefined}>{t}</li>)}
        </ol>
        {current === 'goal' && (<section><h2 className="plan-q">What do you want to work on first?</h2><div className="grid gap-3">{GOALS.map(o => <Choice key={o.value} {...o} onClick={() => handleGoal(o.value)} />)}</div></section>)}
        {current === 'level' && (<section><h2 className="plan-q">How much do you know already?</h2><div className="grid gap-3">{LEVELS.map(o => <Choice key={o.value} {...o} onClick={() => handleLevel(o.value)} />)}</div></section>)}
        {current === 'budget' && (<section><h2 className="plan-q">What would you like to spend?</h2><div className="grid gap-3">{BUDGETS.map(o => <Choice key={o.value} {...o} onClick={() => handleBudget(o.value)} />)}</div></section>)}
        {current === 'results' && (
          <section aria-live="polite">
            <h2 className="plan-q">Start with these</h2>
            <div className="grid gap-3 mb-8">
              {getRecommendations().map((rec, i) => (
                <Link key={rec.title} href={rec.href} className="card card-link plan-choice group">
                  <span className="icon-tile"><rec.icon className="w-5 h-5" aria-hidden /></span>
                  <span className="flex-1 min-w-0"><span className="tag">Step {i + 1}</span><span className="block font-display text-lg text-ink">{rec.title}</span><span className="block text-[.95rem] text-muted leading-snug mt-0.5">{rec.description}</span></span>
                  <ArrowRight className="w-5 h-5 text-green shrink-0" aria-hidden />
                </Link>
              ))}
            </div>
            <p className="text-sm text-muted mb-6">This is a reading list, not medical advice. Talk to your doctor before you change anything.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/database" className="px-5 py-3 bg-green text-white rounded-xl font-semibold text-sm hover:bg-green-bright transition-colors">Browse all products</Link>
              <button type="button" onClick={reset} className="px-5 py-3 border border-border bg-surface rounded-xl font-semibold text-sm text-ink cursor-pointer">Start over</button>
            </div>
          </section>
        )}
        {(current === 'level' || current === 'budget') && <button type="button" onClick={back} className="inline-flex items-center gap-1.5 mt-6 text-sm text-muted hover:text-ink cursor-pointer"><ArrowLeft className="w-4 h-4" aria-hidden /> Back</button>}
      </div>
    </div>
  )
}
