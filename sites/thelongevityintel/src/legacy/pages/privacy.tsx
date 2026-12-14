import { AnimatedSection } from '@/components/AnimatedSection'
import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Longevity Intel collects, uses, and protects your personal data.',
  alternates: { canonical: absoluteUrl('/privacy') },
}

export default function PrivacyPage() {
  const sections = [
    {
      title: 'Information We Collect',
      content: `We collect information you provide directly to us, such as when you contact us or interact with our content.

**Information you provide:**
- Email address and name (only if you email us)
- Any information you include in messages sent to us

**Information collected automatically:**
- Usage data (pages visited, time spent, referring URLs)
- Device information (browser type, operating system, screen resolution)
- IP address (anonymised)
- Cookie data (see Cookie Policy below)`
    },
    {
      title: 'How We Use Your Information',
      content: `We use the information we collect to:
- Respond to your questions and comments
- Improve our content and user experience
- Analyse traffic patterns to understand what content is most useful
- Comply with legal obligations

We do not sell your personal information to third parties.`
    },
    {
      title: 'Affiliate Links & Tracking',
      content: `Longevity Intel participates in affiliate programmes including Amazon Associates and direct brand partnerships. When you click an affiliate link, the merchant may set a cookie to track the referral.

**What this means for you:**
- Clicking our affiliate links may result in a tracking cookie being set by the merchant
- We earn a commission if you make a purchase, at no extra cost to you
- This commission funding enables us to continue independent research and testing
- Our editorial recommendations are never influenced by commission rates

We disclose all affiliate relationships clearly on every page that contains them.`
    },
    {
      title: 'Cookies',
      content: `We use cookies to improve your experience on Longevity Intel.

**Types of cookies we use:**
- **Essential cookies:** Required for the site to function (e.g., theme preference)
- **Analytics cookies:** If you opt in using the footer, Google Analytics uses cookies to count visits and affiliate interactions. Google receives browser and network information. We send a generic page label and no product name in the click event. Change your choice in Analytics preferences at any time. Declining does not disable the separate Cloudflare service.
- **Affiliate cookies:** Set by third-party merchants when you click affiliate links

**Your choices:**
You can control cookies through your browser settings. Disabling cookies may affect some site functionality (e.g., dark/light mode preference will not persist).`
    },
    {
      title: 'Third-Party Services',
      content: `We use the following third-party services:
- **Cloudflare Pages:** Website hosting
- **Cloudflare Web Analytics:** Website performance and traffic measurement
- **Google Analytics:** Optional audience measurement after opt-in
- **Google Fonts:** Typography (Instrument Serif, DM Sans, DM Mono)
- **Unsplash:** Stock photography
- **Amazon Associates:** Affiliate programme

Each service has its own privacy policy governing their data use.`
    },
    {
      title: 'Data Retention',
      content: `We keep emails you send us only as long as needed to respond to you.

We keep your analytics preference in your browser for up to 180 days. With permission, Google Analytics cookies are set for up to 90 days. Withdrawing permission stops future measurement and does not delete historical reports.`
    },
    {
      title: 'Your Rights',
      content: `Depending on your location, you may have the right to:
- Access the personal data we hold about you
- Request correction of inaccurate data
- Request deletion of your data
- Object to processing of your data
- Data portability

To exercise any of these rights, contact us at privacy@thelongevityintel.com`
    },
    {
      title: 'Medical Disclaimer',
      content: `The content on Longevity Intel is for informational and educational purposes only. It does not constitute medical advice and should not be used as a substitute for professional medical consultation, diagnosis, or treatment.

Always seek the advice of your physician or qualified healthcare provider with any questions you may have regarding a medical condition or health supplements.`
    },
    {
      title: 'Changes to This Policy',
      content: `We may update this privacy policy from time to time. The date of the most recent revision appears at the bottom of this page. We encourage you to review this policy periodically.`
    },
  ]

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-green-bright mb-3">Legal</p>
          <h1 className="font-display text-5xl text-ink mb-4">Privacy Policy</h1>
          <p className="text-muted leading-relaxed">Last updated: January 2025</p>
          <p className="text-muted leading-relaxed mt-3">
            Longevity Intel (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting your privacy.
            This policy explains how we collect, use, and safeguard your information when you visit thelongevityintel.com.
          </p>
        </AnimatedSection>

        <div className="space-y-10">
          {sections.map((section, i) => (
            <AnimatedSection key={section.title} delay={i * 0.04}>
              <div className="bg-surface border border-border rounded-2xl p-6">
                <h2 className="font-display text-2xl text-ink mb-4">{section.title}</h2>
                <div className="text-muted text-sm leading-relaxed space-y-3">
                  {section.content.split('\n\n').map((para, j) => (
                    <p key={j} className={para.startsWith('**') ? 'font-medium text-ink' : ''}>
                      {para.replace(/\*\*(.*?)\*\*/g, '$1')}
                    </p>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="mt-10 bg-amber/5 border border-amber/20 rounded-2xl p-5">
          <p className="text-sm text-muted">
            <strong className="text-ink">Questions?</strong> Contact us at{' '}
            <a href="mailto:privacy@thelongevityintel.com" className="text-green-bright hover:text-green transition-colors">
              privacy@thelongevityintel.com
            </a>
          </p>
        </AnimatedSection>
      </div>
    </div>
  )
}
