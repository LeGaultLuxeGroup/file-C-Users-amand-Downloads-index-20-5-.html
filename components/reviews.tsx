import Link from "next/link"

const reviews = [
  {
    id: 1,
    text: "Amanda was so great to work with! From day one to close day, she was responsive, available, communicative, thoughtful, and professional while also being fun! She listened to what was important to me and remembered details. No distance was out of her way — she looked high and low with me from St. Petersburg all the way down to Punta Gorda.",
    initials: "ZR",
    name: "Verified Zillow Reviewer",
    meta: "Buyer · Gulf Coast · 2025"
  },
  {
    id: 2,
    text: "Amanda is a gem! She was patient with us throughout the entire process — we looked at one home three times and she was glad to do it every time. She went above and beyond at every step and I truly appreciated her dedication. I recommend Amanda to anyone looking for a real estate agent!!",
    initials: "ZR",
    name: "Verified Zillow Reviewer",
    meta: "Buyer · Gulf Coast · 2025"
  },
  {
    id: 3,
    text: "From day one to close day, Amanda was responsive, available, communicative, thoughtful, and professional. She listened to what was important to me, remembered every detail, and made the entire process feel completely effortless. Truly one of the best in the business.",
    initials: "ZR",
    name: "Verified Zillow Reviewer",
    meta: "Buyer · Gulf Coast · 2025"
  }
]

export function Reviews() {
  return (
    <section className="bg-navy-2 py-[clamp(72px,10vw,112px)]" id="reviews" aria-label="Client testimonials">
      <div className="max-w-[520px] mx-auto px-[clamp(20px,5vw,28px)]">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-gold-2 mb-3.5">
            <span className="w-5 h-[1.5px] bg-gold flex-shrink-0" aria-hidden="true" />
            Client Testimonials
          </p>
          <h2 className="text-[clamp(1.75rem,5.5vw,2.25rem)] font-bold leading-[1.18] text-white tracking-[-0.02em]">
            What My Clients Say
          </h2>
          <p className="text-[15px] font-normal leading-[1.7] text-white/[0.62] mt-3 mb-0">
            5.0 stars across 12 verified Zillow reviews.
          </p>
        </div>

        {/* Zillow Bar */}
        <div className="flex items-center gap-3 mt-6 py-3.5 px-4 bg-gold/[0.08] border border-gold/20 rounded-2xl reveal">
          <span className="text-[13px] font-extrabold text-[#006AFF] tracking-[-0.02em] flex-shrink-0">Z</span>
          <div className="flex gap-0.5" aria-label="5 stars">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="star" />
            ))}
          </div>
          <span className="text-[14px] font-bold text-navy">5.0</span>
          <span className="text-[12px] font-normal text-text-muted">· 12 reviews</span>
          <Link 
            className="ml-auto text-[11px] font-semibold text-gold no-underline tracking-[0.04em] whitespace-nowrap hover:text-gold-2 transition-colors" 
            href="https://www.zillow.com/profile/amanda%20legaultre" 
            target="_blank" 
            rel="noopener"
          >
            See all on Zillow →
          </Link>
        </div>

        {/* Reviews */}
        <div className="flex flex-col gap-3.5 mt-8">
          {reviews.map((review, index) => (
            <div 
              key={review.id}
              className={`reveal d${index + 1} bg-white/[0.05] border border-white/[0.09] rounded-2xl py-6 px-5 transition-all duration-[220ms] hover:bg-white/[0.07] hover:border-gold/25`}
            >
              <div className="flex gap-0.5 mb-3.5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="star" />
                ))}
              </div>
              <p className="text-[14.5px] font-normal italic leading-[1.7] text-white/[0.78] mb-4">
                <span className="text-gold text-[1.4em] leading-none align-[-5px] mr-0.5">&ldquo;</span>
                {review.text}
                <span className="text-gold text-[1.4em] leading-none align-[-5px] ml-0.5">&rdquo;</span>
              </p>
              <div className="flex items-center gap-3">
                <div className="w-[38px] h-[38px] rounded-full bg-gold/[0.15] border-[1.5px] border-gold/25 flex items-center justify-center text-[12px] font-bold text-gold-2 flex-shrink-0 tracking-[0.02em]" aria-hidden="true">
                  {review.initials}
                </div>
                <div>
                  <p className="text-[13.5px] font-semibold text-white mb-px">{review.name}</p>
                  <p className="text-[11px] font-normal text-white/[0.38] tracking-[0.03em]">{review.meta}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5 reveal">
          <Link 
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.04em] no-underline py-3 px-5 rounded-lg bg-transparent text-white border-[1.5px] border-white/[0.35] transition-all hover:border-gold-2 hover:text-gold-2 hover:-translate-y-px active:scale-[0.97] whitespace-nowrap"
            href="https://www.zillow.com/profile/amanda%20legaultre" 
            target="_blank" 
            rel="noopener"
          >
            Read All 12 Reviews on Zillow →
          </Link>
        </div>
      </div>
    </section>
  )
}
