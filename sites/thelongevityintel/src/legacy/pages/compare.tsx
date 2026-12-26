import Link from 'next/link'
import { AnimatedSection } from '@/components/AnimatedSection'
import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import { comparisons } from '@/lib/comparisons'
import { SITE, absoluteUrl } from '@/lib/site'

const url = absoluteUrl('/compare')

export const metadata: Metadata = {
  title: 'Longevity Comparisons: NMN vs NR & More',
  description:
    'Sourced head-to-heads: NMN vs NR, WHOOP vs Oura, Stelo vs Lingo, Garmin vs WHOOP, red light panels, blood-test memberships and fasting vs calorie cutting.',
  alternates: { canonical: url },
  openGraph: {
    title: `Comparisons | ${SITE.name}`,
    description: 'Evidence-based head-to-head longevity comparisons with clear verdicts.',
    url,
    type: 'website',
    siteName: SITE.name,
  },
}


/** Two options side by side: the shared unit of this page. */
function Versus({ a, b, big = false }: { a: string; b: string; big?: boolean }) {
  return (
    <div className={`versus ${big ? 'versus-big' : ''}`} aria-hidden>
      <span>{a}</span><i>vs</i><span>{b}</span>
    </div>
  )
}

export default function ComparePage() {
  const featured = comparisons.filter(c => c.featured)
  const rest = comparisons.filter(c => !c.featured)

  return (
    <div className="mast-body pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sec-head"><div><h2>Start here</h2><p>The three choices readers weigh most often.</p></div></div>
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {featured.map(c => (
            <Link key={c.slug} href={c.href} className="card group overflow-hidden flex flex-col h-full">
              <Versus a={c.a} b={c.b} big />
              <div className="p-6 flex flex-col flex-1">
                <span className="tag">{c.category}</span>
                <h3 className="font-display text-2xl text-ink group-hover:text-green transition-colors mt-2 mb-2">{c.title}</h3>
                <p className="text-[.95rem] text-muted leading-relaxed mb-5">{c.description}</p>
                <p className="mt-auto pt-4 border-t border-border text-[.95rem] text-ink leading-snug"><strong className="font-semibold text-green">Verdict:</strong> {c.verdict}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="sec-head"><div><h2>More comparisons</h2></div></div>
        <div className="card overflow-hidden mb-16">
          {rest.map(c => (
            <Link key={c.slug} href={c.href} className="vs-row group">
              <Versus a={c.a} b={c.b} />
              <div className="min-w-0">
                <span className="tag">{c.category}</span>
                <h3 className="font-display text-xl text-ink group-hover:text-green transition-colors mt-1 mb-1">{c.title}</h3>
                <p className="text-[.95rem] text-muted leading-relaxed">{c.verdict}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-green" aria-hidden />
            </Link>
          ))}
        </div>

        <section className="grid md:grid-cols-[1fr_1.4fr] gap-x-12 gap-y-4 border-t border-border pt-10">
          <h2 className="font-display text-3xl text-ink">How we decide winners</h2>
          <div>
            <p className="text-muted leading-relaxed">Verdicts weigh human evidence, safety, practicality and cost, not sponsor preference. When the evidence is close, we say so and point you to the deeper guide.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 font-semibold text-green text-[.95rem]">
              <Link href="/best" className="hover:underline">Best lists →</Link>
              <Link href="/database" className="hover:underline">Evidence database →</Link>
              <Link href="/get-started" className="hover:underline">Beginner path →</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
