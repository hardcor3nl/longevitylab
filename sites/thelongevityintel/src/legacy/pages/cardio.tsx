'use client'

import { useState } from 'react'
import { AnimatedSection } from '@/components/AnimatedSection'
import { HubClusterStrip } from '@/components/ContentCluster'
import { ArrowLeft, Heart } from 'lucide-react'
import Link from 'next/link'

export default function CardioProtocol() {
  const [age, setAge] = useState(40)
  const [restingHR, setRestingHR] = useState(60)
  const [maxHR, setMaxHR] = useState(220 - age)

  const zone2_lower = Math.round(restingHR + (maxHR - restingHR) * 0.6)
  const zone2_upper = Math.round(restingHR + (maxHR - restingHR) * 0.75)

  return (
    <div className="pt-24 pb-24">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-red-900/20 via-orange-800/10 to-transparent border-b border-border mb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Link href="/protocols" className="inline-flex items-center gap-1.5 text-muted hover:text-ink text-sm mb-6 transition-colors cursor-pointer">
            <ArrowLeft className="w-3.5 h-3.5" /> All Protocols
          </Link>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <span className="inline-block font-mono text-[10px] uppercase tracking-wider border border-red-500/30 px-2.5 py-1 rounded-full bg-red-500/5 text-red-400 mb-3">Calculator</span>
              <h1 className="font-display text-5xl text-ink mb-2">Zone 2 Heart Rate Calculator</h1>
              <p className="text-muted max-w-2xl text-lg">Find your easy-cardio heart rate in seconds, then see what research says about how much to do.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <HubClusterStrip clusterId="cardio" title="Priority cardio guides" />
        <div className="grid lg:grid-cols-[1fr_340px] gap-12">
          {/* Main Content */}
          <div>
            <AnimatedSection>
              {/* Zone 2 Calculator */}
              <div className="mb-12">
                <h2 className="font-display text-3xl text-ink mb-4">Your Zone 2 Heart Rate Range</h2>

                <div className="bg-surface border border-border rounded-xl p-6 mb-6">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="z2-age" className="block text-sm font-semibold text-ink mb-2">Age (years)</label>
                      <input id="z2-age"
                        type="number"
                        min="18"
                        max="100"
                        value={age}
                        onChange={(e) => {
                          const newAge = parseInt(e.target.value)
                          setAge(newAge)
                          setMaxHR(220 - newAge)
                        }}
                        className="w-full px-4 py-2 bg-ink/5 border border-border rounded-lg text-ink font-mono"
                      />
                    </div>
                    <div>
                      <label htmlFor="z2-rhr" className="block text-sm font-semibold text-ink mb-2">Resting Heart Rate (bpm)</label>
                      <input id="z2-rhr"
                        type="number"
                        min="30"
                        max="120"
                        value={restingHR}
                        onChange={(e) => setRestingHR(parseInt(e.target.value))}
                        className="w-full px-4 py-2 bg-ink/5 border border-border rounded-lg text-ink font-mono"
                      />
                    </div>
                  </div>

                  <div className="bg-green/5 border border-green/25 rounded-lg p-6 text-center">
                    <p className="text-muted text-sm mb-2">Your Zone 2 Range</p>
                    <div className="font-display text-4xl text-green-bright mb-2">{zone2_lower}–{zone2_upper} bpm</div>
                    <p className="text-muted text-sm">60% to 75% of the gap between your resting and maximum heart rate. A starting range, not a lab result.</p>
                  </div>

                  <p className="text-xs text-muted mt-4">
                    <strong>How it works:</strong> resting rate + (220 minus age, minus resting rate) x 60% to 75%. The 220-minus-age estimate can be well off for one person. If you can talk in full sentences, you are about right. Heart-rate medicines such as beta blockers make this formula wrong.
                  </p>
                </div>
              </div>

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
                    <div key={item.activity} className="bg-surface border border-border rounded-lg p-5">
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
            </AnimatedSection>
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-28 space-y-5">
              <AnimatedSection delay={0.1}>
                <div className="bg-surface border border-border rounded-lg p-5">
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
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <Link href="/wearables/best-fitness-trackers-longevity"
                  className="block w-full text-center px-4 py-3 bg-red-500 text-white rounded-lg font-semibold text-sm hover:bg-red-600 transition-colors cursor-pointer">
                  Compare fitness trackers
                </Link>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <Link href="/get-started"
                  className="block w-full text-center px-4 py-3 border border-border text-ink rounded-lg font-semibold text-sm hover:border-red-500/30 hover:bg-surface transition-colors cursor-pointer">
                  Beginner path
                </Link>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
