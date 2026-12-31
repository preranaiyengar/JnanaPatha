import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, MapPin, Telescope } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { academicPrograms, technologyPrograms } from '@/lib/programs'
import { partnerInstitutions, pastSkyWatchProgrammes, skyWatchEvent } from '@/lib/site'
import { deliveredWorkshops } from '@/lib/workshops'

export const metadata: Metadata = {
  title: { absolute: 'Jnana Patha — Bridging Knowledge and Possibility' },
  description:
    'An education and skill-development initiative empowering learners through technology, practical learning, academic preparation, and industry-oriented experiences.',
}

const approach = [
  {
    title: 'Start with understanding',
    text: 'Concepts are built from first principles before tools, shortcuts or examination techniques.',
  },
  {
    title: 'Learn by doing',
    text: 'Every programme includes practical work — code, data, experiments and projects.',
  },
  {
    title: 'Mentor closely',
    text: 'Small-group guidance and regular feedback keep progress visible and personal.',
  },
  {
    title: 'Connect to the real world',
    text: 'Industry-oriented experiences show learners where knowledge is actually used.',
  },
]

const textLink =
  'inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline'

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-20">
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="rise flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary">
                <span className="hidden h-px w-8 shrink-0 bg-accent sm:block" aria-hidden="true" />
                Education · Technology · Skill Development
              </p>
              <h1 className="rise mt-6 text-balance font-serif text-[2.8rem] font-normal leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:text-[4.4rem] xl:text-[4.75rem]">
                Bridging Knowledge and{' '}
                <span className="italic text-primary">Possibility</span>
                <span className="text-accent">.</span>
              </h1>
            </div>

            <div className="rise-slow lg:pb-2">
              <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                An education and skill-development initiative empowering learners through
                technology, practical learning, academic preparation, and industry-oriented
                experiences.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/programs"
                  className="inline-flex h-12 items-center gap-2 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex h-12 items-center rounded-sm border border-foreground/20 px-6 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Discover Jnana Patha
                </Link>
              </div>
              <p className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm leading-relaxed text-muted-foreground">
                {['Technology education', 'Academic preparation', 'Workshops', 'Sky Watch'].map(
                  (item, index) => (
                    <span key={item} className="inline-flex items-center gap-x-2.5">
                      {index > 0 && (
                        <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                      )}
                      {item}
                    </span>
                  ),
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="relative border-t border-border bg-background/60">
          <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-4 sm:px-8 md:gap-8">
            <p className="shrink-0 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-primary">
              Recently delivered at
            </p>
            <div className="marquee relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="marquee-track flex w-max">
                {[0, 1, 2, 3].map((copy) => (
                  <ul
                    key={copy}
                    className="flex shrink-0 items-center"
                    aria-hidden={copy !== 0 ? true : undefined}
                  >
                    {partnerInstitutions.map((institution) => (
                      <li
                        key={institution}
                        className="flex items-center whitespace-nowrap text-sm text-muted-foreground"
                      >
                        {institution}
                        <span className="mx-6 h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Who we are"
                title="A path of knowledge, made practical"
              />
            </Reveal>
            <Reveal delay={100}>
              <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p className="text-pretty text-foreground">
                  Jnana Patha is an education and skill-development initiative built around a simple
                  belief: knowledge becomes possibility when it is practised.
                </p>
                <p className="text-pretty">
                  We work with school and college learners across two connected directions —
                  technology and skill development, and structured academic preparation. Alongside
                  both, workshops, project studios and astronomy experiences bring learning out of
                  the textbook and into the world.
                </p>
                <p className="text-pretty">
                  Our educators teach small groups closely, design for understanding before speed,
                  and stay connected to what industry and higher education actually ask of learners.
                </p>
                <div className="mt-2">
                  <Link href="/about" className={textLink}>
                    Read our story
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Educational approach */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Our educational approach"
              title="How we teach, and why it works"
              intro="Four practices shape every programme, session and project at Jnana Patha — whether the subject is machine learning or mechanics."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {approach.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <div className="border-t border-accent/60 pt-5">
                  <h3 className="font-serif text-2xl font-normal leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <figure className="grid items-center gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
                <Image
                  src="/images/workshops/lab-mentor.jpg"
                  alt="A Jnana Patha educator guiding a student at a computer in the computer lab at Vemana Institute of Technology while classmates watch"
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-l-2 border-accent pl-5 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-5">
                <p className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-primary">
                  Mentoring in the lab
                </p>
                <p className="mt-3 text-balance font-serif text-2xl leading-snug text-foreground">
                  Small-group teaching at Jnana Patha — concepts first, practice always.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  One-to-one guidance at the workstation during a technology session in the
                  computer lab at Vemana Institute of Technology.
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Featured programs */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Programs"
              title="Two divisions, one purpose"
              intro="Strengthen technical capability, build academic depth, or bring both together — each division has its own programmes, pace and style of learning."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal>
              <Link
                href="/programs/technology"
                className="group flex h-full flex-col border border-border bg-card p-8 transition-colors hover:border-primary sm:p-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary">
                    Division — Technology
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {technologyPrograms.length} programmes
                  </span>
                </div>
                <h3 className="mt-5 text-balance font-serif text-3xl font-normal leading-tight text-foreground group-hover:text-primary">
                  Technology &amp; Skill Development
                </h3>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                  Practical and industry-oriented learning experiences designed to help students
                  strengthen technical skills, build projects and explore emerging technologies.
                </p>
                <ul className="mt-6 flex flex-col gap-2 text-sm text-foreground/80">
                  {['Data Analytics', 'Python Programming', 'AI & Machine Learning', 'Generative AI & Agents', 'Web Development'].map(
                    (item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="h-px w-4 bg-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ),
                  )}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Explore Technology Programs
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
            <Reveal delay={120}>
              <Link
                href="/programs/academic"
                className="group flex h-full flex-col border border-border bg-card p-8 transition-colors hover:border-primary sm:p-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary">
                    Division — Academic
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {academicPrograms.length} programmes
                  </span>
                </div>
                <h3 className="mt-5 text-balance font-serif text-3xl font-normal leading-tight text-foreground group-hover:text-primary">
                  Academic Preparation
                </h3>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                  Structured academic learning designed to strengthen foundational concepts and
                  prepare students for competitive examinations.
                </p>
                <ul className="mt-6 flex flex-col gap-2 text-sm text-foreground/80">
                  {['KCET Preparation', 'NEET Preparation', 'Physics', 'Mathematics', 'Science Foundation Learning'].map(
                    (item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="h-px w-4 bg-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ),
                  )}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Explore Academic Programs
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Technology preview */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Technology & Skill Development"
              title="Skills for a world being rebuilt by technology"
              intro="From the first line of Python to a working AI agent, technology programmes are built around projects, practice and the confidence to keep learning as tools change."
            />
            <ul className="mt-8 flex flex-wrap gap-2">
              {technologyPrograms.map((program) => (
                <li
                  key={program.id}
                  className="rounded-full border border-border bg-background px-4 py-1.5 text-sm text-foreground/85"
                >
                  {program.title}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/programs/technology" className={textLink}>
                Explore technology programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="absolute -bottom-4 -right-4 hidden h-full w-full border border-accent/50 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
                <Image
                  src="/images/workshops/sjbit-mentor.jpg"
                  alt="A Jnana Patha educator gesturing as she explains a concept to students at their computers in the SJBIT computer lab"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-[68%_center]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Academic preview */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Academic Preparation"
              title="Foundations that hold under pressure"
              intro="Academic programmes slow down to make ideas genuinely clear, then build the speed and judgement that examinations reward."
            />
            <div className="mt-8">
              <Link href="/programs/academic" className={textLink}>
                Explore academic programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <ul className="flex flex-col">
              {academicPrograms.map((program) => (
                <li key={program.id} className="border-t border-border last:border-b">
                  <Link
                    href="/programs/academic"
                    className="group flex items-start justify-between gap-4 py-4"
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
                      className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Workshops preview */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Workshops & Events"
                title="Already at work in classrooms"
                intro="Recent sessions delivered on campuses and online — hands-on workshops in AI, entrepreneurship and data analytics that students left with something concrete."
              />
              <Link href="/workshops" className={`${textLink} shrink-0`}>
                View all workshops
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {deliveredWorkshops.map((workshop, index) => (
              <Reveal key={workshop.id} delay={index * 80} className="h-full">
                <article className="group flex h-full flex-col">
                  <Link
                    href={`/workshops#${workshop.id}`}
                    className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-secondary"
                  >
                    <Image
                      src={workshop.image}
                      alt={workshop.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 48vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-background/95 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-primary">
                      Completed
                    </span>
                  </Link>
                  <p className="mt-5 text-[0.66rem] font-medium uppercase tracking-[0.2em] text-primary">
                    {workshop.category}
                  </p>
                  <h3 className="mt-2 text-balance font-serif text-2xl font-normal leading-snug text-foreground">
                    <Link
                      href={`/workshops#${workshop.id}`}
                      className="transition-colors hover:text-primary"
                    >
                      {workshop.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex items-start gap-1.5 text-sm font-medium text-foreground/85">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    <span>{workshop.host}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {workshop.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          {pastSkyWatchProgrammes.map((programme) => (
            <Reveal key={programme.id} className="mt-14">
              <figure className="grid items-center gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
                <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-secondary">
                  <Image
                    src={programme.image}
                    alt={programme.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-l-2 border-accent pl-5 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-5">
                  <p className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-primary">
                    Sky Watch on campus
                  </p>
                  <p className="mt-3 text-balance font-serif text-2xl leading-snug text-foreground">
                    Staying curious beyond the classroom, under a real sky.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {programme.description}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Sky Watch featured */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary-foreground/85">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Featured event
            </p>
            <h2 className="mt-5 text-balance font-serif text-4xl font-normal leading-tight tracking-tight sm:text-5xl">
              {skyWatchEvent.title}
            </h2>
            <p className="mt-4 max-w-xl text-pretty font-serif text-2xl italic leading-snug text-primary-foreground/90 sm:text-[1.75rem]">
              {skyWatchEvent.headline}
            </p>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/85">
              An evening of telescope observation, scientific exploration and Indian astronomy
              concepts — where the night sky becomes a classroom without walls.
            </p>
            <div className="mt-8">
              <Link
                href="/sky-watch"
                className="inline-flex h-12 items-center gap-2 rounded-sm bg-background px-6 text-sm font-medium text-primary transition-colors hover:bg-background/90"
              >
                Discover Sky Watch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div>
            <div className="border border-primary-foreground/25 bg-primary-foreground/10 p-6 sm:p-8">
              <h3 className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary-foreground/85">
                Event details
              </h3>
            <dl className="mt-5 flex flex-col gap-5 text-sm">
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-primary-foreground/75">Date</dt>
                  <dd className="mt-0.5 font-medium text-primary-foreground">{skyWatchEvent.date}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-primary-foreground/75">Time</dt>
                  <dd className="mt-0.5 font-medium text-primary-foreground">{skyWatchEvent.time}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-primary-foreground/75">In collaboration with</dt>
                  <dd className="mt-0.5 font-medium text-primary-foreground">
                    {skyWatchEvent.collaboration}
                  </dd>
                </div>
              </div>
            </dl>
              <p className="mt-6 flex items-start gap-2 border-t border-primary-foreground/20 pt-5 text-sm leading-relaxed text-primary-foreground/85">
                <Telescope className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                Telescope observation · Nakshatra &amp; Tithi learning · Panchanga concepts
              </p>
            </div>

            {pastSkyWatchProgrammes.map((programme) => (
              <div
                key={programme.id}
                className="mt-4 overflow-hidden border border-primary-foreground/20 bg-primary-foreground/5"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-primary-foreground/10">
                  <Image
                    src={programme.image}
                    alt={programme.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-primary-foreground/85">
                    Past programme · {programme.status}
                  </p>
                  <p className="mt-2 font-serif text-xl font-normal leading-snug text-primary-foreground">
                    {programme.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/80">
                    {programme.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional collaboration */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Institutional Collaboration"
              title="Bring Jnana Patha to your campus"
              intro="We partner with colleges, schools and academic forums to design programmes that fit their students, their calendar and their ambitions."
            />
            <ul className="mt-8 grid gap-3 text-sm text-foreground/85 sm:grid-cols-2">
              {[
                'Technology workshops',
                'Student skill development',
                'Faculty and student learning',
                'Academic enrichment',
                'Project-based learning',
                'Science and astronomy outreach',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-px w-4 bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/collaborate" className={textLink}>
                Discuss a collaboration
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[16/11] overflow-hidden rounded-sm bg-secondary">
              <Image
                src="/images/workshops/sjbit-entrepreneurship.jpg"
                alt="A Jnana Patha educator speaking with a microphone during a campus session at SJBIT College"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Get in touch"
        title="Have a question, or an idea worth exploring?"
        text="Whether you are a student, a parent, an educator or an institution, we would be glad to hear from you."
        primary={{ label: 'Contact Us', href: '/contact' }}
        secondary={{ label: 'Explore Programs', href: '/programs' }}
      />
    </>
  )
}
