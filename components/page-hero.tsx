import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs'

type PageHeroProps = {
  eyebrow: string
  title: string
  intro?: string
  crumbs: Crumb[]
  image?: { src: string; alt: string }
  imagePosition?: string
  tone?: 'ivory' | 'beige'
  children?: React.ReactNode
}

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  image,
  imagePosition = 'object-center',
  tone = 'ivory',
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-border',
        tone === 'beige' ? 'bg-secondary/45' : 'bg-background',
      )}
    >
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10">
        <Breadcrumbs items={crumbs} />
        <div
          className={cn(
            'mt-9 grid gap-10',
            image && 'lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14',
          )}
        >
          <div className="max-w-3xl">
            <p className="rise flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="rise mt-5 text-balance font-serif text-4xl font-normal leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
            {intro && (
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {intro}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>

          {image && (
            <div className="rise-slow relative">
              <div
                className="absolute -bottom-4 -left-4 hidden h-full w-full border border-accent/50 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className={cn('object-cover', imagePosition)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
