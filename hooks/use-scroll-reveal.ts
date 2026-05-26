"use client"

import { useEffect, useRef } from "react"

export function useScrollReveal() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!els.length) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            observerRef.current?.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    els.forEach((el) => observerRef.current?.observe(el))

    return () => {
      observerRef.current?.disconnect()
    }
  }, [])
}
