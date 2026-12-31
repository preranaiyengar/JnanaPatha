import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { academicApproach, academicPrograms } from '@/lib/programs'

export const metadata: Metadata = {
  title: 'Academic Preparation',
  description:
    'Academic programmes at Jnana Patha: KCET Preparation, NEET Preparation, Physics, Mathematics and Science Foundation Learning — concept-led teaching with structured practice and mentoring.',
}

const examPrep = [
  {
    title: 'Question-style familiarity',
    text: 'Concepts are connected directly to how examinations frame them, so nothing feels unfamiliar on the day.',
  },
  {
    title: 'Timed, deliberate practice',
    text: 'Regular timed sets build accuracy, stamina and a calm sense of pacing rather than last-minute urgency.',
  },
  {
    title: 'Error analysis and revision',
    text: 'Mistakes are reviewed closely and revision cycles are planned, so the same gap is not repeated.',
  },
]

const enquiryHref = '/contact?type=Academic%20Programs'

export default function AcademicProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs — Academic Preparation"
        title="Modern academic learning, built on fundamentals"
        intro="Structured academic learning that strengthens conceptual understanding and prepares students for competitive examinations — taught with the care of a good classroom, not the noise of an advertisement."
        crumbs={[
          { label: 'Programs', href: '/programs' },
          { label: 'Academic Preparation' },
        ]}
        tone="beige"
        image={{
          src: '/images/workshops/rajarajeswari-session.jpg',
          alt: 'A student presenting to seated classmates during a Jnana Patha classroom session',
        }}
        imagePosition="object-center"
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href={enquiryHref}
            className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Enquire about academic programmes
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/programs"
            className="inline-flex h-11 items-center rounded-sm border border-foreground/20 px-5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Compare programmes
          </Link>
        </div>
      </PageHero>

      {/* Learning approach */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Academic learning approach"
              title="Four habits behind lasting academic confidence"
              intro="Whether a student is in Class 9 or preparing for NEET, the same four habits make the difference: understanding, practice, preparation and feedback."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {academicApproach.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <div className="border-t border-accent/60 pt-5">
                  <h3 className="font-serif text-2xl font-normal leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Academic programmes */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Academic programmes"
              title="Five programmes, taught with depth"
              intro="Each programme is built around conceptual understanding, structured practice and one-to-one mentoring — the essentials of serious academic preparation."
            />
          </Reveal>

          <div className="mt-12">
            {academicPrograms.map((program) => (
              <Reveal key={program.id}>
                <article
                  id={program.id}
                  className="grid scroll-mt-40 gap-6 border-t border-border py-9 md:grid-cols-[0.8fr_1.2fr] md:gap-12"
                >
                  <div>
                    <h3 className="font-serif text-[1.75rem] font-normal leading-snug text-foreground">
                      {program.title}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Focus areas">
                      {program.focus.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground/80"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-pretty text-base font-medium leading-relaxed text-foreground">
                      {program.summary}
                    </p>
                    <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {program.description}
                    </p>
                    <Link
                      href={enquiryHref}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline"
                    >
                      Enquire about {program.title}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Examination preparation */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Examination preparation"
              title="Preparation that stays calm under pressure"
              intro="Competitive examinations reward understanding, sustained practice and clear thinking. Our preparation is designed around those three things — and nothing else."
            />
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
              We do not promise ranks, scores or guarantees. What we offer is careful teaching,
              honest feedback and a plan that a student can actually follow.
            </p>
            <Link
              href={enquiryHref}
              className="mt-8 inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Enquire about academic programmes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-col">
              {examPrep.map((item) => (
                <div key={item.title} className="border-t border-border py-6 last:border-b">
                  <h3 className="font-serif text-xl font-normal leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Start a conversation"
        title="A strong academic foundation is built one concept at a time."
        text="Tell us the student’s current class, subjects and goals — we will recommend a programme and a plan."
        primary={{ label: 'Enquire About Academic Programs', href: enquiryHref }}
        secondary={{ label: 'Explore Technology Programs', href: '/programs/technology' }}
      />
    </>
  )
}
