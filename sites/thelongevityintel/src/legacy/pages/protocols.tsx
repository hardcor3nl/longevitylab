import { protocols, creditLine } from '@/lib/protocols'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatedSection } from '@/components/AnimatedSection'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Expert Longevity Protocols',
  description: "The complete supplement stacks and lifestyle protocols from the world's leading longevity experts. Andrew Huberman, Bryan Johnson, and David Sinclair.",
  alternates: { canonical: absoluteUrl('/protocols') },
}

export default function ProtocolsPage() {
  return (
    <div className="mast-body pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {protocols.map((protocol, i) => (
            <AnimatedSection key={protocol.id} delay={i * 0.1}>
              <Link href={`/protocols/${protocol.id}`}
                className="group block bg-surface border border-border rounded-3xl overflow-hidden hover:border-green/30 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/20 transition-all duration-300 cursor-pointer h-full">
                {/* Hero image */}
                <div className="relative h-80 overflow-hidden">
                  <Image src={protocol.expertImage} alt={`Portrait of ${protocol.expert}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051928] via-[#051928]/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end gap-3.5">
                    <div className="min-w-0 pb-0.5">
                      <h2 className="font-display text-2xl text-white leading-tight mb-0.5">{protocol.expert}</h2>
                      <p className="text-white/85 text-xs line-clamp-1">{protocol.role}</p>
                      <p className="text-white/70 text-[11px] line-clamp-1">{creditLine(protocol.expertImageCredit)}</p>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-muted text-[.97rem] mb-5 leading-relaxed">{protocol.description}</p>

                  <dl className="grid grid-cols-3 gap-3 text-sm mb-5">
                    {[['Supplements', protocol.totalSupplements], ['Monthly cost', protocol.estimatedCost], ['Complexity', protocol.difficulty]].map(([k, v]) => <div key={k}><dt className="text-xs text-muted">{k}</dt><dd className="text-ink font-semibold leading-snug">{v}</dd></div>)}
                  </dl>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs text-muted">Updated {protocol.lastUpdated}</span>
                    <span className="flex items-center gap-1 text-sm font-semibold text-green-bright group-hover:gap-2 transition-all">
                      View protocol <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  )
}
