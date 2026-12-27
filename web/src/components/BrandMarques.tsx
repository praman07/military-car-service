export function BrandMarques() {
  const items = [
    { name: "Porsche", src: "/logos/porsche.png", height: "h-14 sm:h-16" },
    { name: "BMW", src: "/logos/bmw.png", height: "h-12 sm:h-14" },
    { name: "Mercedes-Benz", src: "/logos/mercedes.png", height: "h-12 sm:h-14" },
    { name: "Audi", src: "/logos/audi.png", height: "h-9 sm:h-10" },
    { name: "Volkswagen", src: "/logos/volkswagen.png", height: "h-12 sm:h-14" },
  ];

  const track = [...items, ...items, ...items];

  return (
    <div className="marquee-track flex w-max items-center gap-20 pr-20 sm:gap-28 sm:pr-28">
      {track.map((brand, idx) => (
        <div
          key={`${brand.name}-${idx}`}
          className="flex shrink-0 items-center gap-4 text-[#0f172a]"
        >
          <img
            src={brand.src}
            alt={brand.name}
            className={`${brand.height} w-auto object-contain select-none`}
            draggable={false}
          />
          <span
            className="text-[20px] font-semibold tracking-[-0.025em] text-[#1e293b] sm:text-[23px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {brand.name}
          </span>
        </div>
      ))}
    </div>
  );
}
