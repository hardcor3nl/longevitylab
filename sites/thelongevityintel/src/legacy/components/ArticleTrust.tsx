import Link from 'next/link'
import { Info, ArrowUpRight } from 'lucide-react'
import { getAuthorByName } from '@/lib/authors'


/* FTC-compliant disclosure shown above product recommendations. */
export function AffiliateDisclosure() {
  return (
    <div className="flex items-start gap-2.5 px-4 py-3 bg-surface-2/60 border border-border rounded-xl mb-6">
      <Info className="w-3.5 h-3.5 text-muted shrink-0 mt-0.5" />
      <p className="text-xs text-muted leading-relaxed">
        <strong className="text-ink">As an Amazon Associate, Longevity Intel earns from qualifying purchases.</strong>{' '}
        We may also earn a commission from other retailer links, at no extra cost to you. Commissions never influence
        rankings or scores.{' '}
        <Link href="/about#affiliate" className="underline underline-offset-2 hover:text-ink transition-colors">
          How we stay independent
        </Link>
      </p>
    </div>
  )
}

/* Author bio card at the end of every article. E-E-A-T anchor. */
export function AuthorCard({ authorName }: { authorName: string }) {
  const author = getAuthorByName(authorName)
  const profileHref = `/authors/${author.slug}`
  return (
    <div className="mt-14 bg-surface border border-border rounded-2xl p-6" style={{ boxShadow: 'var(--shadow-sm)' }}>
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-4">About the Author</p>
      <div className="flex items-start gap-4">
        <Link href={profileHref} className="w-14 h-14 rounded-2xl bg-green/10 border border-green/20 flex items-center justify-center shrink-0 hover:border-green/40 transition-colors">
          <span className="font-mono text-base font-medium text-green-bright">{author.initials}</span>
        </Link>
        <div className="flex-1 min-w-0">
          <Link href={profileHref} className="font-display text-xl text-ink leading-tight hover:text-green transition-colors">
            {author.name}
          </Link>
          <p className="font-mono text-[11px] uppercase tracking-widest text-green-bright mt-0.5 mb-2.5">{author.role}</p>
          <p className="text-sm text-muted leading-relaxed mb-3">{author.bio}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-xs text-muted font-mono">{author.credentials}</span>
            <Link href={profileHref}
              className="flex items-center gap-1 text-xs font-semibold text-green-bright hover:text-green transition-colors cursor-pointer">
              Full profile <ArrowUpRight className="w-3 h-3" />
            </Link>
            <Link href="/authors"
              className="flex items-center gap-1 text-xs font-semibold text-muted hover:text-ink transition-colors cursor-pointer">
              Meet the team
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
