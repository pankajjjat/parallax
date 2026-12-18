export default function Marquee({ items, className = '' }) {
  const row = [...items, ...items]

  return (
    <div className={className}>
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="marquee overflow-hidden" aria-hidden="true">
        <div className="marquee-track flex w-max animate-marquee items-center">
          {row.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center whitespace-nowrap">
              <span className="px-6 font-display text-lg font-medium uppercase leading-none md:px-9 md:text-2xl">
                {item}
              </span>
              <span className="text-accent">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
