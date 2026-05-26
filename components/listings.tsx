import Link from "next/link"

const listings = [
  {
    id: 1,
    price: "$1,175,000",
    address: "4821 Bayshore Blvd",
    city: "Tampa, FL 33611",
    beds: 4,
    baths: 3,
    sqft: "2,840",
    status: "active"
  },
  {
    id: 2,
    price: "$742,500",
    address: "1203 Harbor Isle Dr",
    city: "Sarasota, FL 34242",
    beds: 3,
    baths: 2,
    sqft: "1,960",
    status: "pending"
  },
  {
    id: 3,
    price: "$2,350,000",
    address: "8 Pelican Cove Ln",
    city: "Longboat Key, FL 34228",
    beds: 5,
    baths: 4,
    sqft: "4,120",
    status: "new"
  },
  {
    id: 4,
    price: "$589,000",
    address: "3317 Palmetto Ave",
    city: "St. Petersburg, FL 33705",
    beds: 3,
    baths: 2,
    sqft: "1,640",
    status: "active"
  }
]

function ListingPlaceholder({ variant }: { variant: number }) {
  const colors = [
    { bg: "#E8E3DA", floor: "#DDD7CC", walls: "#C8C0B0", roof: "#B8B0A0", door: "#A8A090", window: "#E8E458" },
    { bg: "#E2DBD0", floor: "#D4CCBE", walls: "#C0B8A8", roof: "#B0A898", door: "#9E9888", window: "#D8D440" },
    { bg: "#EAE4DC", floor: "#DDD6CC", walls: "#CAC2B2", roof: "#BAB2A2", door: "#AAA292", window: "#E4E050" },
    { bg: "#E5DED4", floor: "#D8D0C6", walls: "#C4BCA8", roof: "#B4AC98", door: "#A49C88", window: "#DCDA3E" }
  ]
  const c = colors[variant % colors.length]
  
  return (
    <svg viewBox="0 0 300 225" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block">
      <rect width="300" height="225" fill={c.bg}/>
      <rect x="0" y="140" width="300" height="85" fill={c.floor}/>
      <rect x="55" y="88" width="190" height="112" fill={c.walls}/>
      <polygon points="150,42 55,98 245,98" fill={c.roof}/>
      <rect x="125" y="128" width="40" height="72" fill={c.door}/>
      <rect x="65" y="122" width="52" height="48" fill={c.window} opacity="0.22"/>
      <rect x="65" y="122" width="52" height="48" fill="none" stroke={c.door} strokeWidth="1.5"/>
      <rect x="183" y="122" width="52" height="48" fill={c.window} opacity="0.18"/>
      <rect x="183" y="122" width="52" height="48" fill="none" stroke={c.door} strokeWidth="1.5"/>
    </svg>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    active: "bg-gold text-white",
    pending: "bg-navy text-white",
    new: "bg-[#2E7D4A] text-white"
  }
  
  return (
    <span className={`absolute top-2.5 left-2.5 z-[1] text-[9px] font-bold tracking-[0.1em] uppercase py-1 px-2.5 rounded ${styles[status as keyof typeof styles]}`}>
      {status}
    </span>
  )
}

export function Listings() {
  return (
    <section className="bg-cream py-[clamp(72px,10vw,112px)]" id="listings" aria-label="Active listings">
      <div className="max-w-[520px] mx-auto px-[clamp(20px,5vw,28px)]">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-gold mb-3.5">
            <span className="w-5 h-[1.5px] bg-gold flex-shrink-0" aria-hidden="true" />
            Featured Properties
          </p>
          <h2 className="text-[clamp(1.75rem,5.5vw,2.25rem)] font-bold leading-[1.18] text-navy tracking-[-0.02em]">
            Active Listings
          </h2>
          <p className="text-[15px] font-normal leading-[1.7] text-text-body mt-3">
            Handpicked properties across the Gulf Coast — from waterfront estates to smart investment buys.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 my-7 max-[400px]:grid-cols-1" role="list">
          {listings.map((listing, index) => (
            <article 
              key={listing.id}
              className={`reveal d${index + 1} bg-white rounded-2xl overflow-hidden border border-cream-3 shadow-[0_2px_12px_rgba(15,31,61,.07),0_8px_32px_rgba(15,31,61,.05)] transition-all duration-[280ms] cursor-pointer hover:-translate-y-[5px] hover:scale-[1.01] hover:shadow-[0_8px_28px_rgba(15,31,61,.14),0_24px_56px_rgba(15,31,61,.09)] hover:border-gold/30 group`}
              role="listitem"
              tabIndex={0}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-cream-2">
                <div className="absolute inset-0 transition-transform duration-[450ms] ease-[cubic-bezier(.22,.68,0,1.1)] group-hover:scale-[1.04]">
                  <ListingPlaceholder variant={index} />
                </div>
                <StatusBadge status={listing.status} />
              </div>
              <div className="p-3.5 pb-4">
                <p className="text-[1.1rem] font-bold tracking-[-0.02em] text-navy mb-0.5">{listing.price}</p>
                <p className="text-[11.5px] font-normal text-text-muted leading-[1.35] mb-2.5">
                  {listing.address}<br/>{listing.city}
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-[10.5px] font-medium text-text-body bg-cream border border-cream-3 py-0.5 px-2 rounded">{listing.beds} bd</span>
                  <span className="text-[10.5px] font-medium text-text-body bg-cream border border-cream-3 py-0.5 px-2 rounded">{listing.baths} ba</span>
                  <span className="text-[10.5px] font-medium text-text-body bg-cream border border-cream-3 py-0.5 px-2 rounded">{listing.sqft} sqft</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center reveal">
          <Link 
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.04em] no-underline py-3 px-5 rounded-lg bg-navy text-white transition-all hover:bg-navy-3 hover:shadow-[0_8px_24px_rgba(15,31,61,.28)] hover:-translate-y-px active:scale-[0.97] whitespace-nowrap" 
            href="#"
            target="_blank"
            rel="noopener"
          >
            View All Listings
            <svg className="w-[15px] h-[15px] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
