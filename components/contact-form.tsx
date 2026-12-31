'use client'

import { useRef, useState } from 'react'
import { CheckCircle2, ChevronDown } from 'lucide-react'
import { enquiryTypes } from '@/lib/site'
import { cn } from '@/lib/utils'

type Fields = {
  fullName: string
  email: string
  institution: string
  enquiryType: string
  message: string
}

type FieldErrors = Partial<Record<keyof Fields, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(fields: Fields): FieldErrors {
  const errors: FieldErrors = {}

  if (fields.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.'
  }
  if (!emailPattern.test(fields.email.trim())) {
    errors.email = 'Please enter a valid email address, such as name@example.com.'
  }
  if (!fields.enquiryType) {
    errors.enquiryType = 'Please select an enquiry type.'
  } else if (!(enquiryTypes as readonly string[]).includes(fields.enquiryType)) {
    errors.enquiryType = 'Please choose an enquiry type from the list.'
  }
  if (fields.message.trim().length < 10) {
    errors.message = 'Please share a few more details — at least 10 characters.'
  }

  return errors
}

const fieldBase =
  'w-full rounded-sm border bg-card px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card'

type ContactFormProps = {
  defaultType?: string
}

export function ContactForm({ defaultType }: ContactFormProps) {
  const initialType =
    defaultType && (enquiryTypes as readonly string[]).includes(defaultType) ? defaultType : ''

  const [fields, setFields] = useState<Fields>({
    fullName: '',
    email: '',
    institution: '',
    enquiryType: initialType,
    message: '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const updateField = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(fields)
    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      const element = formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)
      element?.focus()
      return
    }

    setSubmitted(true)
  }

  const errorCount = Object.keys(errors).length

  if (submitted) {
    const firstName = fields.fullName.trim().split(/\s+/)[0]
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-border bg-card p-7 sm:p-9"
      >
        <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden="true" />
        <h2 className="mt-5 text-balance font-serif text-3xl font-normal leading-snug text-foreground">
          Thank you, {firstName}.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Your enquiry is complete and has passed validation. Please note that this website&apos;s
          enquiry form is not yet connected to a delivery service, so your message has{' '}
          <strong className="font-medium text-foreground">not been sent</strong> to Jnana Patha.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Once enquiry delivery is connected, submissions will reach the team directly. Until then,
          you can write to{' '}
          <a
            href="mailto:hello@jnanapatha.in"
            className="font-medium text-primary underline underline-offset-4"
          >
            hello@jnanapatha.in
          </a>{' '}
          with the same details.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex h-11 items-center rounded-sm border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Review my enquiry
          </button>
          <button
            type="button"
            onClick={() => {
              setFields({
                fullName: '',
                email: '',
                institution: '',
                enquiryType: '',
                message: '',
              })
              setErrors({})
              setSubmitted(false)
            }}
            className="inline-flex h-11 items-center rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start a new enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-label="Enquiry form"
      className="border border-border bg-card p-6 sm:p-8"
    >
      {errorCount > 0 && (
        <div
          role="alert"
          className="mb-6 border-l-2 border-destructive bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          Please review {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`}{' '}
          below before submitting.
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-foreground">
            Full Name <span className="text-primary">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fields.fullName}
            onChange={(event) => updateField('fullName', event.target.value)}
            aria-invalid={errors.fullName ? 'true' : undefined}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            placeholder="Your full name"
            className={cn(
              fieldBase,
              'mt-2 h-11',
              errors.fullName ? 'border-destructive' : 'border-input',
            )}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-2 text-xs text-destructive">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground">
            Email Address <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={fields.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="name@example.com"
            className={cn(
              fieldBase,
              'mt-2 h-11',
              errors.email ? 'border-destructive' : 'border-input',
            )}
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="institution" className="block text-sm font-medium text-foreground">
            Institution / Organization{' '}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="institution"
            name="institution"
            type="text"
            autoComplete="organization"
            value={fields.institution}
            onChange={(event) => updateField('institution', event.target.value)}
            placeholder="College, school or organisation"
            className={cn(fieldBase, 'mt-2 h-11 border-input')}
          />
        </div>

        <div>
          <label htmlFor="enquiryType" className="block text-sm font-medium text-foreground">
            Enquiry Type <span className="text-primary">*</span>
          </label>
          <div className="relative mt-2">
            <select
              id="enquiryType"
              name="enquiryType"
              required
              value={fields.enquiryType}
              onChange={(event) => updateField('enquiryType', event.target.value)}
              aria-invalid={errors.enquiryType ? 'true' : undefined}
              aria-describedby={errors.enquiryType ? 'enquiryType-error' : undefined}
              className={cn(
                fieldBase,
                'h-11 appearance-none pr-10',
                fields.enquiryType ? 'text-foreground' : 'text-muted-foreground/80',
                errors.enquiryType ? 'border-destructive' : 'border-input',
              )}
            >
              <option value="" disabled>
                Select an enquiry type
              </option>
              {enquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          {errors.enquiryType && (
            <p id="enquiryType-error" className="mt-2 text-xs text-destructive">
              {errors.enquiryType}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="block text-sm font-medium text-foreground">
          Message <span className="text-primary">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          value={fields.message}
          onChange={(event) => updateField('message', event.target.value)}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'message-error' : 'message-hint'}
          placeholder="Tell us about your interest, your institution or the programme you have in mind."
          className={cn(
            fieldBase,
            'mt-2 resize-y py-3 leading-relaxed',
            errors.message ? 'border-destructive' : 'border-input',
          )}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-xs text-destructive">
            {errors.message}
          </p>
        ) : (
          <p id="message-hint" className="mt-2 text-xs text-muted-foreground">
            A few sentences about what you are looking for will help us respond well.
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Fields marked <span className="text-primary">*</span> are required.
        </p>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          Submit Enquiry
        </button>
      </div>
    </form>
  )
}
