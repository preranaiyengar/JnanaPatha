import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { technologyPrograms } from '@/lib/programs'

export const metadata: Metadata = {
  title: 'Technology & Skill Development',
  description:
    'Explore Jnana Patha’s technology programmes: Data Analytics, Python Programming, Artificial Intelligence & Machine Learning, Generative AI and AI Agents, Web Development, Data Science and Project-Based Learning.',
}

const sharedPractices = [
  {
    title: 'Mentored learning',
    text: 'Small groups and an educator who knows each learner’s starting point, pace and goals.',
  },
  {
    title: 'Practice in every session',
    text: 'No session is only theory. Learners write code, work with data or build something before it ends.',
  },
  {
    title: 'Industry-oriented context',
    text: 'Tools, workflows and examples are drawn from how technology is actually used in the field.',
  },
  {
    title: 'Projects that are presented',
    text: 'Every programme ends with work the learner can show, explain and defend.',
  },
]

const enquiryHref = '/contact?type=Technology%20Training'

const blockLabel = 'text-[0.68rem] font-medium uppercase tracking-[0.2em] text-primary'

export default function TechnologyProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs — Technology & Skill Development"
        title="Learn technology by building with it"
        intro="Practical, industry-oriented programmes in data, programming, artificial intelligence and the web — designed so students strengthen technical skills, build real projects and explore emerging technologies."
        crumbs={[
          { label: 'Programs', href: '/programs' },
          { label: 'Technology & Skill Development' },
        ]}
        image={{
          src: '/images/workshops/lab-wide.jpg',
          alt: 'Students seated at rows of desktop computers in the computer lab at Vemana Institute of Technology',
        }}
        imagePosition="object-[center_45%]"
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href={enquiryHref}
            className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Enquire about training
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

      {/* Shared practices */}
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="What every technology programme shares"
              title="Structured learning, practical at its core"
            />
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {sharedPractices.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="border-t border-accent/60 pt-4">
                  <h3 className="font-serif text-xl font-normal leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Fees, durations and certification details are confirmed for each cohort individually —
            please enquire and we will share current details for the programme you are interested
            in.
          </p>
        </div>
      </section>

      {/* Programmes */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Technology programmes"
              title="Seven programmes, one project-oriented habit"
              intro="Each programme can be taken on its own or combined with others. Every one includes a practical, project-based component."
            />
          </Reveal>

          <div className="mt-14">
            {technologyPrograms.map((program, index) => (
              <Reveal key={program.id}>
                <article
                  id={program.id}
                  className={`scroll-mt-40 border-t border-border py-12 sm:py-16 ${
                    index === technologyPrograms.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                    <div>
                      <h3 className="text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-[2.1rem]">
                        {program.title}
                      </h3>
                      <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
                        {program.summary}
                      </p>
                      <Link
                        href={enquiryHref}
                        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline"
                      >
                        Enquire about {program.title}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <h4 className={blockLabel}>Program overview</h4>
                        <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
                          {program.overview}
                        </p>
                      </div>

                      <div>
                        <h4 className={blockLabel}>Learning objectives</h4>
                        <ul className="mt-3 flex flex-col gap-2.5">
                          {program.objectives.map((objective) => (
                            <li
                              key={objective}
                              className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                            >
                              <span
                                className="mt-2.5 h-px w-3.5 shrink-0 bg-accent"
                                aria-hidden="true"
                              />
                              {objective}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className={blockLabel}>Skills covered</h4>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {program.skills.map((skill) => (
                            <li
                              key={skill}
                              className="rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground/85"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className={blockLabel}>Practical learning approach</h4>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {program.practice}
                        </p>
                      </div>

                      <div>
                        <h4 className={blockLabel}>Project-oriented approach</h4>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {program.project}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Start a conversation"
        title="Curious about a programme? Let’s find the right fit."
        text="Tell us the learner’s level and interests, and we will help you choose a programme and a starting point."
        primary={{ label: 'Enquire About Training', href: enquiryHref }}
        secondary={{ label: 'Explore Academic Programs', href: '/programs/academic' }}
      />
    </>
  )
}
