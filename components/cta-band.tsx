import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type CtaBandProps = {
  eyebrow?: string
  title: string
  text: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
}

export function CtaBand({ eyebrow, title, text, primary, secondary }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary-foreground/80">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h2 className="mt-4 text-balance font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-primary-foreground/80">
              {text}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={primary.href}
              className="inline-flex h-11 items-center gap-2 rounded-sm bg-background px-5 text-sm font-medium text-primary transition-colors hover:bg-background/90"
            >
              {primary.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className="inline-flex h-11 items-center rounded-sm border border-primary-foreground/35 px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
