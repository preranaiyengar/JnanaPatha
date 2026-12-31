import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export const metadata: Metadata = {
  title: 'Institutional Collaboration',
  description:
    'Collaborate With Jnana Patha — technology workshops, student skill development, faculty and student learning programmes, academic enrichment, project-based learning, and science and astronomy outreach for colleges, schools and academic forums.',
}

const collabHref = '/contact?type=Institutional%20Collaboration'

const offerings = [
  {
    title: 'Technology Workshops',
    text: 'Hands-on sessions in data analytics, Python, artificial intelligence, generative AI and web development, delivered on your campus for your students.',
  },
  {
    title: 'Student Skill Development',
    text: 'Programmes that build practical capability alongside technical knowledge — problem-solving, communication, project planning and presentation.',
  },
  {
    title: 'Faculty and Student Learning Programs',
    text: 'Sessions designed for faculty and students together, strengthening how technology and practical learning are taught and studied on campus.',
  },
  {
    title: 'Academic Enrichment',
    text: 'Concept-led sessions in Physics, Mathematics and Science Foundation Learning that complement regular classes and examination preparation.',
  },
  {
    title: 'Project-Based Learning',
    text: 'Mentored project studios where student teams plan, build and present a project, with reviews at each milestone.',
  },
  {
    title: 'Science and Astronomy Outreach',
    text: 'Sky Watch evenings and science demonstrations that bring learning outside the classroom — including telescope observation and Indian astronomy concepts.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Enquiry conversation',
    text: 'Share your institution, the students you have in mind and what you hope they will gain. We will ask a few questions and suggest possible directions.',
  },
  {
    number: '02',
    title: 'Programme design',
    text: 'Together we shape a programme around your curriculum, calendar and available time — with clear topics, session plans and learning outcomes.',
  },
  {
    number: '03',
    title: 'Delivery and review',
    text: 'Jnana Patha educators deliver the sessions on your campus or online, and we review the experience with you afterwards.',
  },
]

export default function CollaboratePage() {
  return (
    <>
      <PageHero
        eyebrow="Institutional Collaboration"
        title="Collaborate With Jnana Patha"
        intro="We work with colleges, schools, educational institutions and academic forums to bring thoughtful, practical learning experiences to their students — designed around the institution, not copied from a brochure."
        crumbs={[{ label: 'Collaborate' }]}
        image={{
          src: '/images/workshops/vemana-agentic-ai.jpg',
          alt: 'A Jnana Patha educator closing an Agentic AI session in front of students in the auditorium at Vemana Institute of Technology',
        }}
      >
        <Link
          href={collabHref}
          className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Discuss a Collaboration
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      {/* Introduction */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Introduction"
              title="Education works best when institutions work together"
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-col gap-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p className="text-foreground">
                Institutions know their students best. They know the curriculum they follow, the
                strengths of their classrooms and the gaps they want to close.
              </p>
              <p>
                Jnana Patha brings the complementary piece: educators who teach technology,
                mathematics and physics practically, and who can design a workshop, a short
                programme or an outreach event that fits an institution&apos;s context.
              </p>
              <p>
                Whether it is a single workshop for a department, a semester-long skill programme or
                a Sky Watch evening for the whole campus, the starting point is always the same — a
                conversation about what your learners need.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Offerings */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="What we can build together"
              title="Programmes designed for your campus"
              intro="Each of these can be delivered as a focused workshop, a short series or part of a wider institutional partnership."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {offerings.map((offering, index) => (
              <Reveal key={offering.title} delay={index * 70} className="h-full">
                <article className="flex h-full flex-col border border-border bg-background p-7">
                  <span className="h-px w-10 bg-accent" aria-hidden="true" />
                  <h3 className="mt-5 text-balance font-serif text-2xl font-normal leading-snug text-foreground">
                    {offering.title}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {offering.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How enquiries work */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Customised programmes"
              title="How an enquiry becomes a programme"
              intro="There is no standard package. Every collaboration begins with listening and is shaped around your institution's students, calendar and priorities."
            />
            <div className="mt-8 border-l-2 border-accent bg-muted px-6 py-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                We list partner institutions here only once a collaboration is formally confirmed
                and announced — so this page stays a truthful record of our work.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ol className="flex flex-col">
              {steps.map((step) => (
                <li key={step.number} className="border-t border-border py-7 last:border-b">
                  <div className="flex gap-6">
                    <span className="font-serif text-2xl leading-none text-accent" aria-hidden="true">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-normal leading-snug text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Start the conversation"
        title="Discuss a Collaboration"
        text="Tell us about your institution and your students. We will respond with ideas for a programme that fits."
        primary={{ label: 'Discuss a Collaboration', href: collabHref }}
        secondary={{ label: 'Explore Workshops', href: '/workshops' }}
      />
    </>
  )
}
