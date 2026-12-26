import { getArticlesByCategory } from '@/lib/content'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Clock, ArrowUpRight, ArrowRight, FlaskConical, Watch, TestTube2, BookOpen, Star, Zap } from 'lucide-react'
import { AnimatedSection } from '@/components/AnimatedSection'
import type { Metadata } from 'next'
import { SITE, absoluteUrl } from '@/lib/site'
import { categoryHubLinks } from '@/lib/categoryHubLinks'

export const categoryMeta: Record<string, { title: string; description: string; icon: React.ElementType; color: string }> = {
  supplements: { title: 'Supplement Reviews', description: 'What human trials found for each compound, what a study dose costs and who should avoid it.', icon: FlaskConical, color: 'text-green-bright' },
  wearables: { title: 'Wearable Tech Reviews', description: 'Rings, bands, watches and glucose sensors: how accurate they are, what they cost and what they cannot tell you.', icon: Watch, color: 'text-blue-400' },
  diagnostics: { title: 'Diagnostic Tests', description: 'Blood tests, body scans and fitness tests: what each one measures, what it costs and when it is worth doing.', icon: TestTube2, color: 'text-purple-400' },
  protocols: { title: 'Longevity Protocols', description: 'Sleep, exercise, food and stress routines, with the trials behind each step.', icon: BookOpen, color: 'text-amber' },
  recovery: { title: 'Recovery Devices', description: 'Red light panels, saunas, cold plunges and massage tools: measured output, real prices and what trials found.', icon: Zap, color: 'text-orange-400' },
  best: { title: 'Best Picks', description: 'Our top recommendations, curated for maximum impact on health and longevity.', icon: Star, color: 'text-amber' },
}

export async function generateStaticParams() {
  return Object.keys(categoryMeta).map(slug => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const meta = categoryMeta[params.slug]
  if (!meta) return {}
  const url = absoluteUrl(`/category/${params.slug}`)
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      type: 'website',
      siteName: SITE.name,
    },
  }
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const articles = getArticlesByCategory(params.slug)
  const meta = categoryMeta[params.slug]
  if (!meta) notFound()

  const Icon = meta.icon
  const featured = articles.find(a => a.frontmatter.featured) ?? articles[0]
  const rest = articles.filter(a => a.slug !== featured?.slug)

  return (
    <div className="mast-body pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {articles.length === 0 ? (
          <AnimatedSection className="text-center py-24">
            <Icon className="w-12 h-12 mx-auto mb-4 text-muted opacity-30" />
            <p className="font-display text-2xl text-muted">Coming soon</p>
            <p className="text-muted text-sm mt-2">We&apos;re working on articles for this category.</p>
          </AnimatedSection>
        ) : (
          <div className="space-y-5">
            {/* Featured article: wide card */}
            {featured && (
              <AnimatedSection>
                <Link href={`/${featured.category}/${featured.slug}`}
                  className="group block bg-surface border border-border rounded-2xl overflow-hidden card-link cursor-pointer">
                  <div className="grid md:grid-cols-2">
                    <div className="relative h-56 md:h-72 overflow-hidden bg-surface-2">
                      <Image src={featured.frontmatter.image} alt={featured.frontmatter.title} fill className="object-cover group-hover:scale-[1.03] transition-transform duration-500" sizes="50vw" />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest bg-green/90 text-white px-2.5 py-1 rounded-full">Featured</span>
                      </div>
                    </div>
                    <div className="p-7 flex flex-col justify-center">
                      <h2 className="font-display text-3xl text-ink group-hover:text-green transition-colors leading-tight mb-3">{featured.frontmatter.title}</h2>
                      <p className="text-muted leading-relaxed mb-5 line-clamp-3">{featured.frontmatter.description}</p>
                      <div className="flex items-center justify-between text-xs text-muted">
                        <div className="flex items-center gap-3">
                          <span className="font-mono">{featured.frontmatter.author}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featured.frontmatter.readTime}</span>
                        </div>
                        <span className="flex items-center gap-1.5 text-green-bright font-semibold">Read article <ArrowUpRight className="w-3.5 h-3.5" /></span>
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            )}

            {/* Rest of articles */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {rest.map((article, i) => (
                  <AnimatedSection key={article.slug} delay={i * 0.07}>
                    <article className="group bg-surface border border-border rounded-2xl overflow-hidden card-link cursor-pointer h-full flex flex-col">
                      <Link href={`/${article.category}/${article.slug}`} className="flex flex-col flex-1">
                        <div className="relative h-48 overflow-hidden bg-surface-2">
                          <Image src={article.frontmatter.image} alt={article.frontmatter.title} fill className="object-cover group-hover:scale-[1.03] transition-transform duration-500" sizes="(max-width: 640px) 100vw, 33vw" />
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <h2 className="font-display text-xl text-ink group-hover:text-green transition-colors leading-tight mb-2 flex-1">{article.frontmatter.title}</h2>
                          <p className="text-muted text-sm line-clamp-2 mb-4">{article.frontmatter.description}</p>
                          <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted">
                            <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" />{article.frontmatter.readTime}</span>
                            <span className="flex items-center gap-1.5 text-green-bright font-semibold">Read article <ArrowUpRight className="w-3.5 h-3.5" /></span>
                          </div>
                        </div>
                      </Link>
                    </article>
                  </AnimatedSection>
                ))}
              </div>
            )}

            {/* Hub-style related tools: keeps readers inside the decision graph */}
            {categoryHubLinks[params.slug] && (
              <AnimatedSection className="mt-14 pt-10 border-t border-border">
                <p className="font-mono text-xs uppercase tracking-widest text-green-bright mb-2">
                  {categoryHubLinks[params.slug].title}
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
                  {categoryHubLinks[params.slug].links.map(l => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="group flex flex-col gap-1 p-4 rounded-2xl border border-border bg-surface hover:border-green/30 transition-all"
                    >
                      <span className="font-display text-base text-ink group-hover:text-green transition-colors flex items-center gap-1.5">
                        {l.label}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                      <span className="text-xs text-muted">{l.desc}</span>
                    </Link>
                  ))}
                </div>
              </AnimatedSection>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
