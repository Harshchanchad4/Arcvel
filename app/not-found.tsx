import Link from 'next/link'
import { SiteShell } from '@/components/site'

export const metadata = { title: { absolute: 'Page not found | arcvel' }, robots: { index: false } }

export default function NotFound() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero shell not-found">
          <h1>That page doesn&apos;t exist.</h1>
          <p className="page-lede">The link may be old, or the address may have a typo. These are the places most people are looking for.</p>
          <div className="svc-hero-cta">
            <Link href="/" className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Go to the homepage</Link>
            <Link href="/services" className="button-secondary inline-flex min-h-12 items-center rounded-sm px-5 py-3">See our services</Link>
            <Link href="/contact" className="button-secondary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Contact us</Link>
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
