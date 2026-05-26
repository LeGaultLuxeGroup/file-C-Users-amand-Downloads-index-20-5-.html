import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-svh min-h-screen pt-[62px] flex flex-col justify-end overflow-hidden bg-navy" aria-label="Hero">
      {/* Background */}
      <div className="absolute inset-0 bg-navy-2">
        {/* Geometric accent */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 60% 30%, rgba(196,154,60,.08) 0%, transparent 70%),
              radial-gradient(ellipse 50% 80% at 10% 80%, rgba(30,52,89,.6) 0%, transparent 60%)
            `
          }}
        />
      </div>

      {/* Large initials placeholder */}
      <div className="absolute inset-0 flex items-center justify-end pr-[clamp(20px,8vw,60px)] pointer-events-none overflow-hidden">
        <span className="text-[clamp(7rem,28vw,18rem)] font-bold tracking-[-0.04em] text-white/[0.04] leading-none select-none">
          AL
        </span>
      </div>

      {/* Overlay gradient */}
      <div 
        className="absolute inset-0" 
        aria-hidden="true"
        style={{
          background: `linear-gradient(
            to top,
            rgba(11,22,44,.95) 0%,
            rgba(11,22,44,.65) 45%,
            rgba(11,22,44,.2) 100%
          )`
        }}
      />

      {/* Content */}
      <div className="relative z-[2] px-[clamp(20px,5vw,28px)] pb-[clamp(52px,10vh,80px)] max-w-[520px] mx-auto w-full animate-fadeUp">
        {/* TV Badge */}
        <div className="inline-flex items-center gap-2 bg-gold/[0.15] border border-gold/[0.35] text-gold-2 text-[11px] font-bold tracking-[0.12em] uppercase py-1.5 px-3.5 rounded-[20px] mb-3.5">
          <svg className="w-[13px] h-[13px] fill-current flex-shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 7H3a1 1 0 00-1 1v10a1 1 0 001 1h18a1 1 0 001-1V8a1 1 0 00-1-1zM9.5 15.5v-7l6 3.5-6 3.5z"/>
          </svg>
          American Dream TV Host
        </div>

        {/* Eyebrow */}
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-2 mb-4 flex items-center gap-2.5">
          <span className="w-6 h-[1.5px] bg-gold" aria-hidden="true" />
          Legault Luxe Group · Keller Williams
        </p>

        {/* Name */}
        <h1 className="text-[clamp(2.6rem,9vw,3.8rem)] font-bold tracking-[-0.03em] text-white leading-[1.05] mb-4">
          Amanda<br/>
          <span className="text-gold-2">LeGault</span>
        </h1>

        {/* Tagline */}
        <p className="text-[clamp(1rem,3.5vw,1.15rem)] font-light italic text-white/[0.68] leading-[1.6] mb-8 max-w-[360px]">
          Building your legacy.
        </p>

        {/* Buttons */}
        <div className="flex gap-2.5 flex-wrap">
          <Link 
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.04em] no-underline py-3 px-5 rounded-lg bg-gold text-white transition-all hover:bg-gold-2 hover:shadow-[0_8px_24px_rgba(196,154,60,.35)] hover:-translate-y-px active:scale-[0.97] whitespace-nowrap" 
            href="#buyer"
          >
            Find My Home
          </Link>
          <Link 
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.04em] no-underline py-3 px-5 rounded-lg bg-transparent text-white border-[1.5px] border-white/[0.35] transition-all hover:border-gold-2 hover:text-gold-2 hover:-translate-y-px active:scale-[0.97] whitespace-nowrap" 
            href="https://calendly.com/amanda-legaultluxegroup/30min" 
            target="_blank" 
            rel="noopener"
          >
            Book a Call
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="relative z-[2] border-t border-white/[0.08] max-w-[520px] mx-auto w-full grid grid-cols-3" aria-label="Key statistics">
        <div className="py-[clamp(16px,4vw,22px)] px-[clamp(20px,5vw,28px)] text-center">
          <div className="text-[clamp(1.3rem,4.5vw,1.75rem)] font-bold text-white tracking-[-0.02em] leading-none mb-1">
            $32<span className="text-gold-2">M+</span>
          </div>
          <div className="text-[10px] font-medium tracking-[0.12em] uppercase text-white/[0.38]">Sold Since 2022</div>
        </div>
        <div className="py-[clamp(16px,4vw,22px)] px-[clamp(20px,5vw,28px)] text-center border-l border-white/[0.08]">
          <div className="text-[clamp(1.3rem,4.5vw,1.75rem)] font-bold text-white tracking-[-0.02em] leading-none mb-1">
            74
          </div>
          <div className="text-[10px] font-medium tracking-[0.12em] uppercase text-white/[0.38]">Transactions</div>
        </div>
        <div className="py-[clamp(16px,4vw,22px)] px-[clamp(20px,5vw,28px)] text-center border-l border-white/[0.08]">
          <div className="text-[clamp(1.3rem,4.5vw,1.75rem)] font-bold text-white tracking-[-0.02em] leading-none mb-1">
            5<span className="text-gold-2">★</span>
          </div>
          <div className="text-[10px] font-medium tracking-[0.12em] uppercase text-white/[0.38]">Zillow Rating</div>
        </div>
      </div>
    </section>
  )
}
