import type { Metadata } from 'next'
import Image from 'next/image'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { teamMembers } from '@/lib/team'

export const metadata: Metadata = {
  title: 'About Jnana Patha',
  description:
    'Learn about Jnana Patha’s vision, mission and educational philosophy — and how the initiative bridges academic learning, technology education, skill development and hands-on practice.',
}

const pillars = [
  {
    title: 'Technology Education',
    text: 'Tool-fluent learning in data, programming, artificial intelligence and the web — taught as ways of thinking rather than software tutorials.',
  },
  {
    title: 'Skill Development',
    text: 'Communication, problem-solving, project planning and presentation woven into every programme, alongside the technical content.',
  },
  {
    title: 'Academic Excellence',
    text: 'Conceptual depth and disciplined practice that hold up in competitive examinations and in the classes that follow them.',
  },
  {
    title: 'Hands-On Learning',
    text: 'Projects, experiments and demonstrations that turn abstract ideas into something a learner can watch working.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Jnana Patha"
        title="A path of knowledge, built for real life"
        intro="Jnana Patha is an education and skill-development initiative that brings technology, practical learning, academic preparation and industry-oriented experiences together under one considered approach."
        crumbs={[{ label: 'About' }]}
      />

      {/* Introduction */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <SectionHeading eyebrow="Introduction" title="Why Jnana Patha exists" />
            </Reveal>
            <Reveal delay={100}>
              <div className="flex flex-col gap-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p className="text-foreground">
                  Learners today move between two worlds. One is the classroom, with its syllabi,
                  examinations and foundations. The other is a fast-moving world of technology,
                  data and new kinds of work. Too often, the two are taught as if they were
                  unrelated.
                </p>
                <p>
                  Jnana Patha was founded to connect them. The name means “the path of knowledge”,
                  and our work is to make that path continuous — from a student&apos;s first
                  serious idea about a subject, to the confidence to build something with it.
                </p>
                <p>
                  We are an initiative of educators who teach: a technology educator and data
                  practitioner, a mathematics mentor with years of outreach experience, and a
                  physics educator who has prepared students for competitive examinations. Together
                  we design programmes that respect the rigour of academic learning and the
                  practicality of industry.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="border-t border-accent pt-6">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary">
                Our Vision
              </p>
              <h2 className="mt-5 text-balance font-serif text-3xl font-normal leading-snug text-foreground sm:text-4xl">
                Quality, practical education that every curious learner can reach.
              </h2>
              <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground">
                We imagine a learner — in a city college or a small-town school — with access to
                teaching that is rigorous, relevant and personal. A learner who is not only
                prepared for examinations, but prepared for the work of a changing world.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="border-t border-accent pt-6">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary">
                Our Mission
              </p>
              <h2 className="mt-5 text-balance font-serif text-3xl font-normal leading-snug text-foreground sm:text-4xl">
                To bridge academic learning and industry through teaching that is both thoughtful
                and practical.
              </h2>
              <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground">
                Through technology education, skill development, academic preparation and
                hands-on learning, we help students strengthen fundamentals, build real projects
                and discover where their knowledge can take them.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leadership */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary-foreground/80">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Leadership
            </p>
            <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
              <h2 className="text-balance font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
                The people who founded and lead Jnana Patha
              </h2>
              <p className="text-pretty text-base leading-relaxed text-primary-foreground/75 lg:pb-1">
                A founder and two co-founders shape the direction of the initiative — each
                still teaching, and each responsible for a different part of how it grows.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {teamMembers.map((member, index) => (
              <Reveal key={member.name} delay={index * 100}>
                <article className="border-t border-primary-foreground/20 pt-6">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-primary-foreground/10">
                    <Image
                      src={member.photo}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className={`object-cover ${member.photoPosition}`}
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal leading-snug">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-primary-foreground/80">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
                    {member.bio}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Educational philosophy */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Our educational philosophy"
                title="Understanding first, always"
                intro="A student who understands an idea can carry it into an unfamiliar problem, a new tool or a different exam. A student who has only memorised a procedure cannot."
              />
              <div className="mt-6 flex flex-col gap-4 text-pretty text-base leading-relaxed text-muted-foreground">
                <p>
                  So we teach slowly enough to be understood, and thoroughly enough to be useful.
                  Lessons begin with the idea behind a concept, move quickly into guided practice,
                  and end with the learner applying it independently.
                </p>
                <p>
                  We keep groups small, give feedback often, and treat mistakes as the most
                  informative thing that can happen in a session. Technology is used where it
                  genuinely helps learning — not as a spectacle.
                </p>
              </div>
            </Reveal>
            <Reveal delay={140} className="flex items-center">
              <figure className="w-full border-l-2 border-accent bg-muted px-8 py-10 sm:px-10 sm:py-12">
                <blockquote className="text-balance font-serif text-2xl font-normal italic leading-snug text-foreground sm:text-[1.9rem]">
                  “We measure learning by what a student can do with it — not only by what they
                  can recall about it.”
                </blockquote>
                <figcaption className="mt-6 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary">
                  The teaching approach at Jnana Patha
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bridging academic learning and industry */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
              <Image
                src="/images/workshops/sjbit-mentor.jpg"
                alt="A Jnana Patha educator talking with students at their computers during a session at SJBIT Institute of Technology"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Bridging academic learning and industry"
              title="Four commitments that shape every programme"
              intro="Academic learning and industry experience are not separate tracks. At their best, each strengthens the other — and our programmes are designed where they meet."
            />
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="border-t border-border pt-4">
                  <h3 className="font-serif text-xl font-normal leading-snug text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Learn with us"
        title="Every learner starts somewhere — the path matters."
        text="Explore the programmes we run, or get to know the educators who teach them."
        primary={{ label: 'Explore Programs', href: '/programs' }}
        secondary={{ label: 'Meet the Team', href: '/team' }}
      />
    </>
  )
}
