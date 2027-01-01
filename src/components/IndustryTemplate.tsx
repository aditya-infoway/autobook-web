import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Building2, Check, ChevronRight, House, Sparkles } from "lucide-react";
import { AppLink } from "./Link";
import { brandLogos } from "../data/navigation";
import type { RouteKey } from "../types/routes";

/* ---------- types ---------- */

export type IndustryData = {
  route: RouteKey;
  name: string;
  word: string;
  rest: string;
  intro: string;
  sub: string;
  note: string;
  visual: ReactNode;
  floating: [LucideIcon, string][];
  highlights?: [LucideIcon, string, string][];
  spotlight: {
    eyebrow: string;
    title: string;
    mark: string;
    copy: string;
    formTitle: string;
    tag: string;
    fields: [string, string, boolean][];
    steps: string[];
    notes: string[];
  };
  dms: [string, RouteKey][];
  workflows: [LucideIcon, string, string][];
  day: [string, string, string, LucideIcon][];
  start: [LucideIcon, string, string, RouteKey][];
};

const OTHER_INDUSTRIES: { route: RouteKey; label: string; copy: string }[] = [
  { route: "ind-car", label: "Car Dealership", copy: "Showroom, workshop and gate on one system." },
  { route: "ind-two-wheeler", label: "Two Wheeler Dealer", copy: "Fast walk-ins, quick bookings, steady service." },
  { route: "ind-ev", label: "EV Dealer", copy: "From booking to charger, with nothing missed." },
  { route: "ind-commercial", label: "Commercial Dealer", copy: "Fleet quotes, orders and deliveries in order." },
];

/* ---------- hooks & helpers ---------- */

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
      { threshold: 0.12 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return { ref, seen };
}

const rise = (seen: boolean) =>
  `transition-all duration-700 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`;

const pop = (seen: boolean) =>
  `transition-all duration-500 ease-out ${seen ? "scale-100 opacity-100" : "scale-90 opacity-0"}`;

/* ---------- animated underline mark ---------- */

function Mark({ children, seen, dark = false }: { children: ReactNode; seen: boolean; dark?: boolean }) {
  return (
    <span className={`relative inline-block ${dark ? "text-[#7ea6ff]" : "text-[#003399]"}`}>
      {children}
      <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-2 left-0 h-3 w-full">
        <path d="M4 11C80 3 210 2 296 9" pathLength="1" fill="none" stroke="#e30613" strokeWidth="5" strokeLinecap="round" strokeDasharray="1" style={{ strokeDashoffset: seen ? 0 : 1, transition: "stroke-dashoffset 1s ease 0.6s" }} />
      </svg>
    </span>
  );
}

function Title({ eyebrow, text, mark, seen, dark = false, center = false }: { eyebrow: string; text: string; mark: string; seen: boolean; dark?: boolean; center?: boolean }) {
  return (
    <div className={`${rise(seen)} ${center ? "text-center" : ""}`}>
      <p className={`m-0! inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] ${dark ? "text-[#ffd65a]!" : "text-[#003399]!"}`}>
        <Sparkles size={13} /> {eyebrow}
      </p>
      <h2 className={`m-0! mt-4! font-hand text-4xl! leading-tight! md:text-5xl! ${dark ? "text-white!" : "text-[#101d3d]!"}`}>
        {text} <Mark seen={seen} dark={dark}>{mark}</Mark>
      </h2>
    </div>
  );
}

/* ---------- floating blur blobs ---------- */

const glow = (
  <>
    <div className="absolute -left-24 top-10 size-80 animate-pulse rounded-full bg-[#2563eb]/25 blur-3xl motion-reduce:animate-none" />
    <div className="absolute -right-24 bottom-0 size-80 animate-pulse rounded-full bg-[#e30613]/20 blur-3xl motion-reduce:animate-none" />
    <div className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-[#ffd65a]/10 blur-3xl motion-reduce:animate-none" />
  </>
);

/* ---------- the shared page ---------- */

export function IndustryTemplate({ data }: { data: IndustryData }) {
  const hero = useSeen();
  const spot = useSeen();
  const system = useSeen();
  const work = useSeen();
  const day = useSeen();
  const more = useSeen();

  const others = OTHER_INDUSTRIES.filter((item) => item.route !== data.route);

  return (
    <>
      {/* ===== BREADCRUMB ===== */}
      <nav aria-label="Breadcrumb" className="overflow-x-auto border-0 border-b border-solid border-slate-200 bg-white/80 px-4 py-2 backdrop-blur">
        <ol className="m-0 mx-auto flex max-w-6xl list-none flex-nowrap items-center gap-0 p-0 sm:gap-1">
          <li>
            <AppLink route="home" className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-1.5 py-1 text-xs font-bold text-[#101d3d] no-underline transition hover:bg-slate-100 sm:gap-2 sm:px-2.5 sm:text-sm">
              <span className="grid size-7 place-items-center rounded-full bg-[#003399] text-white sm:size-8"><House size={15} /></span>
              Home
            </AppLink>
          </li>
          <li aria-hidden="true" className="text-slate-300"><ChevronRight size={15} /></li>
          <li className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#101d3d] sm:gap-2 sm:px-2 sm:text-sm">
            <Building2 size={15} className="text-slate-400" />
            Industries
          </li>
          <li aria-hidden="true" className="text-slate-300"><ChevronRight size={15} /></li>
          <li aria-current="page" className="flex items-center gap-1 whitespace-nowrap rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#003399] sm:gap-2 sm:text-sm">
            {data.name}
          </li>
        </ol>
      </nav>

      {/* ===== 1. HERO — split with tilted visual card ===== */}
      <section ref={hero.ref} className="relative overflow-hidden bg-gradient-to-b from-[#f4f7fc] via-white to-white px-4 py-16 md:py-24">
        {/* animated grid pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
          }}
        />
        <div className="pointer-events-none absolute -left-24 top-0 size-96 animate-pulse rounded-full bg-[#e30613]/8 blur-3xl motion-reduce:animate-none" />
        <div className="pointer-events-none absolute -right-24 bottom-0 size-96 animate-pulse rounded-full bg-[#2563eb]/8 blur-3xl motion-reduce:animate-none" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.05fr_1fr]">
          {/* left: copy */}
          <div className={`${rise(hero.seen)}`}>
            <span className="inline-flex items-center gap-2 rounded-full border border-solid border-[#e30613]/25 bg-red-50 px-4 py-1.5 text-[11px] font-bold tracking-wide text-[#e30613]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#e30613] opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-[#e30613]" />
              </span>
              BUILT FOR {data.name.toUpperCase()}
            </span>

            <p className="m-0! mt-6! font-hand text-3xl! text-[#e30613]!">Built for</p>
            <h1 className="m-0! mt-1! font-hand text-6xl! leading-[1.02]! text-[#101d3d]! md:text-8xl!">
              <span className="relative inline-block px-4">
                {data.word}
                {/* <svg viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true" className="absolute -inset-x-1 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+0.5rem)]">
                  <ellipse cx="100" cy="45" rx="94" ry="38" pathLength="1" fill="none" stroke="#e30613" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1" style={{ strokeDashoffset: hero.seen ? 0 : 1, transition: "stroke-dashoffset 1.3s ease 0.4s" }} />
                </svg> */}
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#003399] to-[#2563eb] bg-clip-text text-transparent">{data.rest}</span>
            </h1>

            <p className="m-0! mt-7! max-w-md text-base leading-7 text-slate-600!">
              <b className="text-[#101d3d]">{data.intro}</b> {data.sub}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <AppLink route="contact" className="group inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline shadow-lg shadow-red-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-500/30">
                Book a free demo
                <ArrowRight size={16} className="transition duration-300 group-hover:translate-x-1" />
              </AppLink>
              <AppLink route="platform" className="inline-flex items-center gap-2 rounded-full border border-solid border-slate-300 bg-white/80 px-7 py-3.5 text-sm font-bold text-[#101d3d]! no-underline backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#e30613]">
                See the platform
              </AppLink>
            </div>

            <p className="m-0! mt-7! inline-flex items-center gap-2 font-hand text-xl! text-[#e30613]!">
              <Sparkles size={18} /> {data.note}
            </p>
          </div>

          {/* right: tilted visual card with floating chips */}
          <div style={{ transitionDelay: "0.25s" }} className={`relative mx-auto w-full max-w-md ${pop(hero.seen)}`}>
            {/* rotating dashed ring behind */}
            <div aria-hidden="true" className="absolute -inset-6 rounded-[3rem] border-2 border-dashed border-slate-200 motion-safe:animate-[spin_40s_linear_infinite]" />
            <div className="absolute inset-0 -z-0 rotate-3 scale-95 rounded-[2.5rem] bg-gradient-to-br from-[#fde8ea] via-[#eef3ff] to-white transition duration-500" />
            <div className="relative -rotate-1 rounded-[2.5rem] border border-solid border-white bg-white/60 p-4 shadow-2xl shadow-blue-900/10 backdrop-blur transition duration-500 hover:rotate-0 sm:p-6">
              {data.visual}
            </div>

            {data.floating.map(([Icon, label], i) => (
              <span
                key={label}
                style={{ animationDelay: `${i * 0.5}s` }}
                className={`absolute inline-flex animate-bob items-center gap-1.5 rounded-full border border-solid border-slate-200 bg-white/95 px-3.5 py-2 text-[11px] font-bold text-[#101d3d] shadow-xl backdrop-blur motion-reduce:animate-none ${i === 0 ? "-left-4 -top-4" : i === 1 ? "-right-4 top-1/3" : "-bottom-4 left-8"}`}
              >
                <span className="grid size-5 place-items-center rounded-full bg-red-50 text-[#e30613]"><Icon size={12} /></span>
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 1b. HIGHLIGHTS (optional) ===== */}
      {data.highlights && (
        <section className="relative z-10 -mt-6 px-4">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 rounded-3xl border border-solid border-slate-200 bg-white p-4 shadow-xl sm:grid-cols-4 md:gap-4 md:p-6">
            {data.highlights.map(([Icon, value, label], i) => (
              <div key={label} className="group flex items-center gap-3 rounded-2xl p-2 transition duration-300 hover:bg-slate-50">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-50 text-[#e30613] transition duration-300 group-hover:rotate-6 group-hover:bg-[#e30613] group-hover:text-white">
                  <Icon size={20} />
                </span>
                <span>
                  <b className="block font-hand text-2xl leading-none text-[#101d3d]">{value}</b>
                  <span className="mt-1 block text-[11px] font-semibold text-slate-500">{label}</span>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ===== 2. SPOTLIGHT (navy, curved top) ===== */}
      <section ref={spot.ref} className="relative mt-16 overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark center seen={spot.seen} eyebrow={data.spotlight.eyebrow} text={data.spotlight.title} mark={data.spotlight.mark} />
          <p className={`m-0! mx-auto! mt-5! max-w-2xl text-center text-base leading-7 text-slate-300! ${rise(spot.seen)}`}>{data.spotlight.copy}</p>

          <div className="relative mx-auto mt-12 max-w-4xl">
            {data.spotlight.notes.map((note, i) => (
              <p
                key={note}
                style={{ transitionDelay: `${0.8 + i * 0.2}s` }}
                className={`absolute m-0! hidden w-32 font-hand text-base! leading-tight! text-[#ffd65a]! transition duration-700 xl:block ${spot.seen ? "opacity-100" : "opacity-0"} ${["-left-36 top-8", "-right-36 top-8", "-left-36 bottom-24", "-right-36 bottom-24"][i]}`}
              >
                {note}
              </p>
            ))}

            {/* browser-chrome style card */}
            <div style={{ transitionDelay: "0.25s" }} className={`overflow-hidden rounded-2xl bg-white shadow-2xl ${rise(spot.seen)}`}>
              <div className="flex items-center gap-2 border-0 border-b border-solid border-slate-200 bg-slate-50 px-4 py-3">
                <span className="size-2.5 rounded-full bg-red-400" />
                <span className="size-2.5 rounded-full bg-amber-400" />
                <span className="size-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 truncate text-xs font-bold text-[#101d3d]">{data.spotlight.formTitle}</span>
                <span className="ml-auto rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-[#003399]">{data.spotlight.tag}</span>
              </div>

              <div className="p-4 md:p-6">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {data.spotlight.fields.map(([label, value, hot], i) => (
                    <div key={label} style={{ transitionDelay: `${0.45 + i * 0.06}s` }} className={`transition duration-700 ${spot.seen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                      <span className="block text-[10px] font-bold text-slate-400">{label}</span>
                      <span className={`mt-1 block truncate rounded-lg border border-solid px-2.5 py-2 text-xs text-[#101d3d] ${hot ? "border-[#e30613] bg-red-50 font-bold" : "border-slate-200 bg-slate-50"}`}>{value}</span>
                    </div>
                  ))}
                </div>

                {/* progress steps */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-0 border-t border-solid border-slate-200 pt-4">
                  {data.spotlight.steps.map((step, i) => (
                    <span key={step} className="inline-flex items-center gap-2">
                      <span style={{ transitionDelay: `${1.1 + i * 0.3}s` }} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition duration-700 ${spot.seen ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                        <Check size={12} /> {step}
                      </span>
                      {i < data.spotlight.steps.length - 1 && <span aria-hidden="true" className="hidden h-px w-4 bg-slate-300 sm:block" />}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data</p>

            <div className="mt-4 flex flex-wrap justify-center gap-2 xl:hidden">
              {data.spotlight.notes.map((note) => (
                <span key={note} className="rounded-full border border-solid border-[#ffd65a]/40 px-3 py-1 font-hand text-sm text-[#ffd65a]">{note}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. ONE SYSTEM (white) — hub & spoke layout ===== */}
      <section ref={system.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <Title center seen={system.seen} eyebrow="ONE CONNECTED SYSTEM" text="One system," mark="every department." />
            <p className={`m-0! mx-auto! mt-5! max-w-2xl text-base leading-7 text-slate-600! ${rise(system.seen)}`}>
              Every team works on the same data, so nobody asks another department for a number.
            </p>
          </div>

          <div className="relative mt-14 flex flex-col items-center gap-8 md:flex-row md:items-center">
            {/* hub */}
            <div style={{ transitionDelay: "0.2s" }} className={`relative mx-auto w-56 shrink-0 rounded-3xl bg-[#0b1630] p-6 text-center text-white shadow-2xl ${pop(system.seen)}`}>
              <span className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-[#2563eb] to-[#e30613] opacity-30 blur-xl" />
              <span className="mx-auto grid size-14 animate-bob place-items-center rounded-2xl bg-[#e30613] motion-reduce:animate-none"><Building2 size={24} /></span>
              <b className="mt-3 block font-hand text-2xl">AutoBook</b>
              <span className="mt-1 block text-[11px] leading-relaxed text-slate-300">One system for your whole dealership</span>
            </div>

            {/* spokes */}
            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
              {data.dms.map(([label, route], i) => (
                <div key={label} style={{ transitionDelay: `${0.3 + i * 0.07}s` }} className={pop(system.seen)}>
                  <AppLink route={route} className="group box-border flex h-full items-center gap-2 rounded-xl border border-solid border-slate-200 bg-white px-3 py-3 text-left text-xs font-bold text-[#101d3d] no-underline shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-lg">
                    <i className="size-2 shrink-0 rounded-full bg-[#e30613] transition group-hover:scale-150" />
                    {label}
                  </AppLink>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. WORKFLOWS (navy, curved top) — bento-ish grid ===== */}
      <section ref={work.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Title dark seen={work.seen} eyebrow="WORKFLOWS" text="Dealer workflows," mark="covered." />
            <AppLink route="platform" className={`inline-flex items-center gap-2 text-sm font-bold text-[#ffd65a]! no-underline ${rise(work.seen)}`}>
              See all modules <ArrowRight size={16} />
            </AppLink>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.workflows.map(([Icon, name, copy], i) => (
              <div key={name} style={{ transitionDelay: `${0.15 + i * 0.1}s` }} className={rise(work.seen)}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-solid border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-2 hover:border-[#e30613]/60 sm:p-6">
                  {/* glow on hover */}
                  <span className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-[#e30613]/0 blur-2xl transition duration-500 group-hover:bg-[#e30613]/30" />
                  <span className="relative grid size-12 place-items-center rounded-2xl bg-[#e30613] text-white shadow-lg shadow-red-900/30 transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={21} />
                  </span>
                  <h3 className="relative m-0! mt-4! font-hand text-xl! leading-tight! text-white! sm:text-2xl!">{name}</h3>
                  <p className="relative m-0! mt-2! text-sm leading-6 text-slate-300!">{copy}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. A DAY (white) — horizontal timeline cards ===== */}
      <section ref={day.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Title center seen={day.seen} eyebrow="A DAY AT YOUR DEALERSHIP" text="Your day," mark="on one system." />

          <div className="relative mt-14">
            {/* animated dotted track */}
            <svg aria-hidden="true" className="absolute left-0 top-[2.25rem] hidden h-4 w-full overflow-visible lg:block">
              <line x1="10%" y1="8" x2="90%" y2="8" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 14" />
              <circle cy="8" r="7" fill="#e30613">
                <animate attributeName="cx" values="10%;90%" dur="6s" repeatCount="indefinite" />
              </circle>
            </svg>

            <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data.day.map(([time, name, copy, Icon], i) => (
                <div key={name} style={{ transitionDelay: `${0.15 + i * 0.18}s` }} className={rise(day.seen)}>
                  <div className="group h-full rounded-3xl border border-solid border-slate-200 bg-gradient-to-b from-white to-slate-50 p-5 text-center transition duration-300 hover:-translate-y-2 hover:border-[#e30613]/40 hover:shadow-xl">
                    <span className="relative mx-auto grid size-16 place-items-center rounded-2xl bg-white text-[#e30613] shadow-md ring-4 ring-red-50 transition duration-300 group-hover:scale-110">
                      <Icon size={28} />
                    </span>
                    <span className="mt-4 inline-block rounded-full bg-[#e30613] px-3 py-0.5 text-[11px] font-bold text-white">{time}</span>
                    <h3 className="m-0! mt-3! font-hand text-xl! text-[#101d3d]! sm:text-2xl!">{name}</h3>
                    <p className="m-0! mt-2! text-sm leading-6 text-slate-600!">{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 6. GET STARTED + others + brands (light) ===== */}
      <section ref={more.ref} className="bg-[#f4f7fc] px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Title seen={more.seen} eyebrow="GET STARTED" text="Start with" mark="these." />
          <p className={`m-0! mt-4! text-base text-slate-600! ${rise(more.seen)}`}>A good place to start. Add more when you are ready.</p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {data.start.map(([Icon, name, copy, route], i) => (
              <div key={name} style={{ transitionDelay: `${0.15 + i * 0.1}s` }} className={rise(more.seen)}>
                <AppLink route={route} className="group box-border flex h-full items-center gap-4 rounded-2xl border border-solid border-slate-200 bg-white p-5 no-underline shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-lg">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-red-50 text-[#e30613] transition duration-300 group-hover:rotate-6 group-hover:bg-[#e30613] group-hover:text-white"><Icon size={22} /></span>
                  <span>
                    <b className="block text-sm text-[#101d3d]">{name}</b>
                    <span className="mt-1 block text-xs text-slate-600">{copy}</span>
                  </span>
                </AppLink>
              </div>
            ))}
          </div>

          {/* other industries */}
          <div className="mt-16">
            <p className="m-0! mb-6! text-xs font-bold tracking-[0.16em] text-slate-500!">OTHER INDUSTRIES WE SERVE</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {others.map((item, i) => (
                <div key={item.route} style={{ transitionDelay: `${0.15 + i * 0.1}s` }} className={rise(more.seen)}>
                  <AppLink route={item.route} className="group box-border flex h-full items-center justify-between gap-3 rounded-2xl border border-solid border-slate-200 bg-white p-5 no-underline transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-lg">
                    <span>
                      <b className="block font-hand text-xl text-[#101d3d]">{item.label}</b>
                      <span className="mt-1 block text-xs text-slate-600">{item.copy}</span>
                    </span>
                    <ArrowRight size={18} className="shrink-0 text-[#e30613] transition duration-300 group-hover:translate-x-1" />
                  </AppLink>
                </div>
              ))}
            </div>
          </div>

          {/* brand marquee */}
          <div className="mt-16">
            <p className="m-0! mb-8! text-center text-xs font-bold tracking-[0.16em] text-slate-500!">BUILT FOR DEALERSHIPS OF INDIA'S LEADING BRANDS</p>
            <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
              <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused] motion-reduce:animate-none">
                {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((logo, i) => (
                  <div key={`${logo}-${i}`} className="shrink-0 pr-6 sm:pr-12 md:pr-20" aria-hidden={i >= brandLogos.length}>
                    <img src={`/brands/${logo}.webp`} alt={logo} className="block h-10 w-16 object-contain opacity-70 transition hover:opacity-100 sm:h-14 sm:w-24 md:h-20 md:w-32" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* closing CTA */}
          <div className="relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-br from-[#003399] via-[#0b1630] to-[#101d3d] px-6 py-10 md:px-10">
            <div aria-hidden="true" className="absolute -right-10 -top-10 size-48 animate-pulse rounded-full bg-[#e30613]/30 blur-3xl motion-reduce:animate-none" />
            <div aria-hidden="true" className="absolute -bottom-10 -left-10 size-48 animate-pulse rounded-full bg-[#2563eb]/30 blur-3xl motion-reduce:animate-none" />
            <div className="relative flex flex-wrap items-center justify-between gap-5">
              <div>
                <h2 className="m-0! font-hand text-3xl! text-white! md:text-4xl!">See it on your own dealership.</h2>
                <p className="m-0! mt-2! text-sm text-slate-300!">A 20-minute walkthrough. No pressure, no jargon.</p>
              </div>
              <AppLink route="contact" className="group inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline shadow-lg shadow-red-900/30 transition duration-300 hover:-translate-y-1">
                Book a free demo <ArrowRight size={16} className="transition duration-300 group-hover:translate-x-1" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}