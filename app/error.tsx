'use client'

import Link from 'next/link'

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main>
      <section className="page-hero shell not-found">
        <h1>Something went wrong.</h1>
        <p className="page-lede">The page failed to load. Try again, and if it keeps happening email business@arcvel.tech.</p>
        <div className="svc-hero-cta">
          <button type="button" onClick={reset} className="button-primary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Try again</button>
          <Link href="/" className="button-secondary inline-flex min-h-12 items-center rounded-sm px-5 py-3">Go to the homepage</Link>
        </div>
      </section>
    </main>
  )
}
