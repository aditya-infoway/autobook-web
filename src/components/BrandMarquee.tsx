import { brandLogos } from "../data/navigation";

// "tata-motors" -> "Tata Motors"
const label = (logo: string) =>
  logo.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const fileName = (logo: string) => {
  const lower = logo.toLowerCase();
  return lower === "mahindra" ? "mahindra" : lower;
};

function Row({ logos, animation }: { logos: string[]; animation: string }) {
  // repeated so the row is always wider than the screen and loops smoothly
  const half = [...logos, ...logos, ...logos];
  return (
    <div className="overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className={`flex w-max hover:[animation-play-state:paused] motion-reduce:animate-none ${animation}`}>
        {[...half, ...half].map((logo, index) => (
          <div key={`${logo}-${index}`} className="shrink-0 pr-4" aria-hidden={index >= logos.length}>
            <div className="flex items-center gap-3 rounded-full border border-solid border-slate-200 bg-white py-2 pl-3 pr-6">
              <img
                src={`/brands/${fileName(logo)}.webp`}
                alt={label(logo)}
                className="h-11 w-16 shrink-0 object-contain transition duration-300 hover:scale-105"
              />
              <span className="whitespace-nowrap text-base font-bold text-[#101d3d]">{label(logo)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BrandMarquee() {
  const middle = Math.ceil(brandLogos.length / 2);
  return (
    <section className="w-full bg-white py-6 text-center">
      <p className="m-0 mb-4 px-4 text-base font-bold tracking-[0.16em] text-[#101d3d]">
        BUILT FOR DEALERSHIPS ACROSS INDIA’S AUTOMOTIVE ECOSYSTEM
      </p>
      {/* top row moves left, bottom row moves right */}
      <Row logos={[...brandLogos]} animation="animate-marquee-left" />
      <Row logos={[...brandLogos.slice(middle), ...brandLogos.slice(0, middle)]} animation="animate-marquee-right" />
    </section>
  );
}