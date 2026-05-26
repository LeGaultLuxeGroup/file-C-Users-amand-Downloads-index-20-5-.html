"use client"

import { useState } from "react"

export function SellerForm() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ fname?: boolean; email?: boolean }>({})

  const handleSubmit = () => {
    const fname = (document.getElementById('s-fname') as HTMLInputElement)?.value
    const email = (document.getElementById('s-email') as HTMLInputElement)?.value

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
    <section className="bg-cream py-[clamp(72px,10vw,112px)]" id="seller" aria-label="Seller lead magnet">
      <div className="max-w-[520px] mx-auto px-[clamp(20px,5vw,28px)]">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-gold mb-3.5">
            <span className="w-5 h-[1.5px] bg-gold flex-shrink-0" aria-hidden="true" />
            Free Home Valuation
          </p>
          <h2 className="text-[clamp(1.75rem,5.5vw,2.25rem)] font-bold leading-[1.18] text-navy tracking-[-0.02em]">
            What Is Your Home<br/>Worth Right Now?
          </h2>
          <p className="text-[15px] font-normal leading-[1.7] text-text-body mt-3">
            In today&apos;s shifting market, pricing strategy is everything. I&apos;ll prepare a custom Comparative Market Analysis — not an algorithm, a real one — within 24 hours.
          </p>
        </div>

        <div className="flex flex-col gap-8 mt-7">
          {/* Value Props */}
          <div className="flex flex-col gap-3.5 reveal d1">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-[10px] bg-gold/[0.08] border border-gold/20 flex items-center justify-center flex-shrink-0 text-gold">
                <svg className="w-[18px] h-[18px] stroke-current fill-none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              <div>
                <p className="text-[13.5px] font-semibold text-navy mb-0.5">Hyperlocal Data</p>
                <p className="text-[12.5px] font-normal text-text-muted leading-[1.5]">Your exact street, not just your zip code</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-[10px] bg-gold/[0.08] border border-gold/20 flex items-center justify-center flex-shrink-0 text-gold">
                <svg className="w-[18px] h-[18px] stroke-current fill-none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <line x1="18" y1="20" x2="18" y2="10"/>
                  <line x1="12" y1="20" x2="12" y2="4"/>
                  <line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
              </div>
              <div>
                <p className="text-[13.5px] font-semibold text-navy mb-0.5">Pricing Strategy</p>
                <p className="text-[12.5px] font-normal text-text-muted leading-[1.5]">Days-on-market projections &amp; timing advice</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-[10px] bg-gold/[0.08] border border-gold/20 flex items-center justify-center flex-shrink-0 text-gold">
                <svg className="w-[18px] h-[18px] stroke-current fill-none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <polyline points="20 12 20 22 4 22 4 12"/>
                  <rect x="2" y="7" width="20" height="5"/>
                  <path d="M12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/>
                </svg>
              </div>
              <div>
                <p className="text-[13.5px] font-semibold text-navy mb-0.5">100% Free</p>
                <p className="text-[12.5px] font-normal text-text-muted leading-[1.5]">No obligation, no pressure — ever</p>
              </div>
            </div>
          </div>

          {!submitted ? (
            <div id="seller-form-wrap" className="reveal d2">
              <form className="bg-white border-[1.5px] border-cream-3 rounded-3xl p-[clamp(22px,5vw,32px)] flex flex-col gap-3.5 shadow-[0_2px_12px_rgba(15,31,61,.07),0_8px_32px_rgba(15,31,61,.05)]" aria-label="Seller inquiry form" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-3 max-[360px]:grid-cols-1">
                  <div className="flex flex-col">
                    <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-text-muted mb-1.5" htmlFor="s-fname">First name</label>
                    <input 
                      className={`w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-cream border-[1.5px] text-navy placeholder:text-text-soft outline-none transition-all focus:border-navy focus:bg-white focus:shadow-[0_0_0_3px_rgba(15,31,61,.08)] ${errors.fname ? 'border-[#C84B3A]' : 'border-cream-3'}`}
                      id="s-fname" 
                      type="text" 
                      placeholder="First" 
                      required 
                      autoComplete="given-name"
                      onChange={() => clearError('fname')}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-text-muted mb-1.5" htmlFor="s-lname">Last name</label>
                    <input 
                      className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-cream border-[1.5px] border-cream-3 text-navy placeholder:text-text-soft outline-none transition-all focus:border-navy focus:bg-white focus:shadow-[0_0_0_3px_rgba(15,31,61,.08)]"
                      id="s-lname" 
                      type="text" 
                      placeholder="Last" 
                      autoComplete="family-name"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-text-muted mb-1.5" htmlFor="s-email">Email address</label>
                  <input 
                    className={`w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-cream border-[1.5px] text-navy placeholder:text-text-soft outline-none transition-all focus:border-navy focus:bg-white focus:shadow-[0_0_0_3px_rgba(15,31,61,.08)] ${errors.email ? 'border-[#C84B3A]' : 'border-cream-3'}`}
                    id="s-email" 
                    type="email" 
                    placeholder="you@email.com" 
                    required 
                    autoComplete="email"
                    onChange={() => clearError('email')}
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-text-muted mb-1.5" htmlFor="s-phone">Phone number</label>
                  <input 
                    className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-cream border-[1.5px] border-cream-3 text-navy placeholder:text-text-soft outline-none transition-all focus:border-navy focus:bg-white focus:shadow-[0_0_0_3px_rgba(15,31,61,.08)]"
                    id="s-phone" 
                    type="tel" 
                    placeholder="(941) 555-0100" 
                    autoComplete="tel"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-text-muted mb-1.5" htmlFor="s-address">Property address</label>
                  <input 
                    className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-cream border-[1.5px] border-cream-3 text-navy placeholder:text-text-soft outline-none transition-all focus:border-navy focus:bg-white focus:shadow-[0_0_0_3px_rgba(15,31,61,.08)]"
                    id="s-address" 
                    type="text" 
                    placeholder="123 Main St, Sarasota, FL" 
                    autoComplete="street-address"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 max-[360px]:grid-cols-1">
                  <div className="flex flex-col">
                    <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-text-muted mb-1.5" htmlFor="s-beds">Bedrooms</label>
                    <select 
                      className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-cream border-[1.5px] border-cream-3 text-navy outline-none transition-all focus:border-navy focus:bg-white focus:shadow-[0_0_0_3px_rgba(15,31,61,.08)] cursor-pointer appearance-none pr-10"
                      id="s-beds"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%237A849A' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 14px center'
                      }}
                    >
                      <option value="" disabled selected>Beds</option>
                      <option>1</option>
                      <option>2</option>
                      <option>3</option>
                      <option>4</option>
                      <option>5+</option>
                    </select>
                  </div>
                  <div className="flex flex-col">
                    <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-text-muted mb-1.5" htmlFor="s-baths">Bathrooms</label>
                    <select 
                      className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-cream border-[1.5px] border-cream-3 text-navy outline-none transition-all focus:border-navy focus:bg-white focus:shadow-[0_0_0_3px_rgba(15,31,61,.08)] cursor-pointer appearance-none pr-10"
                      id="s-baths"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%237A849A' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 14px center'
                      }}
                    >
                      <option value="" disabled selected>Baths</option>
                      <option>1</option>
                      <option>2</option>
                      <option>3</option>
                      <option>4</option>
                      <option>5+</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col">
                  <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-text-muted mb-1.5" htmlFor="s-timeline">Thinking about selling…</label>
                  <select 
                    className="w-full text-[14px] font-normal py-3 px-3.5 rounded-lg bg-cream border-[1.5px] border-cream-3 text-navy outline-none transition-all focus:border-navy focus:bg-white focus:shadow-[0_0_0_3px_rgba(15,31,61,.08)] cursor-pointer appearance-none pr-10"
                    id="s-timeline"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%237A849A' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 14px center'
                    }}
                  >
                    <option value="" disabled selected>Select timeline…</option>
                    <option>Within 3 months</option>
                    <option>3–6 months</option>
                    <option>6–12 months</option>
                    <option>Just curious about value</option>
                  </select>
                </div>
                <button 
                  type="button" 
                  className="w-full flex items-center justify-center gap-1.5 text-[14px] font-semibold tracking-[0.04em] py-3.5 px-5 rounded-lg bg-navy text-white transition-all hover:bg-navy-3 hover:shadow-[0_8px_24px_rgba(15,31,61,.28)] hover:-translate-y-px active:scale-[0.97]"
                  onClick={handleSubmit}
                >
                  Get My Free Valuation →
                </button>
                <p className="text-[11px] font-normal text-center leading-[1.5] text-text-soft mt-1">
                  I&apos;ll review your home personally and follow up within 24 hours.
                </p>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 px-2">
              <div className="w-[52px] h-[52px] rounded-full bg-[#2E7D4A]/[0.15] text-[#4CAF72] flex items-center justify-center mx-auto mb-3.5 text-[1.3rem]">
                ✓
              </div>
              <h3 className="text-[1.2rem] font-bold tracking-[-0.01em] text-navy mb-1.5">
                Request received!
              </h3>
              <p className="text-[13px] font-normal leading-[1.6] text-text-muted">
                I&apos;ll prepare your custom CMA and reach out within 24 hours.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
