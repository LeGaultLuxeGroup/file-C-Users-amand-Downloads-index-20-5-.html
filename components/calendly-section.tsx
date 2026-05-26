"use client"

import { useEffect, useRef } from "react"
import Script from "next/script"

export function CalendlySection() {
  const widgetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize Calendly widget when script loads
    const initWidget = () => {
      if (typeof window !== 'undefined' && (window as unknown as { Calendly?: { initInlineWidget: (config: { url: string; parentElement: HTMLElement | null }) => void } }).Calendly && widgetRef.current) {
        (window as unknown as { Calendly: { initInlineWidget: (config: { url: string; parentElement: HTMLElement | null }) => void } }).Calendly.initInlineWidget({
          url: 'https://calendly.com/amanda-legaultluxegroup/30min',
          parentElement: widgetRef.current
        })
      }
    }

    // Try to initialize immediately if Calendly is already loaded
    initWidget()

    // Also set up an event listener for when the script loads
    window.addEventListener('load', initWidget)
    return () => window.removeEventListener('load', initWidget)
  }, [])

  return (
    <>
      <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
      <Script 
        src="https://assets.calendly.com/assets/external/widget.js" 
        strategy="lazyOnload"
        onLoad={() => {
          if ((window as unknown as { Calendly?: { initInlineWidget: (config: { url: string; parentElement: HTMLElement | null }) => void } }).Calendly && widgetRef.current) {
            (window as unknown as { Calendly: { initInlineWidget: (config: { url: string; parentElement: HTMLElement | null }) => void } }).Calendly.initInlineWidget({
              url: 'https://calendly.com/amanda-legaultluxegroup/30min',
              parentElement: widgetRef.current
            })
          }
        }}
      />
      
      <section className="bg-navy py-[clamp(72px,10vw,112px)]" id="book" aria-label="Book a consultation">
        <div className="max-w-[520px] mx-auto px-[clamp(20px,5vw,28px)]">
          <div className="reveal">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-gold-2 mb-3.5">
              <span className="w-5 h-[1.5px] bg-gold flex-shrink-0" aria-hidden="true" />
              Book a Consultation
            </p>
            <h2 className="text-[clamp(1.75rem,5.5vw,2.25rem)] font-bold leading-[1.18] text-white tracking-[-0.02em]">
              Let&apos;s Talk —<br/>On Your Schedule
            </h2>
            <p className="text-[15px] font-normal leading-[1.7] text-white/[0.62] mt-3">
              15-minute calls, 30-minute strategy sessions, or in-person showings. Pick the time that works for you.
            </p>
          </div>

          {/* Calendly Widget */}
          <div 
            ref={widgetRef}
            className="rounded-3xl overflow-hidden border border-white/10 bg-white min-h-[660px] mt-7 reveal d1"
          />
        </div>
      </section>
    </>
  )
}
