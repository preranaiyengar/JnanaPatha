import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page Not Found',
}

export default function NotFound() {
  return (
    <section className="bg-background">
      <div className="mx-auto flex max-w-3xl flex-col items-start px-5 py-24 sm:px-8 sm:py-32">
        <p className="flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          Page not found
        </p>
        <h1 className="mt-5 text-balance font-serif text-4xl font-normal leading-tight tracking-tight text-foreground sm:text-5xl">
          This branch of the path hasn&apos;t been laid yet.
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          The page you were looking for does not exist or has moved. Continue from the homepage,
          or explore our programmes instead.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Back to Home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/programs"
            className="inline-flex h-11 items-center rounded-sm border border-foreground/20 px-5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Explore Programs
          </Link>
        </div>
      </div>
    </section>
  )
}
