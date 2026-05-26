export function Story() {
  return (
    <section className="bg-cream py-[clamp(72px,10vw,112px)]" id="story" aria-label="About Amanda">
      <div className="max-w-[520px] mx-auto px-[clamp(20px,5vw,28px)]">
        {/* Photo placeholder */}
        <div className="aspect-video rounded-3xl overflow-hidden bg-navy shadow-[0_2px_12px_rgba(15,31,61,.07),0_8px_32px_rgba(15,31,61,.05)] mb-9 relative reveal">
          <div 
            className="w-full h-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #162844 0%, #0F1F3D 100%)'
            }}
          >
            <span className="text-[clamp(2rem,8vw,4rem)] font-bold tracking-[-0.03em] text-white/[0.07] select-none">
              Amanda LeGault
            </span>
          </div>
        </div>

        <div className="reveal d1">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-gold mb-3.5">
            <span className="w-5 h-[1.5px] bg-gold flex-shrink-0" aria-hidden="true" />
            My Story
          </p>
          <h2 className="text-[clamp(1.75rem,5.5vw,2.25rem)] font-bold leading-[1.18] text-navy tracking-[-0.02em]">
            More Than a<br/>Real Estate Agent
          </h2>
        </div>

        <div className="text-[15px] font-normal leading-[1.8] text-text-body mt-5 reveal d2">
          <p>I started in real estate because I believed buying or selling a home should feel like a true partnership, not a transaction. Over a decade and hundreds of closings later, that belief hasn&apos;t changed — but my ability to execute on it has only gotten sharper.</p>
          <p className="mt-4">Based in Sarasota and serving the entire Gulf Coast, I specialize in luxury residential, investment properties, waterfront homes, and new construction. I&apos;m also a licensed agent in Illinois, helping clients in both the Florida and Chicagoland markets. Whether you&apos;re purchasing your first home or building a portfolio, I bring the same relentless attention to detail.</p>
          <p className="mt-4">Beyond real estate transactions, I&apos;m a proud host on <strong>American Dream TV</strong> — where I get to share the beauty of Gulf Coast living and showcase incredible properties with a national audience. It&apos;s an honor to represent this community on screen and in every deal I close.</p>
        </div>

        {/* Signature */}
        <div className="mt-7 pt-5 border-t border-cream-3 flex items-center gap-3.5 reveal d3">
          <div>
            <p className="text-[15px] font-semibold text-navy italic">Amanda LeGault</p>
            <p className="text-[11px] font-normal tracking-[0.1em] uppercase text-text-muted mt-0.5">Lic. #SL3506757 · Keller Williams on the Water</p>
          </div>
          <div className="w-px h-[38px] bg-cream-3 flex-shrink-0" />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-5 reveal d4">
          {['Luxury Residential', 'Investment Properties', 'Waterfront Homes', 'New Construction', 'Commercial RE', 'Relocation', 'TV Host'].map((tag) => (
            <span 
              key={tag}
              className="text-[11px] font-medium tracking-[0.06em] text-navy bg-white border border-cream-3 py-1 px-3 rounded-[20px] transition-colors hover:border-gold hover:text-gold"
            >
              {tag === 'TV Host' ? '🎬 TV Host' : tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
