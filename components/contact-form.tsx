'use client'

import { focusResult } from '@/lib/focus-result'
import { useState, FormEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader2 } from 'lucide-react'
import { SiteIcon } from '@/components/ui/icon'
import { Reveal } from '@/components/ui/reveal'
import { submitForm } from '@/lib/forms'
import { PHONE_DISPLAY, PHONE_HREF, EMAIL } from '@/lib/company'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

type Fields = {
  name: string
  email: string
  phone: string
  address: string
  serviceType: string
  description: string
}

const INITIAL_FIELDS: Fields = {
  name: '',
  email: '',
  phone: '',
  address: '',
  serviceType: '',
  description: '',
}

const SERVICES = [
  'Roof Replacement',
  'Storm Damage Repair',
  'Free Drone Inspection',
  'Insurance Claim Help',
  'Financing Inquiry',
  'Commercial Roofing',
  'General Question',
]

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [fields, setFields] = useState<Fields>(INITIAL_FIELDS)
  const [selectedService, setSelectedService] = useState('')

  function update(key: keyof Fields, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setFormState('submitting')
    const ok = await submitForm({
      subject: `New Contact - ${selectedService || 'General Inquiry'} | Peak Roofing Co`,
      ...fields,
      service: selectedService,
    })
    setFormState(ok ? 'success' : 'error')
  }

  return (
    <section id="contact" data-hide-action-bar className="py-16 sm:py-20 lg:py-28 bg-sky-pale text-forest-950">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <Reveal className="max-w-xl mb-10 lg:mb-16">
          <h2 className="font-display text-4xl lg:text-[3.25rem] font-bold leading-[1.12]">
            Get it looked at
          </h2>
          <p className="mt-4  text-lg leading-relaxed">
            Tell us what’s going on with your roof. Someone from our Springfield office will call you back within 2 business hours.
          </p>
        </Reveal>

        {formState === 'success' ? (
          <div className="max-w-lg mx-auto text-center py-16 animate-scale-in" role="status">
            <SiteIcon name="check" size={88} className="mx-auto mb-5" />
            <h3 ref={focusResult} tabIndex={-1} className="scroll-mt-60 outline-none font-display text-3xl font-bold mb-3">Your request would be with us now.</h3>
            <p className=" text-lg leading-relaxed mb-4">
              This is a demo, so nothing was sent. On a working site, someone from the office would call you within 2 business hours.
            </p>
            <p className="text-base">
              For urgent matters, call{' '}
              <a href={PHONE_HREF} className="font-bold underline">
                {PHONE_DISPLAY}
              </a>
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_380px] gap-8 lg:gap-14 items-start">

            {/* Form */}
            <Reveal
              as="form"
              onSubmit={handleSubmit}
              className="rounded-md bg-white p-5 sm:p-8 lg:p-10 space-y-6"
            >
              {/* Name / Phone row */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="cf-name" className="text-base font-bold text-forest-950">
                    Name
                  </Label>
                  <Input
                    id="cf-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={fields.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Jane Smith"
                    className="border-forest-950/50 bg-white text-base text-forest-950 placeholder:text-slate-500 focus-visible:border-forest-950 focus-visible:ring-forest-950 focus-visible:ring-offset-0 md:text-base rounded-md min-h-[52px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cf-phone" className="text-base font-bold text-forest-950">
                    Phone
                  </Label>
                  <Input
                    id="cf-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    value={fields.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="(555) 000-0000"
                    className="border-forest-950/50 bg-white text-base text-forest-950 placeholder:text-slate-500 focus-visible:border-forest-950 focus-visible:ring-forest-950 focus-visible:ring-offset-0 md:text-base rounded-md min-h-[52px]"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="cf-email" className="text-base font-bold text-forest-950">
                  Email
                </Label>
                <Input
                  id="cf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={fields.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="jane@example.com"
                  className="border-forest-950/50 bg-white text-base text-forest-950 placeholder:text-slate-500 focus-visible:border-forest-950 focus-visible:ring-forest-950 focus-visible:ring-offset-0 md:text-base rounded-md min-h-[52px]"
                />
              </div>

              {/* Property address */}
              <div className="space-y-2">
                <Label htmlFor="cf-address" className="text-base font-bold text-forest-950">
                  Property address <span className="font-normal">(optional)</span>
                </Label>
                <Input
                  id="cf-address"
                  name="address"
                  autoComplete="street-address"
                  value={fields.address}
                  onChange={(e) => update('address', e.target.value)}
                  placeholder="123 Main St, Springfield, IL 62701"
                  className="border-forest-950/50 bg-white text-base text-forest-950 placeholder:text-slate-500 focus-visible:border-forest-950 focus-visible:ring-forest-950 focus-visible:ring-offset-0 md:text-base rounded-md min-h-[52px]"
                />
              </div>

              {/* Service selector */}
              <div className="space-y-2">
                <Label id="cf-service-label" className="text-base font-bold text-forest-950">
                  What do you need?
                </Label>
                <div className="flex flex-wrap gap-2" role="group" aria-labelledby="cf-service-label">
                  {SERVICES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={selectedService === s}
                      onClick={() => setSelectedService(s === selectedService ? '' : s)}
                      className={`min-h-[44px] rounded-md border px-3.5 font-semibold ${
                        selectedService === s ? 'border-forest-950 bg-forest-950 text-white' : 'border-forest-950/50 hover:border-forest-950 hover:bg-sky-pale/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="cf-desc" className="text-base font-bold text-forest-950">
                  Tell us more <span className="font-normal">(optional)</span>
                </Label>
                <Textarea
                  id="cf-desc"
                  name="description"
                  rows={4}
                  value={fields.description}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder="Roof age, any leaks or visible damage, whether there’s an insurance claim, how soon you need us…"
                  className="border-forest-950/50 bg-white text-base text-forest-950 placeholder:text-slate-500 focus-visible:border-forest-950 focus-visible:ring-forest-950 focus-visible:ring-offset-0 md:text-base rounded-md resize-none"
                />
              </div>

              {formState === 'error' && (
                <p className="border-2 border-red-800 rounded-md px-4 py-3 text-red-800" role="alert">
                  Submission failed. Please call us at{' '}
                  <a href={PHONE_HREF} className="underline font-medium">{PHONE_DISPLAY}</a>.
                </p>
              )}

              <button
                type="submit"
                disabled={formState === 'submitting'}
                aria-live="polite"
                className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-md bg-gold-500 text-lg font-bold text-forest-950 hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {formState === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Sending your request
                  </>
                ) : (
                  'Send request'
                )}
              </button>

              <p className="text-[15px] leading-relaxed">
                By sending this you agree that Peak Roofing Co may call or email you about this request. We don’t share your details.
              </p>
            </Reveal>

            {/* Sidebar */}
            <Reveal delay={120} className="space-y-6">

              {/* Contact info */}
              <div>
                <h3 className="mb-5 font-display text-2xl leading-tight">Or call, write or stop by</h3>
                <ul className="space-y-4">
                  <li className="border-t border-forest-950/25 pt-4">
                    <div>
                      <a href={PHONE_HREF} className="font-bold hover:underline">
                        {PHONE_DISPLAY}
                      </a>
                      <p className="text-base mt-0.5">24/7 Storm Emergency Line</p>
                    </div>
                  </li>
                  <li className="border-t border-forest-950/25 pt-4">
                    <div>
                      <a href={`mailto:${EMAIL}`} className="font-bold hover:underline break-all">
                        {EMAIL}
                      </a>
                      <p className="text-base mt-0.5">Replies within 1 business day</p>
                    </div>
                  </li>
                  <li className="border-t border-forest-950/25 pt-4">
                    <div>
                      <p className="font-bold">123 Industrial Blvd</p>
                      <p className="text-base mt-0.5">Springfield, IL 62701</p>
                    </div>
                  </li>
                  <li className="border-t border-forest-950/25 pt-4">
                    <div>
                      <p className="font-bold">Office Hours</p>
                      <p className="text-base mt-0.5">Mon–Fri: 7am–6pm</p>
                      <p className="text-base">Saturday: 8am–2pm</p>
                      <p className="mt-1 font-bold">Storm line answered 24/7</p>
                    </div>
                  </li>
                </ul>
              </div>

              
            </Reveal>
          </div>
        )}
      </div>
    </section>
  )
}
