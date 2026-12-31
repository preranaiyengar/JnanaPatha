import Image from 'next/image'
import Link from 'next/link'
import { siteConfig } from '@/lib/site'

const exploreLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Jnana Patha', href: '/about' },
  { label: 'Our Team', href: '/team' },
  { label: 'Institutional Collaboration', href: '/collaborate' },
]

const programLinks = [
  { label: 'Technology & Skill Development', href: '/programs/technology' },
  { label: 'Academic Preparation', href: '/programs/academic' },
  { label: 'Workshops & Events', href: '/workshops' },
  { label: 'Sky Watch', href: '/sky-watch' },
]

const connectLinks = [
  { label: 'Contact Us', href: '/contact' },
  {
    label: 'Technology Enquiries',
    href: '/contact?type=Technology%20Training',
  },
  {
    label: 'Academic Enquiries',
    href: '/contact?type=Academic%20Programs',
  },
  { label: 'Workshop Enquiries', href: '/contact?type=Workshops' },
]

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/_jnanapatha_/',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/144125789/admin/dashboard/',
  },
]

function FooterLink({
  href,
  label,
}: {
  href: string
  label: string
}) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm leading-relaxed text-primary-foreground/75 transition-colors hover:text-primary-foreground"
      >
        {label}
      </Link>
    </li>
  )
}

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-primary-foreground/15 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">

          {/* Brand and Social Channels */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Jnana Patha — home"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-background p-2">
                <Image
                  src="/images/logo.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </span>

              <span className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-medium tracking-tight text-primary-foreground">
                  Jnana Patha
                </span>
                <span className="mt-1.5 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-primary-foreground/60">
                  Education & Skill Development
                </span>
              </span>
            </Link>

            <p className="mt-6 text-sm leading-relaxed text-primary-foreground/70">
              An education and skill-development initiative empowering learners
              through technology, practical learning, academic preparation,
              and industry-oriented experiences.
            </p>

            <div className="mt-8">
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary-foreground/80">
                Social channels
              </p>

              <ul className="mt-3 flex flex-wrap gap-2">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full border border-primary-foreground/25 px-3 py-1 text-xs text-primary-foreground/70 transition-colors hover:border-primary-foreground/60 hover:text-primary-foreground"
                    >
                      {link.name}
                      <span className="ml-1.5" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Explore">
            <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary-foreground/80">
              Explore
            </h2>

            <ul className="mt-5 flex flex-col gap-3">
              {exploreLinks.map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}
            </ul>
          </nav>

          {/* Programs */}
          <nav aria-label="Programs">
            <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary-foreground/80">
              Programs
            </h2>

            <ul className="mt-5 flex flex-col gap-3">
              {programLinks.map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <nav aria-label="Connect">
            <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary-foreground/80">
              Connect
            </h2>

            <ul className="mt-5 flex flex-col gap-3">
              {connectLinks.map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}
            </ul>

            <p className="mt-6 text-sm leading-relaxed text-primary-foreground/70">
              Write to us at{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline decoration-primary-foreground/40 underline-offset-4 transition-colors hover:text-primary-foreground"
              >
                {siteConfig.email}
              </a>
            </p>
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-14 flex flex-col gap-3 border-t border-primary-foreground/20 pt-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Jnana Patha. All rights reserved.</p>
          <p>Bridging Knowledge and Possibility.</p>
        </div>
      </div>
    </footer>
  )
}
