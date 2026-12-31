import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { TeamCard } from '@/components/team-card'
import { teamMembers } from '@/lib/team'

export const metadata: Metadata = {
  title: 'Our Team',
  description:
    'Meet the educators behind Jnana Patha — Prerana Iyengar, Sharath Kumar H C and Nandish Bevkal — working across technology education, mathematics, physics and academic mentoring.',
}

const ways = [
  {
    title: 'Teaching is the work',
    text: 'Every team member teaches. Programmes are designed by the people who deliver them, and refined in conversation with learners.',
  },
  {
    title: 'Across disciplines',
    text: 'Technology, mathematics and physics educators plan together, so learners meet connections between subjects rather than isolated silos.',
  },
  {
    title: 'Open to institutions',
    text: 'The team works with colleges, schools and forums to design programmes that fit their students, their calendar and their ambitions.',
  },
]

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="Educators who still teach"
        intro="Jnana Patha is led by three educators from technology, mathematics and physics — each with a classroom practice that shapes how our programmes are designed."
        crumbs={[{ label: 'Team' }]}
      />

      {/* Introduction */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 pb-6 pt-16 sm:px-8 sm:pt-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <SectionHeading eyebrow="Introduction" title="One team, three disciplines" />
            </Reveal>
            <Reveal delay={100}>
              <div className="flex flex-col gap-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p className="text-foreground">
                  Jnana Patha&apos;s educational approach comes from the people who practise it:
                  a technology educator and data practitioner, a mathematics mentor with deep
                  experience in outreach, and a physics educator who has prepared students for
                  competitive examinations.
                </p>
                <p>
                  What connects them is a shared way of teaching. Concepts before shortcuts,
                  practice alongside theory, and mentoring that knows each learner by name. That
                  approach shapes every programme, workshop and Sky Watch evening the initiative
                  runs.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Members */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {teamMembers.map((member, index) => (
              <Reveal key={member.name} delay={index * 100} className="h-full">
                <TeamCard member={member} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Our educational approach"
              title="How the team works together"
              intro="Three disciplines, one teaching philosophy — and a commitment to reaching learners wherever they study."
            />
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {ways.map((way, index) => (
              <Reveal key={way.title} delay={index * 90}>
                <div className="border-t border-accent/60 pt-5">
                  <h3 className="font-serif text-2xl font-normal leading-snug text-foreground">
                    {way.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{way.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        title="Have a programme in mind, or a question for the team?"
        text="Write to us about a programme, a workshop or a collaboration — one of our educators will respond."
        primary={{ label: 'Contact the Team', href: '/contact' }}
        secondary={{ label: 'Institutional Collaboration', href: '/collaborate' }}
      />
    </>
  )
}
