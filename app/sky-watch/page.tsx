import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CircleCheck,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  Telescope,
  Users,
} from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { CtaBand } from '@/components/cta-band'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { pastSkyWatchProgrammes, skyWatchEvent } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Sky Watch',
  description:
    'Jnana Patha Sky Watch — Explore the Universe Beyond the Classroom. Telescope observation, scientific exploration, Indian Panchanga, Nakshatra and Tithi learning on 10 January 2027, 5:30–7:30 PM, in collaboration with AJA Physics Forum, Mysore. Previously hosted at Vidyavardhaka College.',
}

const enquiryHref = '/contact?type=Sky%20Watch'

const activities = [
  {
    icon: Telescope,
    title: 'Telescope observation',
    text: 'Looking through a telescope at the Moon, planets and star clusters, with guidance on how to find, focus and track objects across the sky.',
  },
  {
    icon: Compass,
    title: 'Scientific exploration',
    text: 'Keeping an observation log, estimating brightness and distance, and learning to notice what is actually there rather than what we expect.',
  },
  {
    icon: BookOpen,
    title: 'Indian Panchanga concepts',
    text: 'An introduction to how the traditional Indian almanac organises time — the reasoning behind its calendar, seasons and festival dates.',
  },
  {
    icon: Sparkles,
    title: 'Nakshatra and Tithi learning',
    text: 'Understanding the nakshatra divisions of the sky and the tithi system of lunar days — and then finding them overhead.',
  },
]

export default function SkyWatchPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-10">
          <Breadcrumbs items={[{ label: 'Sky Watch' }]} tone="dark" />
          <div className="mt-14 max-w-4xl sm:mt-20">
            <p className="rise flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-primary-foreground/85">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Astronomy &amp; Experiential Learning
            </p>
            <h1 className="rise mt-6 text-balance font-serif text-5xl font-normal leading-[1.02] tracking-tight text-primary-foreground sm:text-6xl lg:text-7xl">
              {skyWatchEvent.title}
            </h1>
            <p className="rise mt-5 max-w-2xl text-pretty font-serif text-2xl italic leading-snug text-primary-foreground/90 sm:text-3xl">
              {skyWatchEvent.headline}
            </p>
            <p className="rise mt-6 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              An evening of telescope observation, scientific exploration and Indian astronomy
              concepts — where the night sky becomes a classroom without walls.
            </p>

            <div className="rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-primary-foreground/90">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-accent" aria-hidden="true" />
                {skyWatchEvent.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                {skyWatchEvent.time}
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                {skyWatchEvent.collaboration}
              </span>
            </div>

            <div className="rise mt-9 flex flex-wrap gap-3">
              <Link
                href={enquiryHref}
                className="inline-flex h-12 items-center gap-2 rounded-sm bg-background px-6 text-sm font-medium text-primary transition-colors hover:bg-background/90"
              >
                Enquire about Sky Watch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#event-details"
                className="inline-flex h-12 items-center rounded-sm border border-primary-foreground/40 px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                View event details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Event details */}
      <section id="event-details" className="scroll-mt-40 bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Event details"
              title="An evening under the night sky"
              intro="Sky Watch brings learners together after sunset to look through a telescope, learn how the sky is organised, and experience astronomy as a living science rather than a chapter."
            />
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Further details — including how to participate — will be shared as they are
              confirmed. You are welcome to enquire in advance to register your interest.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-border bg-card p-7 sm:p-10">
              <h3 className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary">
                Confirmed details
              </h3>
              <dl className="mt-7 flex flex-col gap-7">
                <div className="flex items-start gap-4">
                  <CalendarDays className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Date
                    </dt>
                    <dd className="mt-1 font-serif text-2xl leading-snug text-foreground">
                      {skyWatchEvent.date}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Time
                    </dt>
                    <dd className="mt-1 font-serif text-2xl leading-snug text-foreground">
                      {skyWatchEvent.time}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Collaboration
                    </dt>
                    <dd className="mt-1 font-serif text-2xl leading-snug text-foreground">
                      {skyWatchEvent.collaboration}
                    </dd>
                  </div>
                </div>
              </dl>
              <div className="mt-8 border-t border-border pt-6">
                <Link
                  href={enquiryHref}
                  className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Register your interest
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Past programmes */}
      <section id="past-programmes" className="scroll-mt-40 bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Past programme"
              title="Sky Watch has already been to campus"
              intro="Sky Watch travels to colleges and schools — an evening of telescope observation and astronomy concepts hosted with a partner institution."
            />
          </Reveal>
          <Reveal delay={120}>
            {pastSkyWatchProgrammes.map((programme) => (
              <article key={programme.id} className="overflow-hidden border border-border bg-card">
                <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
                  <Image
                    src={programme.image}
                    alt={programme.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <p className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-primary">
                      <CircleCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {programme.status}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {programme.host}
                    </p>
                  </div>
                  <h3 className="mt-4 text-balance font-serif text-2xl font-normal leading-snug text-foreground sm:text-[1.75rem]">
                    {programme.title}
                  </h3>
                  <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
                    {programme.description}
                  </p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* About Sky Watch */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <SectionHeading eyebrow="About Sky Watch" title="Astronomy as a way of paying attention" />
            </Reveal>
            <Reveal delay={120}>
              <div className="flex flex-col gap-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  Sky Watch is Jnana Patha&apos;s astronomy and experiential learning programme. It
                  takes learning outside the classroom — under a real sky, with real instruments
                  and real questions.
                </p>
                <p>
                  The evening is built around scientific exploration: observing carefully,
                  recording what we see, asking why, and checking our ideas against the sky itself.
                  Alongside the telescope, participants explore Indian Panchanga concepts,
                  nakshatra divisions and tithi — systems that have organised human attention to
                  the sky for centuries.
                </p>
                <p>
                  No prior knowledge of astronomy is required. Curiosity is the only prerequisite.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Learning activities */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Learning activities"
              title="What the evening holds"
              intro="Each part of Sky Watch is designed to be experienced, not just explained."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {activities.map((activity, index) => (
              <Reveal key={activity.title} delay={index * 80}>
                <div className="border-t border-accent/60 pt-6">
                  <activity.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl font-normal leading-snug text-foreground">
                    {activity.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activity.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Astronomy experience */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="The astronomy experience"
              title="A classroom without walls"
              intro="Standing under a dark sky changes how a learner relates to science. Distances become tangible, time becomes visible, and questions arrive naturally."
            />
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
              Sky Watch is deliberately unlike a lecture. Participants move between the telescope,
              the open sky and conversation — seeing for themselves why the Moon shows phases, how
              planets move against the stars, and how calendars have always begun with the heavens.
            </p>
          </Reveal>
          <Reveal delay={120} className="flex items-center">
            <figure className="w-full border-l-2 border-accent bg-background px-8 py-10 sm:px-10 sm:py-12">
              <blockquote className="text-balance font-serif text-2xl font-normal italic leading-snug text-foreground sm:text-[1.9rem]">
                “The sky has been read by humans for thousands of years. Learning to read it is
                still one of the most direct ways to understand what science is.”
              </blockquote>
              <figcaption className="mt-6 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary">
                Jnana Patha Sky Watch
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Collaboration */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Collaboration"
                title="In collaboration with AJA Physics Forum, Mysore"
              />
            </Reveal>
            <Reveal delay={100}>
              <div className="flex flex-col gap-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  Jnana Patha Sky Watch is organised in collaboration with AJA Physics Forum,
                  Mysore. The forum joins us as a partner for the evening&apos;s astronomy
                  programme.
                </p>
                <p>
                  Collaborations of this kind are central to how Jnana Patha works — bringing
                  educators, forums and institutions together so that learners meet science in
                  more than one form.
                </p>
                <div className="pt-1">
                  <Link
                    href="/collaborate"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline"
                  >
                    Explore institutional collaboration
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Contact & enquiry"
        title="Join us for Sky Watch on 10 January 2027"
        text="Write to us with your questions about the event, participation or future Sky Watch evenings. Registration details will be shared once confirmed."
        primary={{ label: 'Enquire About Sky Watch', href: enquiryHref }}
        secondary={{ label: 'Explore Workshops', href: '/workshops' }}
      />
    </>
  )
}
