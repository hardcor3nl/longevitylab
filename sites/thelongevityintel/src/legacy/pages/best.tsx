import { getArticlesByCategory } from '@/lib/content'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Clock } from 'lucide-react'
import { AnimatedSection } from '@/components/AnimatedSection'
import type { Metadata } from 'next'
import { SITE, absoluteUrl } from '@/lib/site'

const url = absoluteUrl('/best')

export const metadata: Metadata = {
  title: 'Best Longevity Products by Evidence',
  description:
    'Longevity supplement, wearable, recovery-device, and protocol comparisons with sources, selection criteria, and limitations.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Best Longevity Products by Evidence',
    description: 'Longevity picks compiled from published studies and product specifications.',
    url,
    type: 'website',
    siteName: SITE.name,
  },
}

export default function BestPage() {
  const articles = getArticlesByCategory('best')
  const featured = articles.filter(a => a.frontmatter.featured)
  const rest = articles.filter(a => !a.frontmatter.featured)
  const ordered = [...featured, ...rest]

  return (
    <div className="mast-body pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ordered.map((article, i) => (
            <AnimatedSection key={article.slug} delay={Math.min(i, 6) * 0.06}>
              <Link href={`/best/${article.slug}`}
                className="group flex flex-col h-full bg-surface border border-border rounded-2xl overflow-hidden card-link cursor-pointer"
                style={{ boxShadow: 'var(--shadow-sm)' }}>
                <div className="relative h-48 overflow-hidden bg-surface-2 shrink-0">
                  <Image src={article.frontmatter.image} alt={article.frontmatter.title} fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h2 className="font-display text-xl text-ink group-hover:text-green transition-colors leading-tight mb-2">{article.frontmatter.title}</h2>
                  <p className="text-muted text-sm line-clamp-2 flex-1 mb-4">{article.frontmatter.description}</p>
                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted">
                    <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" />{article.frontmatter.readTime}</span>
                    <span className="flex items-center gap-1.5 text-green font-semibold">Read the list <ArrowUpRight className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
          {articles.length === 0 && <p className="text-muted col-span-3">Best picks coming soon.</p>}
        </div>
      </div>
    </div>
  )
}
