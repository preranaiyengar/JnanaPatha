'use client'

import { type MouseEvent, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navItems, skyWatchEvent } from '@/lib/site'

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

function scrollHomeToTop(event: MouseEvent<HTMLAnchorElement>, pathname: string) {
  if (pathname !== '/') return
  event.preventDefault()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const desktopLink =
  'inline-flex items-center gap-1 border-b-2 border-transparent px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary'

export function SiteHeader() {
  const pathname = usePathname()
  const [programsOpen, setProgramsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
    setProgramsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <p className="flex min-w-0 items-center gap-3 text-xs">
            <span className="hidden shrink-0 font-medium uppercase tracking-[0.22em] text-accent sm:inline">
              Upcoming
            </span>
            <span className="truncate sm:hidden">Sky Watch · 10 Jan 2027</span>
            <span className="hidden truncate sm:inline">
              {skyWatchEvent.title} · {skyWatchEvent.date} · {skyWatchEvent.time} ·{' '}
              {skyWatchEvent.collaboration}
            </span>
          </p>
          <Link
            href="/sky-watch"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium underline decoration-accent/70 underline-offset-4 transition-colors hover:text-accent"
          >
            Event details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Jnana Patha — home"
            onClick={(event) => scrollHomeToTop(event, pathname)}
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={48}
              height={48}
              priority
              className="h-11 w-11 object-contain"
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[1.5rem] font-medium tracking-tight text-primary">
                Jnana Patha
              </span>
              <span className="mt-1.5 hidden text-[0.6rem] font-medium uppercase tracking-[0.24em] text-muted-foreground sm:block">
                Education &amp; Skill Development
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center">
              {navItems.map((item) => {
                const active = isActivePath(pathname, item.href)

                if (item.children) {
                  return (
                    <li
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setProgramsOpen(true)}
                      onMouseLeave={() => setProgramsOpen(false)}
                    >
                      <Link
                        href={item.href}
                        aria-expanded={programsOpen}
                        aria-controls="programs-menu"
                        aria-haspopup="true"
                        onClick={() => setProgramsOpen(false)}
                        className={cn(
                          desktopLink,
                          (active || programsOpen) && 'border-primary text-primary',
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            'h-3.5 w-3.5 transition-transform duration-200',
                            programsOpen && 'rotate-180',
                          )}
                          aria-hidden="true"
                        />
                      </Link>
                      <div
                        id="programs-menu"
                        className={cn(
                          'absolute left-0 top-full z-50 w-[23rem] pt-2 transition duration-200',
                          programsOpen
                            ? 'visible translate-y-0 opacity-100'
                            : 'invisible -translate-y-1 opacity-0',
                        )}
                      >
                        <div className="overflow-hidden rounded-sm border border-border bg-card shadow-xl shadow-foreground/10">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="group flex flex-col gap-1.5 border-b border-border/70 px-5 py-4 transition-colors last:border-b-0 hover:bg-secondary/60"
                            >
                              <span className="flex items-center justify-between gap-3 font-serif text-lg leading-snug text-foreground group-hover:text-primary">
                                {child.label}
                                <ArrowUpRight
                                  className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="text-[0.8rem] leading-relaxed text-muted-foreground">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </li>
                  )
                }

                if (item.href === '/contact') {
                  return (
                    <li key={item.href} className="pl-4">
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className="inline-flex h-9 items-center rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(desktopLink, active && 'border-primary text-primary')}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-primary hover:text-primary xl:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] flex flex-col bg-background xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-border px-5">
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={(event) => {
                scrollHomeToTop(event, pathname)
                setMenuOpen(false)
              }}
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={44}
                height={44}
                className="h-10 w-10 object-contain"
              />
              <span className="font-serif text-xl font-medium tracking-tight text-primary">
                Jnana Patha
              </span>
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              autoFocus
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4 sm:px-8">
            <ul>
              {navItems.map((item) => {
                const active = isActivePath(pathname, item.href)
                return (
                  <li key={item.href} className="border-b border-border/70">
                    {item.href === '/contact' ? (
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="mt-4 mb-5 inline-flex h-11 w-full items-center justify-center rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground"
                      >
                        Start an enquiry
                      </Link>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-baseline justify-between py-4 font-serif text-2xl transition-colors',
                          active ? 'text-primary' : 'text-foreground hover:text-primary',
                        )}
                      >
                        {item.label}
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
                      </Link>
                    )}
                    {item.children && (
                      <ul className="pb-4">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setMenuOpen(false)}
                              aria-current={pathname === child.href ? 'page' : undefined}
                              className={cn(
                                'flex items-center gap-2 py-2 pl-4 text-sm transition-colors',
                                pathname === child.href
                                  ? 'text-primary'
                                  : 'text-muted-foreground hover:text-primary',
                              )}
                            >
                              <span className="h-px w-4 bg-accent" aria-hidden="true" />
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="mt-6 pb-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
                Upcoming event
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {skyWatchEvent.title} · {skyWatchEvent.date} · {skyWatchEvent.time}
                <br />
                {skyWatchEvent.collaboration}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
