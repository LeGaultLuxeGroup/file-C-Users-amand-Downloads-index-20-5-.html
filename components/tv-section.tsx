"use client"

import { useState } from "react"
import Link from "next/link"

export function TVSection() {
  const [playing, setPlaying] = useState(false)

  return (
    <section className="bg-cream-2 py-[clamp(72px,10vw,112px)]" id="tv" aria-label="American Dream TV">
      <div className="max-w-[520px] mx-auto px-[clamp(20px,5vw,28px)]">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-gold mb-3.5">
            <span className="w-5 h-[1.5px] bg-gold flex-shrink-0" aria-hidden="true" />
            As Seen On
          </p>
          <h2 className="text-[clamp(1.75rem,5.5vw,2.25rem)] font-bold leading-[1.18] text-navy tracking-[-0.02em]">
            American Dream<br/>TV Host
          </h2>
          <p className="text-[15px] font-normal leading-[1.7] text-text-body mt-3">
            Amanda hosts on American Dream TV — the nation&apos;s premier real estate lifestyle show — bringing Gulf Coast properties and stories to a national audience.
          </p>
        </div>

        {/* TV Card */}
        <div className="bg-navy rounded-3xl overflow-hidden relative mt-7 reveal d1">
          {/* Subtle gradient accent */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 70% 60% at 90% 50%, rgba(196,154,60,.12) 0%, transparent 70%)'
            }}
          />
          
          <div className="p-[clamp(28px,6vw,40px)_clamp(22px,5vw,32px)] flex flex-col gap-4 relative">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase text-gold-2">
              <span className="w-4 h-[1.5px] bg-gold" />
              Watch the Show
            </p>
            <h3 className="text-[clamp(1.4rem,4.5vw,1.85rem)] font-bold tracking-[-0.02em] text-white leading-[1.2]">
              Gulf Coast Living with<br/><span className="text-gold-2">Amanda LeGault</span>
            </h3>
            <p className="text-[14px] font-normal leading-[1.7] text-white/[0.65]">
              From waterfront estates to hidden-gem neighborhoods, Amanda takes viewers inside the best of Sarasota, St. Pete, and Tampa Bay — one home at a time.
            </p>

            {/* Video Thumbnail */}
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-black cursor-pointer">
              {!playing ? (
                <>
                  <img 
                    src="https://img.youtube.com/vi/CaCaDltBhrQ/hqdefault.jpg"
                    alt="Amanda LeGault on American Dream TV"
                    className="w-full h-full object-cover block"
                  />
                  <div 
                    className="absolute inset-0 bg-black/35 flex items-center justify-center transition-colors hover:bg-black/15 cursor-pointer group"
                    onClick={() => setPlaying(true)}
                    role="button"
                    tabIndex={0}
                    aria-label="Play American Dream TV episode"
                    onKeyDown={(e) => e.key === 'Enter' && setPlaying(true)}
                  >
                    <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-gold-2">
                      <svg className="w-[22px] h-[22px] fill-white ml-0.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                </>
              ) : (
                <iframe
                  src="https://www.youtube.com/embed/CaCaDltBhrQ?autoplay=1&rel=0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              )}
            </div>

            {/* YouTube Link */}
            <Link 
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-gold-2 no-underline transition-colors hover:text-gold-3"
              href="https://www.youtube.com/@thesuncoastguideamandalegault" 
              target="_blank" 
              rel="noopener"
            >
              <svg className="w-4 h-4 fill-current flex-shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.8 5 12 5 12 5s-4.8 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.9C6.4 19 12 19 12 19s4.8 0 7-.2c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8zM9.7 14.5V9l5.4 2.8-5.4 2.7z"/>
              </svg>
              Subscribe on YouTube · The Suncoast Guide
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
