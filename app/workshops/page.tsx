import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2, CircleCheck, Laptop, MapPin } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { WorkshopGallery } from '@/components/workshop-gallery'
import { deliveredWorkshops, workshopCategories, workshopGallery, workshops } from '@/lib/workshops'

export const metadata: Metadata = {
  title: 'Workshops & Events',
  description:
    'Workshops delivered by Jnana Patha at SJBIT College, Vemana Institute of Technology, Rajarajeswari College of Engineering and online — plus data analytics sessions, AI and generative AI workshops, academic enrichment and workshop enquiries.',
}

const enquiryHref = '/contact?type=Workshops'

export default function WorkshopsPage() {
  const galleryImages = workshopGallery

  return (
    <>
      <PageHero
        eyebrow="Workshops & Events"
        title="Learning that happens in the room"
        intro="Short, focused sessions where participants do the work themselves — asking questions, writing code, analysing data, running experiments and presenting what they discover."
        crumbs={[{ label: 'Workshops' }]}
        image={{
          src: '/images/workshops/lab-mentor.jpg',
          alt: 'A Jnana Patha educator guiding a student at a computer in the computer lab at Vemana Institute of Technology while classmates watch',
        }}
      >
        <Link
          href={enquiryHref}
          className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Enquire about a workshop
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      {/* Introduction */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Introduction" title="Focused sessions, built for participation" />
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-col gap-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Jnana Patha workshops are designed to fit a single session or a short series, and
                to leave participants with something concrete: a working program, a dashboard, a
                clearer concept or a project underway.
              </p>
              <p>
                They are used by students, colleges, schools and forums — either as stand-alone
                learning experiences or as part of a larger collaboration.
              </p>
              <div>
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-primary">
                  Sessions we run
                </p>
                <ul className="mt-4 grid gap-3 text-sm text-foreground/85 sm:grid-cols-2 sm:text-base">
                  {workshopCategories.map((category) => (
                    <li key={category} className="flex items-center gap-3">
                      <span className="h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                      {category}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sessions delivered */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
          <Reveal>
            <SectionHeading
              eyebrow="Sessions delivered"
              title="Workshops we have already run"
              intro="Four sessions taken to campuses and online — each built around participation, with students working through the ideas themselves."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {deliveredWorkshops.map((workshop, index) => (
              <Reveal key={workshop.id} delay={index * 80} className="h-full">
                <article id={workshop.id} className="group flex h-full scroll-mt-40 flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-secondary">
                    <Image
                      src={workshop.image}
                      alt={workshop.imageAlt}
                      fill
                      sizes="(min-width: 640px) 46vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-background/95 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-primary">
                      <CircleCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Completed
                    </span>
                  </div>

                  <p className="mt-5 text-[0.66rem] font-medium uppercase tracking-[0.2em] text-primary">
                    {workshop.category}
                  </p>
                  <h3 className="mt-2 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-[2rem]">
                    {workshop.title}
                  </h3>

                  <dl className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <dt className="sr-only">Host</dt>
                      <dd className="font-medium text-foreground">{workshop.host}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      {workshop.format === 'Online' ? (
                        <Laptop className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      ) : (
                        <Building2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      )}
                      <dt className="sr-only">Format</dt>
                      <dd className="text-muted-foreground">{workshop.format}</dd>
                    </div>
                  </dl>

                  <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
                    {workshop.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop entries */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Sessions & workshops"
              title="Workshop programme"
              intro="Formats we can bring to your campus, school or forum — each session is shaped around the group, the subject and the time available."
            />
          </Reveal>

          <div className="mt-12">
            {workshops.map((workshop, index) => (
              <Reveal key={workshop.id}>
                <article
                  id={workshop.id}
                  className={`grid scroll-mt-40 items-center gap-8 border-t border-border py-10 sm:py-12 ${
                    workshop.image ? 'lg:grid-cols-[0.95fr_1.05fr] lg:gap-14' : ''
                  }`}
                >
                  {workshop.image ? (
                    <div
                      className={`relative aspect-[4/3] overflow-hidden rounded-sm bg-secondary ${
                        index % 2 === 1 ? 'lg:order-last' : ''
                      }`}
                    >
                      <Image
                        src={workshop.image}
                        alt={workshop.imageAlt ?? ''}
                        fill
                        sizes="(min-width: 1024px) 44vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}

                  <div className={workshop.image ? undefined : 'max-w-3xl'}>
                    <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-primary">
                      {workshop.category}
                    </p>
                    <h3 className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-[2.1rem]">
                      {workshop.title}
                    </h3>
                    <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                      {workshop.description}
                    </p>

                    <Link
                      href={enquiryHref}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline"
                    >
                      Enquire about this workshop
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Workshop gallery"
              title="Moments from the room"
              intro="Select any photograph to open it in a larger view, with captions and navigation between images."
            />
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <WorkshopGallery images={galleryImages} />
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Photographs from recent Jnana Patha sessions on campuses and online.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Bring a workshop to your campus"
        title="Planning a workshop for your students?"
        text="Tell us the group, the subject and the time available — we will design a session around them."
        primary={{ label: 'Enquire About Workshops', href: enquiryHref }}
        secondary={{ label: 'Institutional Collaboration', href: '/collaborate' }}
      />
    </>
  )
}
