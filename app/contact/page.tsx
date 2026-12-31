import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Jnana Patha — enquire about technology training, academic programmes, workshops, institutional collaboration, Sky Watch or anything else.',
}

const typeGuide = [
  { type: 'Technology Training', hint: 'Data Analytics, Python, AI & ML, Generative AI, Web Development.' },
  { type: 'Academic Programs', hint: 'KCET, NEET, Physics, Mathematics and Foundation Learning.' },
  { type: 'Workshops', hint: 'Attending a workshop, or planning one for your group.' },
  { type: 'Institutional Collaboration', hint: 'Colleges, schools, forums and academic partners.' },
  { type: 'Sky Watch', hint: 'Questions about the event, participation or future evenings.' },
  { type: 'General Inquiry', hint: 'Anything else you would like to ask.' },
]

type ContactPageProps = {
  searchParams: Promise<{ type?: string | string[] }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams
  const typeParam = Array.isArray(params.type) ? params.type[0] : params.type

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s start a conversation"
        intro="Whether you are a student, a parent, an educator or an institution — send us a note and we will get back to you."
        crumbs={[{ label: 'Contact' }]}
        tone="beige"
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <Reveal>
              <ContactForm defaultType={typeParam} />
            </Reveal>

            <Reveal delay={120}>
              <aside className="flex flex-col gap-8">
                <div className="border border-border bg-card p-7">
                  <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary">
                    Choosing an enquiry type
                  </h2>
                  <dl className="mt-5 flex flex-col gap-4">
                    {typeGuide.map((item) => (
                      <div key={item.type}>
                        <dt className="text-sm font-medium text-foreground">{item.type}</dt>
                        <dd className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                          {item.hint}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="border border-border bg-secondary/60 p-7">
                  <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-primary">
                    Write to us directly
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    Prefer email? Reach the team at{' '}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-medium text-primary underline underline-offset-4"
                    >
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                  <p className="mt-5 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
                    The enquiry form on this page validates your details in the browser. Delivery
                    to the Jnana Patha inbox will be enabled shortly — until then, please use the
                    email address above.
                  </p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
