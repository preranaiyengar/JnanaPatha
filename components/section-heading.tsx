import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  intro?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary',
            align === 'center' && 'justify-center',
            tone === 'dark' && 'text-accent',
          )}
        >
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'mt-4 text-balance font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]',
          tone === 'dark' ? 'text-primary-foreground' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            'mt-5 text-pretty text-base leading-relaxed sm:text-lg',
            tone === 'dark' ? 'text-primary-foreground/80' : 'text-muted-foreground',
          )}
        >
          {intro}
        </p>
      )}
    </div>
  )
}
