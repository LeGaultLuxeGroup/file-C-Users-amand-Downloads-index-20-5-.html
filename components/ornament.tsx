export function Ornament({ background = "bg-cream" }: { background?: string }) {
  return (
    <div className={`flex items-center gap-3.5 px-[clamp(20px,5vw,28px)] max-w-[520px] mx-auto ${background}`}>
      <div className="flex-1 h-px bg-cream-3" />
      <div className="w-[7px] h-[7px] border-[1.5px] border-gold rotate-45 flex-shrink-0" />
      <div className="flex-1 h-px bg-cream-3" />
    </div>
  )
}
