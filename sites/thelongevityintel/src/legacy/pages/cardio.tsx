import { useState } from 'react'
import { HubClusterStrip } from '@/components/ContentCluster'
import Link from 'next/link'

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

export default function CardioProtocol() {
  const [age, setAge] = useState(40)
  const [rest, setRest] = useState(60)
  const maxHR = 220 - age
  const at = (p: number) => Math.round(rest + (maxHR - rest) * p)
  const low = at(0.6), high = at(0.75)
  const zones = [
    { name: 'Very easy', from: 0.5, to: 0.6 }, { name: 'Zone 2', from: 0.6, to: 0.75 },
    { name: 'Moderate', from: 0.75, to: 0.85 }, { name: 'Hard', from: 0.85, to: 1 },
  ]

  return (
    <div className="mast-body pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="z2 mb-16" aria-labelledby="z2-h">
          <div className="z2-form">
            <h2 id="z2-h" className="font-display text-2xl text-ink mb-6">Your numbers</h2>
            <div className="z2-field">
              <label htmlFor="z2-age">Age <output>{age} years</output></label>
              <input id="z2-age" type="range" min="18" max="90" value={age} onChange={e => setAge(clamp(+e.target.value, 18, 90))} />
            </div>
            <div className="z2-field">
              <label htmlFor="z2-rhr">Resting heart rate <output>{rest} bpm</output></label>
              <input id="z2-rhr" type="range" min="35" max="100" value={rest} onChange={e => setRest(clamp(+e.target.value, 35, 100))} />
            </div>
            <p className="text-sm text-muted leading-relaxed">Measure your resting rate in bed, before you get up. Estimated maximum: {maxHR} bpm (220 minus age), which can be well off for one person.</p>
          </div>
          <div className="z2-out">
            <p className="z2-label">Your Zone 2 range</p>
            <p className="z2-num" aria-live="polite">{low}–{high}<span>bpm</span></p>
            <div className="z2-bar" aria-hidden>
              {zones.map(z => <div key={z.name} className={z.name === 'Zone 2' ? 'on' : ''} style={{ flexGrow: (z.to - z.from) * 100, flexBasis: 0 }}><b>{at(z.from)}</b><i /><span>{z.name}</span></div>)}
            </div>
            <p className="z2-tip">If you can talk in full sentences, you are about right. This is 60% to 75% of the gap between your resting and maximum rate: a starting range, not a lab result. Heart-rate medicines such as beta blockers make this formula wrong.</p>
          </div>
        </section>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-12">
          <div>
            <div>
              <div className="mb-12">
                <h2 className="font-display text-3xl text-ink mb-4">What the research says</h2>
                <ul className="space-y-3 text-muted">
                  <li><strong className="text-ink">Fitness tracks survival.</strong> In <a href="https://doi.org/10.1016/j.jacc.2022.05.031" className="text-green-bright underline underline-offset-2">750,302 US veterans</a>, the least fit had about four times the risk of death of the extremely fit. This is a link, not proof of cause.</li>
                  <li><strong className="text-ink">Easy and hard both raise fitness.</strong> Across <a href="https://doi.org/10.1007/s40279-015-0365-0" className="text-green-bright underline underline-offset-2">28 studies</a>, intervals came out slightly ahead of steady training for VO₂ max.</li>
                  <li><strong className="text-ink">Zone 2 is useful, not magic.</strong> A <a href="https://doi.org/10.1007/s40279-025-02261-y" className="text-green-bright underline underline-offset-2">2025 review</a> found the evidence does not support it as the best intensity for mitochondria in the general public.</li>
                  <li><strong className="text-ink">The usual target.</strong> The <a href="https://www.who.int/news-room/fact-sheets/detail/physical-activity" className="text-green-bright underline underline-offset-2">World Health Organization</a> advises 150 minutes of moderate or 75 minutes of vigorous activity a week, plus strength work on two days.</li>
                </ul>
                <p className="text-sm text-muted mt-4">Read from study abstracts, checked 26 December 2026. General information, not medical advice.</p>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-3xl text-ink mb-4">Pick a type you will repeat</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { activity: 'Brisk walking or incline treadmill', pros: 'Free or cheap, loads the bones, easy to start', cons: 'May be too easy once you are fit' },
                    { activity: 'Running', pros: 'Little time needed, loads the bones', cons: 'Hard on joints if you build up too fast' },
                    { activity: 'Cycling', pros: 'Low impact, simple to hold a steady effort', cons: 'Needs a bike; little bone loading' },
                    { activity: 'Rowing', pros: 'Uses legs, back and arms together', cons: 'Technique matters; can bother a sore back' },
                    { activity: 'Swimming', pros: 'Very low impact', cons: 'Needs a pool; heart rate is harder to track' },
                  ].map((item) => (
                    <div key={item.activity} className="card p-5">
                      <h3 className="font-display text-lg text-ink mb-2">{item.activity}</h3>
                      <p className="text-sm text-muted"><strong>Good:</strong> {item.pros}</p>
                      <p className="text-sm text-muted"><strong>Watch for:</strong> {item.cons}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-3xl text-ink mb-4">Next steps</h2>
                <p className="text-muted">See <Link href="/protocols/zone2-training-deep-dive" className="text-green-bright underline underline-offset-2">how to split easy and hard cardio</Link>, <Link href="/diagnostics/vo2-max-testing-guide" className="text-green-bright underline underline-offset-2">how to test your VO₂ max</Link> and the <Link href="/protocols/longevity-exercise-protocol" className="text-green-bright underline underline-offset-2">full weekly exercise plan</Link>. If you have heart disease, chest pain or have been inactive for years, talk to a doctor before hard sessions.</p>
              </div>
            </div>
            <HubClusterStrip clusterId="cardio" title="Priority cardio guides" />
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-28 space-y-5">
              <div>
                <div className="card p-5">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4">Quick Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-muted">Weekly target (WHO)</span>
                      <p className="text-ink font-semibold">150 min moderate or 75 min vigorous</p>
                    </div>
                    <div>
                      <span className="text-muted">Zone 2, by feel</span>
                      <p className="text-ink font-semibold">You can talk, but not sing</p>
                    </div>
                    <div>
                      <span className="text-muted">Best activity</span>
                      <p className="text-ink font-semibold">The one you will repeat</p>
                    </div>
                    <div>
                      <span className="text-muted">Add</span>
                      <p className="text-ink font-semibold">Strength work, two days a week</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Link href="/wearables/best-fitness-trackers-longevity"
                  className="block w-full text-center px-4 py-3 bg-green text-white rounded-xl font-semibold text-sm hover:bg-green-bright transition-colors cursor-pointer">
                  Compare fitness trackers
                </Link>
              </div>

              <div>
                <Link href="/get-started"
                  className="block w-full text-center px-4 py-3 border border-border text-ink rounded-xl font-semibold text-sm hover:border-green/40 hover:bg-surface transition-colors cursor-pointer">
                  Beginner path
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
