"use client"

import { useState } from "react"

export function BuyerForm() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ fname?: boolean; email?: boolean }>({})

  const handleSubmit = () => {
    const fname = (document.getElementById('b-fname') as HTMLInputElement)?.value
    const email = (document.getElementById('b-email') as HTMLInputElement)?.value

    const newErrors: { fname?: boolean; email?: boolean } = {}
    
    if (!fname?.trim()) {
      newErrors.fname = true
    }
    if (!email?.includes('@')) {
      newErrors.email = true
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // TODO: Connect to form backend
    setSubmitted(true)
  }

  const clearError = (field: 'fname' | 'email') => {
    setErrors(prev => ({ ...prev, [field]: false }))
  }

  return (
    <section className="bg-navy py-[clamp(72px,10vw,112px)]" id="buyer" aria-label="Buyer lead magnet">
      <div className="max-w-[520px] mx-auto px-[clamp(20px,5vw,28px)]">
        <div className="flex flex-col gap-9">
          <div className="reveal">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-gold-2 mb-3.5">
              <span className="w-5 h-[1.5px] bg-gold flex-shrink-0" aria-hidden="true" />
              Free Buyer&apos;s Guide
            </p>
            <h2 className="text-[clamp(1.75rem,5.5vw,2.25rem)] font-bold leading-[1.18] text-white tracking-[-0.02em]">
              Find Your Perfect<br/>Gulf Coast Home
            </h2>
            <p className="text-[15px] font-normal leading-[1.7] text-white/[0.62] mt-3">
              Get my free 20-page Gulf Coast Buyer&apos;s Guide — insider tips on neighborhoods, timing the market, making competitive offers, and avoiding costly mistakes.
            </p>
            <div className="flex flex-col gap-2.5 mt-5">
              <div className="flex items-start gap-3 text-[13.5px] font-normal leading-[1.5] text-white/70">
                <div className="w-[18px] h-[18px] rounded-full bg-gold/[0.18] border-[1.5px] border-gold/40 flex items-center justify-center flex-shrink-0 mt-px">
                  <div className="w-[5px] h-[5px] rounded-full bg-gold-2" />
                </div>
                Neighborhood-by-neighborhood breakdown: Sarasota, St. Pete &amp; Tampa
              </div>
              <div className="flex items-start gap-3 text-[13.5px] font-normal leading-[1.5] text-white/70">
                <div className="w-[18px] h-[18px] rounded-full bg-gold/[0.18] border-[1.5px] border-gold/40 flex items-center justify-center flex-shrink-0 mt-px">
                  <div className="w-[5px] h-[5px] rounded-full bg-gold-2" />
                </div>
                Step-by-step buying timeline so nothing catches you off guard
              </div>
              <div className="flex items-start gap-3 text-[13.5px] font-normal leading-[1.5] text-white/70">
                <div className="w-[18px] h-[18px] rounded-full bg-gold/[0.18] border-[1.5px] border-gold/40 flex items-center justify-center flex-shrink-0 mt-px">
                  <div className="w-[5px] h-[5px] rounded-full bg-gold-2" />
                </div>
                My personal vendor list: inspectors, lenders &amp; attorneys I trust
              </div>
            </div>
          </div>

          {!submitted ? (
            <div id="buyer-form-wrap" className="reveal d2">
              <form className="bg-white/[0.05] border-[1.5px] border-white/10 rounded-3xl p-[clamp(22px,5vw,32px)] flex flex-col gap-3.5" aria-label="Buyer inquiry form" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-3 max-[360px]:grid-cols-1">
                  <div className="flex flex-col">
                    <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/50 mb-1.5" htmlFor="b-fname">First name</label>
                    <input 
                      className={`w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-white/[0.07] border-[1.5px] text-white placeholder:text-white/[0.28] outline-none transition-all focus:border-gold focus:bg-white/[0.11] focus:shadow-[0_0_0_3px_rgba(196,154,60,.15)] ${errors.fname ? 'border-[#C84B3A]' : 'border-white/[0.12]'}`}
                      id="b-fname" 
                      type="text" 
                      placeholder="First" 
                      required 
                      autoComplete="given-name"
                      onChange={() => clearError('fname')}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/50 mb-1.5" htmlFor="b-lname">Last name</label>
                    <input 
                      className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-white/[0.07] border-[1.5px] border-white/[0.12] text-white placeholder:text-white/[0.28] outline-none transition-all focus:border-gold focus:bg-white/[0.11] focus:shadow-[0_0_0_3px_rgba(196,154,60,.15)]"
                      id="b-lname" 
                      type="text" 
                      placeholder="Last" 
                      autoComplete="family-name"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/50 mb-1.5" htmlFor="b-email">Email address</label>
                  <input 
                    className={`w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-white/[0.07] border-[1.5px] text-white placeholder:text-white/[0.28] outline-none transition-all focus:border-gold focus:bg-white/[0.11] focus:shadow-[0_0_0_3px_rgba(196,154,60,.15)] ${errors.email ? 'border-[#C84B3A]' : 'border-white/[0.12]'}`}
                    id="b-email" 
                    type="email" 
                    placeholder="you@email.com" 
                    required 
                    autoComplete="email"
                    onChange={() => clearError('email')}
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/50 mb-1.5" htmlFor="b-phone">Phone number</label>
                  <input 
                    className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-white/[0.07] border-[1.5px] border-white/[0.12] text-white placeholder:text-white/[0.28] outline-none transition-all focus:border-gold focus:bg-white/[0.11] focus:shadow-[0_0_0_3px_rgba(196,154,60,.15)]"
                    id="b-phone" 
                    type="tel" 
                    placeholder="(941) 555-0100" 
                    autoComplete="tel"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/50 mb-1.5" htmlFor="b-budget">Budget range</label>
                  <select 
                    className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-white/[0.07] border-[1.5px] border-white/[0.12] text-white outline-none transition-all focus:border-gold focus:bg-white/[0.11] focus:shadow-[0_0_0_3px_rgba(196,154,60,.15)] cursor-pointer appearance-none pr-10"
                    id="b-budget"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(255,255,255,.4)' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 14px center'
                    }}
                  >
                    <option value="" disabled selected className="bg-navy-2 text-white">Select a range…</option>
                    <option className="bg-navy-2 text-white">Under $400,000</option>
                    <option className="bg-navy-2 text-white">$400,000 – $600,000</option>
                    <option className="bg-navy-2 text-white">$600,000 – $1,000,000</option>
                    <option className="bg-navy-2 text-white">$1,000,000 – $2,000,000</option>
                    <option className="bg-navy-2 text-white">$2,000,000+</option>
                  </select>
                </div>
                <div className="flex flex-col">
                  <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/50 mb-1.5" htmlFor="b-timeline">Timeline to buy</label>
                  <select 
                    className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-white/[0.07] border-[1.5px] border-white/[0.12] text-white outline-none transition-all focus:border-gold focus:bg-white/[0.11] focus:shadow-[0_0_0_3px_rgba(196,154,60,.15)] cursor-pointer appearance-none pr-10"
                    id="b-timeline"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(255,255,255,.4)' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 14px center'
                    }}
                  >
                    <option value="" disabled selected className="bg-navy-2 text-white">Select timeline…</option>
                    <option className="bg-navy-2 text-white">ASAP / Under 60 days</option>
                    <option className="bg-navy-2 text-white">3–6 months</option>
                    <option className="bg-navy-2 text-white">6–12 months</option>
                    <option className="bg-navy-2 text-white">Just exploring</option>
                  </select>
                </div>
                <button 
                  type="button" 
                  className="w-full flex items-center justify-center gap-1.5 text-[14px] font-semibold tracking-[0.04em] py-3.5 px-5 rounded-lg bg-gold text-white transition-all hover:bg-gold-2 hover:shadow-[0_8px_24px_rgba(196,154,60,.35)] hover:-translate-y-px active:scale-[0.97]"
                  onClick={handleSubmit}
                >
                  Send Me the Free Guide →
                </button>
                <p className="text-[11px] font-normal text-center leading-[1.5] text-white/30 mt-1">
                  No spam. I&apos;ll follow up personally within 24 hours.
                </p>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 px-2">
              <div className="w-[52px] h-[52px] rounded-full bg-gold/[0.15] text-gold-2 flex items-center justify-center mx-auto mb-3.5 text-[1.3rem]">
                ✓
              </div>
              <h3 className="text-[1.2rem] font-bold tracking-[-0.01em] text-white mb-1.5">
                You&apos;re all set!
              </h3>
              <p className="text-[13px] font-normal leading-[1.6] text-white/55">
                Your Buyer&apos;s Guide is on its way.<br/>I&apos;ll follow up personally within 24 hours.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
