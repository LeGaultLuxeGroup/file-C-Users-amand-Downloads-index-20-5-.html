"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] bg-cream/[0.94] backdrop-blur-[14px] border-b transition-all duration-300 ${
        scrolled 
          ? 'border-cream-3 shadow-[0_1px_0_rgba(15,31,61,.08),0_4px_24px_rgba(15,31,61,.06)]' 
          : 'border-transparent'
      }`}
      role="navigation" 
      aria-label="Main navigation"
    >
      <div className="max-w-[520px] mx-auto px-[clamp(20px,5vw,28px)] h-[62px] flex items-center justify-between gap-4">
        <Link className="no-underline flex flex-col leading-none" href="#" aria-label="Amanda LeGault home">
          <span className="text-[15px] font-bold tracking-[-0.02em] text-navy">Amanda LeGault</span>
          <span className="text-[10px] font-normal tracking-[0.12em] uppercase text-text-muted mt-0.5">Legault Luxe Group</span>
        </Link>
        <div className="flex items-center gap-1.5">
          <Link className="text-[13px] font-medium text-text-body no-underline py-1.5 px-2.5 rounded-lg transition-colors hover:text-navy hover:bg-navy/[0.06] whitespace-nowrap hidden sm:block" href="#listings">
            Listings
          </Link>
          <Link className="text-[13px] font-medium text-text-body no-underline py-1.5 px-2.5 rounded-lg transition-colors hover:text-navy hover:bg-navy/[0.06] whitespace-nowrap hidden sm:block" href="#story">
            About
          </Link>
          <Link 
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.04em] no-underline py-2.5 px-4 rounded-lg bg-navy text-white transition-all hover:bg-navy-3 hover:shadow-[0_8px_24px_rgba(15,31,61,.28)] hover:-translate-y-px active:scale-[0.97] whitespace-nowrap" 
            href="https://calendly.com/amanda-legaultluxegroup/30min" 
            target="_blank" 
            rel="noopener"
          >
            Book a Call
          </Link>
        </div>
      </div>
    </nav>
  )
}
