import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AppLink } from "./Link";

const modules = ["Sales", "Service", "Inventory", "GST billing", "CRM", "HRMS"];

export function IndiaReach() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  // start the animation when the section scrolls into view
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const rise = seen ? "animate-rise motion-reduce:animate-none" : "opacity-0";
  const draw = `[stroke-dasharray:1] ${seen ? "animate-draw motion-reduce:animate-none" : "opacity-0"}`;
  const note = "m-0 -rotate-3 font-hand text-2xl font-semibold leading-none text-[#b93a0c]";

  return (
    <section ref={ref} className="overflow-hidden bg-white px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className={`m-0 text-center font-hand text-4xl font-bold leading-tight tracking-normal text-[#101d3d] md:text-6xl ${rise}`}>
          Dealerships that run on{" "}
          <span>AutoBook</span>
          <span className="text-[#e30613]">.</span>
        </h2>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Map */}
          <div className={`relative mx-auto w-full max-w-xl ${rise}`} style={{ animationDelay: "0.15s" }}>
            <img
              src="/map.png"
              alt="Map of India showing a connected dealership network"
              width={1060}
              height={930}
              loading="lazy"
              className="block h-auto w-full mix-blend-multiply"
            />
            
          </div>

          {/* Content */}
          <div className={`text-center lg:text-left ${rise}`} style={{ animationDelay: "0.3s" }}>
            <p className="m-0 inline-block rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold tracking-[0.12em] text-emerald-700">
              ● BUILT FOR INDIA’S DEALERSHIPS
            </p>
            <p className="m-0 mt-3 text-8xl font-extrabold leading-none text-[#101d3d] md:text-9xl">
              50<span className="text-[#e30613]">+</span>
            </p>
            <p className="m-0 text-3xl font-extrabold text-[#101d3d]">registered businesses</p>
            <p className="m-0 mt-2 font-hand text-4xl font-bold text-[#101d3d]">
              trust{" "}
              <span>one system</span>
              <span className="text-[#e30613]">.</span>
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
              {modules.map((name) => (
                <span key={name} className="rounded-full border border-solid border-slate-200 px-4 py-2 text-sm font-bold text-[#101d3d]">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <p className={note}>Your dealership next?</p>
            <svg viewBox="0 0 70 30" className="w-16 fill-none stroke-[#b93a0c] stroke-[2.5]">
              <path pathLength="1" className={draw} d="M4 16 C 22 2, 46 4, 62 20" />
              <path pathLength="1" className={draw} d="M50 19 L 63 21 L 62 8" />
            </svg>
          </div>
          <AppLink route="contact" className="inline-flex items-center gap-2 rounded-lg bg-[#e30613] px-8 py-4 font-bold text-white no-underline hover:bg-[#c00510]">
            Book a free demo <ArrowRight size={17} />
          </AppLink>
        </div>
      </div>
    </section>
  );
}