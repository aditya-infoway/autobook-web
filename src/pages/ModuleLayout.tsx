import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AppLink } from "../components/Link";
import { BreadcrumbMenu } from "../components/BreadcrumbMenu";
import { currentRoute } from "../types/routes";

export type ModuleFeature = readonly [LucideIcon, string, string];
export type ModuleStep = readonly [string, string];

/* ---------- small helpers ---------- */

// becomes true when the section scrolls into view
function useSeen() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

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

  return { ref, seen };
}

// classes for the "slide up" animation
const reveal = (seen: boolean) =>
  `transition duration-700 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`;

// coloured words with a red line that draws itself
function Mark({ children, seen, dark = false }: { children: React.ReactNode; seen: boolean; dark?: boolean }) {
  return (
    <span className={`relative inline-block ${dark ? "text-[#7ea6ff]" : "text-[#003399]"}`}>
      {children}
      <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-2 left-0 h-3 w-full">
        <path d="M4 11C80 3 210 2 296 9" pathLength="1" fill="none" stroke="#e30613" strokeWidth="5" strokeLinecap="round" strokeDasharray="1" style={{ strokeDashoffset: seen ? 0 : 1, transition: "stroke-dashoffset 1s ease 0.7s" }} />
      </svg>
    </span>
  );
}

// small label + handwriting heading (the last words are marked)
function Title({ eyebrow, text, mark, seen, dark = false }: { eyebrow: string; text: string; mark: string; seen: boolean; dark?: boolean }) {
  return (
    <div className={reveal(seen)}>
      <p className={`m-0! text-xs font-bold tracking-[0.2em] ${dark ? "text-[#ffd65a]!" : "text-[#003399]!"}`}>{eyebrow}</p>
      <h2 className={`m-0! mt-4! font-hand text-4xl! leading-tight! md:text-5xl! ${dark ? "text-white!" : "text-[#101d3d]!"}`}>
        {text} <Mark seen={seen} dark={dark}>{mark}</Mark>
      </h2>
    </div>
  );
}

const glow = (
  <>
    <div className="absolute -left-24 top-0 size-80 animate-pulse rounded-full bg-[#2563eb]/25 blur-3xl motion-reduce:animate-none" />
    <div className="absolute -right-24 bottom-0 size-80 animate-pulse rounded-full bg-[#e30613]/20 blur-3xl motion-reduce:animate-none" />
  </>
);

/* ---------- the shared layout for all six module pages ---------- */

export function ModuleLayout({
  eyebrow,
  title,
  text,
  features,
  benefits,
  steps,
}: {
  eyebrow: string;
  title: string;
  text: string;
  features: readonly ModuleFeature[];
  benefits: readonly string[];
  steps: readonly ModuleStep[];
}) {
  const hero = useSeen();
  const feat = useSeen();
  const ben = useSeen();
  const flow = useSeen();
  const cta = useSeen();
  const route = currentRoute();
  // the last word of the title gets the colour and the red line
  const words = title.split(" ");
  const last = words.pop();

  return (
    <>
     <BreadcrumbMenu group="modules" current={route} />
      {/* 1. hero (white): heading, buttons and floating feature chips */}
      <section ref={hero.ref} className="relative overflow-hidden bg-white px-4 py-16 text-center md:py-24">
        <div className="absolute -left-24 top-0 size-80 animate-pulse rounded-full bg-[#2563eb]/10 blur-3xl motion-reduce:animate-none" />
        <div className="absolute -right-24 bottom-0 size-80 animate-pulse rounded-full bg-[#e30613]/10 blur-3xl motion-reduce:animate-none" />

        <div className={`relative mx-auto max-w-3xl ${reveal(hero.seen)}`}>
          <p className="m-0! inline-block rounded-full border border-solid border-slate-300 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-[#003399]!">{eyebrow}</p>
          <h1 className="m-0! mt-5! font-hand text-4xl! leading-tight! text-[#101d3d]! md:text-6xl!">
            {words.join(" ")} <Mark seen={hero.seen}>{last}</Mark>
          </h1>
          <p className="m-0! mx-auto! mt-6! max-w-xl text-base leading-7 text-slate-600!">{text}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <AppLink route="contact" className="inline-flex items-center gap-2 rounded-full bg-[#e30613] px-6 py-3 text-sm font-bold text-white! no-underline transition duration-300 hover:-translate-y-1">
              Book a demo <ArrowRight size={16} />
            </AppLink>
            <AppLink route="pricing" className="inline-flex items-center gap-2 rounded-full border border-solid border-slate-300 px-6 py-3 text-sm font-bold text-[#101d3d]! no-underline transition duration-300 hover:-translate-y-1 hover:border-[#e30613]">
              See pricing
            </AppLink>
          </div>
        </div>

        {/* floating chips: each one bobs up and down at a different time */}
        <div className="relative mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {features.map(([Icon, name], i) => (
            <span
              key={name}
              style={{ animationDelay: `${i * 0.3}s` }}
              className="inline-flex animate-bob items-center gap-2 rounded-full border border-solid border-slate-200 bg-white px-4 py-2 text-sm font-bold text-[#101d3d] shadow-md motion-reduce:animate-none"
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#e30613] text-white">
                <Icon size={14} />
              </span>
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* 2. four feature cards (navy) */}
      <section ref={feat.ref} className="relative overflow-hidden bg-[#0b1630] px-4 py-16 md:py-24">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark seen={feat.seen} eyebrow="WHAT YOU GET" text="Everything in one" mark="connected place." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([Icon, name, copy], i) => (
              <div key={name} style={{ transitionDelay: `${0.2 + i * 0.15}s` }} className={reveal(feat.seen)}>
                <article className="group box-border h-full rounded-3xl border border-solid border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-2 hover:border-[#e30613] hover:bg-white/10">
                  <span className="grid size-12 place-items-center rounded-xl bg-[#e30613] text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={22} />
                  </span>
                  <h3 className="m-0! mt-5! font-hand text-2xl! text-white!">{name}</h3>
                  <p className="m-0! mt-3! text-sm leading-6 text-slate-300!">{copy}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. benefits (white) */}
      <section ref={ben.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Title seen={ben.seen} eyebrow="WHY DEALERS CHOOSE IT" text="Less paperwork, more" mark="clarity." />
          <ul className="m-0 grid list-none gap-3 p-0">
            {benefits.map((point, i) => (
              <li key={point} style={{ transitionDelay: `${0.2 + i * 0.2}s` }} className={reveal(ben.seen)}>
                <div className="flex items-center gap-3 rounded-2xl border border-solid border-slate-200 bg-slate-50 p-4 text-sm text-[#101d3d] transition duration-300 hover:translate-x-2 hover:border-[#e30613]">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e30613] text-white">
                    <Check size={16} />
                  </span>
                  {point}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. how it works (navy): three steps with a dotted line and a moving red dot */}
      <section ref={flow.ref} className="relative overflow-hidden bg-[#0b1630] px-4 py-16 text-center md:py-24">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark seen={flow.seen} eyebrow="HOW IT WORKS" text="Simple from day" mark="one." />

          <div className="relative mt-12">
            <svg aria-hidden="true" className="absolute left-0 top-7 hidden h-4 w-full overflow-visible md:block">
              <line x1="16%" y1="8" x2="84%" y2="8" stroke="rgba(255,255,255,0.25)" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 12" />
              <circle cy="8" r="7" fill="#e30613">
                <animate attributeName="cx" values="16%;84%" dur="4s" repeatCount="indefinite" />
              </circle>
            </svg>

            <div className="relative grid gap-6 md:grid-cols-3">
              {steps.map(([name, copy], i) => (
                <div key={name} style={{ transitionDelay: `${0.2 + i * 0.2}s` }} className={reveal(flow.seen)}>
                  <article className="group box-border h-full rounded-3xl border border-solid border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-2 hover:border-[#e30613] hover:bg-white/10">
                    <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#e30613] font-hand text-2xl text-white transition duration-300 group-hover:scale-110">{i + 1}</span>
                    <h3 className="m-0! mt-4! font-hand text-2xl! text-white!">{name}</h3>
                    <p className="m-0! mt-3! text-sm leading-6 text-slate-300!">{copy}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. call to action (white page, blue banner) */}
      <section ref={cta.ref} className="bg-white px-4 py-16 md:py-20">
        <div className={`relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#003399] to-[#101d3d] px-6 py-12 md:px-12 md:py-14 ${reveal(cta.seen)}`}>
          <div className="absolute -right-16 -top-16 size-64 animate-pulse rounded-full bg-[#e30613]/40 blur-3xl motion-reduce:animate-none" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="m-0! text-xs font-bold tracking-[0.2em] text-[#ffd65a]!">SEE THE DIFFERENCE</p>
              <h2 className="m-0! mt-3! font-hand text-4xl! leading-tight! text-white! md:text-5xl!">Bring your dealership into one view.</h2>
            </div>
            <AppLink route="contact" className="inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-4 text-sm font-bold text-white! no-underline transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              Talk to our team <ArrowRight size={16} />
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}