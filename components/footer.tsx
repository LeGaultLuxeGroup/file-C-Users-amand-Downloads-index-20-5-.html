import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-navy border-t border-white/[0.07] py-[clamp(48px,8vw,72px)_0_clamp(36px,6vw,52px)]" aria-label="Site footer">
      <div className="max-w-[520px] mx-auto px-[clamp(20px,5vw,28px)]">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Logo */}
          <div>
            <p className="text-[1.2rem] font-bold tracking-[-0.02em] text-white mb-1">
              Legault <span className="text-gold-2">Luxe</span> Group
            </p>
            <p className="text-[10px] font-normal tracking-[0.16em] uppercase text-white/35">
              Keller Williams on the Water · Sarasota, FL
            </p>
          </div>

          {/* Social Links */}
          <nav className="flex gap-2 flex-wrap justify-center" aria-label="Social media">
            <Link 
              className="w-11 h-11 rounded-full border border-white/[0.12] flex items-center justify-center no-underline text-white/50 transition-all hover:border-gold hover:text-gold hover:bg-gold/[0.08] hover:-translate-y-0.5"
              href="https://www.instagram.com/amandaelegault/" 
              target="_blank" 
              rel="noopener" 
              aria-label="Instagram"
            >
              <svg className="w-[18px] h-[18px] stroke-current fill-none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </Link>
            <Link 
              className="w-11 h-11 rounded-full border border-white/[0.12] flex items-center justify-center no-underline text-white/50 transition-all hover:border-gold hover:text-gold hover:bg-gold/[0.08] hover:-translate-y-0.5"
              href="https://www.facebook.com/legaultluxegroup" 
              target="_blank" 
              rel="noopener" 
              aria-label="Facebook"
            >
              <svg className="w-[18px] h-[18px] stroke-current fill-none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </Link>
            <Link 
              className="w-11 h-11 rounded-full border border-white/[0.12] flex items-center justify-center no-underline text-white/50 transition-all hover:border-gold hover:text-gold hover:bg-gold/[0.08] hover:-translate-y-0.5"
              href="https://www.youtube.com/@thesuncoastguideamandalegault" 
              target="_blank" 
              rel="noopener" 
              aria-label="YouTube"
            >
              <svg className="w-[18px] h-[18px] stroke-current fill-none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
              </svg>
            </Link>
            <Link 
              className="w-11 h-11 rounded-full border border-white/[0.12] flex items-center justify-center no-underline text-white/50 transition-all hover:border-gold hover:text-gold hover:bg-gold/[0.08] hover:-translate-y-0.5"
              href="mailto:amanda@legaultluxegroup.com" 
              aria-label="Email Amanda"
            >
              <svg className="w-[18px] h-[18px] stroke-current fill-none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </Link>
          </nav>

          {/* Footer Nav */}
          <nav className="flex gap-1.5 flex-wrap justify-center" aria-label="Footer navigation">
            <Link className="text-[12px] font-medium text-white/[0.38] no-underline py-1 px-2 rounded transition-colors hover:text-gold-2" href="#listings">Listings</Link>
            <Link className="text-[12px] font-medium text-white/[0.38] no-underline py-1 px-2 rounded transition-colors hover:text-gold-2" href="#buyer">Buy</Link>
            <Link className="text-[12px] font-medium text-white/[0.38] no-underline py-1 px-2 rounded transition-colors hover:text-gold-2" href="#seller">Sell</Link>
            <Link className="text-[12px] font-medium text-white/[0.38] no-underline py-1 px-2 rounded transition-colors hover:text-gold-2" href="#reviews">Reviews</Link>
            <Link className="text-[12px] font-medium text-white/[0.38] no-underline py-1 px-2 rounded transition-colors hover:text-gold-2" href="#story">About</Link>
            <Link className="text-[12px] font-medium text-white/[0.38] no-underline py-1 px-2 rounded transition-colors hover:text-gold-2" href="#tv">TV Host</Link>
            <Link className="text-[12px] font-medium text-white/[0.38] no-underline py-1 px-2 rounded transition-colors hover:text-gold-2" href="#book">Book a Call</Link>
          </nav>

          {/* Divider */}
          <div className="w-8 h-px bg-white/10" />

          {/* Copyright */}
          <p className="text-[11px] font-normal text-white/[0.22] leading-[1.8]">
            © 2026 Amanda LeGault · Legault Luxe Group<br/>
            Keller Williams on the Water · Lic. #SL3506757 · Sarasota, FL<br/>
            All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
