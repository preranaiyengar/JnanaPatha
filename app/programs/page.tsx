import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { academicPrograms, technologyPrograms } from '@/lib/programs'

export const metadata: Metadata = {
  title: 'Programs',
  description:
    'Explore Jnana Patha’s two educational divisions: Technology & Skill Development — data analytics, Python, AI, web development and projects — and Academic Preparation for KCET, NEET, Physics and Mathematics.',
}

const comparison = [
  {
    label: 'Ideal for',
    technology: 'Students curious about technology, data and building things with what they learn.',
    academic: 'Students preparing for competitive examinations and strengthening core fundamentals.',
  },
  {
    label: 'Core focus',
    technology: 'Technical skills, real projects and emerging technologies.',
    academic: 'Conceptual depth in Physics, Chemistry, Mathematics and Biology.',
  },
  {
    label: 'Learning style',
    technology: 'Hands-on, project-oriented sessions with practical exploration.',
    academic: 'Structured teaching, guided practice and problem-solving.',
  },
  {
    label: 'Programmes',
    technology: 'Data Analytics, Python, AI & ML, Generative AI & Agents, Web Development, Data Science, Project-Based Learning.',
    academic: 'KCET Preparation, NEET Preparation, Physics, Mathematics, Science Foundation Learning.',
  },
]

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Two educational divisions, one connected path"
        intro="Jnana Patha teaches across two complementary directions. Learners can focus on a single division or move between both — the aim in either case is capability that lasts longer than an exam."
        crumbs={[{ label: 'Programs' }]}
      />

      {/* Technology division */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Technology & Skill Development"
              title="Practical learning for a technology-shaped world"
              intro="Practical and industry-oriented learning experiences designed to help students strengthen technical skills, build projects, and explore emerging technologies."
            />
            <ul className="mt-9 flex flex-col">
              {technologyPrograms.map((program) => (
                <li key={program.id} className="border-t border-border last:border-b">
                  <Link
                    href="/programs/technology"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors"
                  >
                    <span>
                      <span className="block font-serif text-xl font-normal leading-snug text-foreground transition-colors group-hover:text-primary">
                        {program.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                        {program.summary}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/programs/technology"
              className="mt-8 inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explore Technology Programs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative mx-auto max-w-md lg:sticky lg:top-40 lg:max-w-none">
              <div
                className="absolute -right-4 -top-4 hidden h-full w-full border border-accent/50 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
                <Image
                  src="/images/workshops/sjbit-class.jpg"
                  alt="A Jnana Patha educator explaining a concept to students seated at desktop computers in a college lab"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[72%_center]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Academic division */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal className="order-last lg:order-first">
            <div className="relative mx-auto max-w-md lg:sticky lg:top-40 lg:max-w-none">
              <div
                className="absolute -left-4 -top-4 hidden h-full w-full border border-accent/50 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
                <Image
                  src="/images/workshops/rajarajeswari-session.jpg"
                  alt="A student presenting to seated classmates during a Jnana Patha classroom session"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Academic Preparation"
              title="Structured learning that builds real understanding"
              intro="Structured academic learning designed to strengthen foundational concepts and prepare students for competitive examinations."
            />
            <ul className="mt-9 flex flex-col">
              {academicPrograms.map((program) => (
                <li key={program.id} className="border-t border-border last:border-b">
                  <Link
                    href="/programs/academic"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors"
                  >
                    <span>
                      <span className="block font-serif text-xl font-normal leading-snug text-foreground transition-colors group-hover:text-primary">
                        {program.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                        {program.summary}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/programs/academic"
              className="mt-8 inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explore Academic Programs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Choosing a path"
              title="Which division fits you?"
              intro="A simple comparison — and if you are still unsure, a short conversation is usually enough to find the right starting point."
            />
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <div className="overflow-x-auto border border-border bg-card">
              <table className="w-full min-w-[640px] border-collapse text-left align-top">
                <caption className="sr-only">
                  Comparison of Jnana Patha&apos;s Technology and Academic divisions
                </caption>
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th scope="col" className="w-[18%] px-6 py-5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Consideration
                    </th>
                    <th scope="col" className="w-[41%] px-6 py-5 font-serif text-2xl font-normal leading-snug text-foreground">
                      Technology &amp; Skill Development
                    </th>
                    <th scope="col" className="w-[41%] px-6 py-5 font-serif text-2xl font-normal leading-snug text-foreground">
                      Academic Preparation
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label} className="border-b border-border last:border-b-0">
                      <th
                        scope="row"
                        className="px-6 py-5 align-top text-xs font-medium uppercase tracking-[0.18em] text-primary"
                      >
                        {row.label}
                      </th>
                      <td className="px-6 py-5 align-top text-sm leading-relaxed text-muted-foreground">
                        {row.technology}
                      </td>
                      <td className="px-6 py-5 align-top text-sm leading-relaxed text-muted-foreground">
                        {row.academic}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Still deciding?"
        title="Tell us where the learner is today, and where they hope to go."
        text="We will suggest a programme, a pace and a starting point that make sense for them."
        primary={{ label: 'Talk to Us', href: '/contact' }}
        secondary={{ label: 'See Workshops', href: '/workshops' }}
      />
    </>
  )
}
