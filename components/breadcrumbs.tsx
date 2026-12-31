import Link from 'next/link'
import { cn } from '@/lib/utils'

export type Crumb = {
  label: string
  href?: string
}

type BreadcrumbsProps = {
  items: Crumb[]
  tone?: 'light' | 'dark'
}

export function Breadcrumbs({ items, tone = 'light' }: BreadcrumbsProps) {
  const muted = tone === 'dark' ? 'text-primary-foreground/70' : 'text-muted-foreground'
  const current = tone === 'dark' ? 'text-primary-foreground' : 'text-foreground'
  const hover = tone === 'dark' ? 'hover:text-accent' : 'hover:text-primary'

  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn('flex flex-wrap items-center gap-x-2 gap-y-1 text-xs tracking-wide', muted)}>
        <li>
          <Link href="/" className={cn('transition-colors', hover)}>
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-accent">
              /
            </span>
            {item.href ? (
              <Link href={item.href} className={cn('transition-colors', hover)}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={current}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
