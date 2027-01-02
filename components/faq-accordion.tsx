'use client'

import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

interface FaqItem {
  q: string
  a: string
}

interface FaqAccordionProps {
  items: FaqItem[]
  outputSchema?: boolean
  schemaPageName?: string
  /** The level under the page's nearest heading. */
  level?: 2 | 3
}

export default function FaqAccordion({ items, outputSchema = false, schemaPageName = 'Page', level = 3 }: FaqAccordionProps) {
  const Heading = level === 2 ? 'h2' : 'h3'
  const [open, setOpen] = useState<number | null>(null)
  const idPrefix = `faq${useId().replace(/:/g, '')}`

  const schema = outputSchema
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        name: schemaPageName,
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      }
    : null

  return (
    <>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      <div className="border-t-2 border-current">
        {items.map((item, i) => {
          const isOpen = open === i
          const panelId = `${idPrefix}-panel-${i}`
          const buttonId = `${idPrefix}-button-${i}`
          return (
            <div
              key={i}
              className="border-b border-current"
            >
              <Heading>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left decoration-gold-500 decoration-[3px] underline-offset-[6px] hover:underline"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="font-display text-lg leading-snug lg:text-xl">{item.q}</span>
                  <Plus className={`h-6 w-6 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </Heading>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className={`min-h-0 overflow-hidden ${isOpen ? '' : 'invisible'}`}>
                  <p className="max-w-[62ch] pb-6 text-[17px] leading-relaxed">{item.a}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
