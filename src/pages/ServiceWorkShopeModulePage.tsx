import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  House,
  LayoutGrid,
  Wrench,
  CalendarCheck,
  ClipboardCheck,
  ClipboardList,
  Calculator,
  PackageSearch,
  Truck,
  Users,
  Package,
  ReceiptText,
  CarFront,
  Clock,
  ShieldCheck,
  BellRing,
  MessageCircle,
  Settings,
  X,
  BadgeCheck,
  Gauge,
} from "lucide-react";
import { AppLink } from "../components/Link";
import { brandLogos } from "../data/navigation";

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

// small label + handwriting heading
function Title({ eyebrow, text, mark, seen, dark = false, center = false }: { eyebrow: string; text: string; mark: string; seen: boolean; dark?: boolean; center?: boolean }) {
  return (
    <div className={`${reveal(seen)} ${center ? "text-center" : ""}`}>
      <p className={`m-0! text-xs font-bold tracking-[0.2em] ${dark ? "text-[#ffd65a]!" : "text-[#003399]!"}`}>{eyebrow}</p>
      <h2 className={`m-0! mt-4! font-hand text-4xl! leading-tight! md:text-5xl! ${dark ? "text-white!" : "text-[#101d3d]!"}`}>
        {text} <Mark seen={seen} dark={dark}>{mark}</Mark>
      </h2>
    </div>
  );
}

const glow = (
  <>
    <div className="absolute -left-24 top-10 size-80 animate-pulse rounded-full bg-[#2563eb]/25 blur-3xl motion-reduce:animate-none" />
    <div className="absolute -right-24 bottom-0 size-80 animate-pulse rounded-full bg-[#e30613]/20 blur-3xl motion-reduce:animate-none" />
  </>
);


/* ---------- content (change the text here) ---------- */

const introPoints = [
  "Every job card, from booking to delivery, in one place",
  "Technicians, spare parts and estimates linked together",
  "Customers kept informed without a single phone call",
];

const stages = [
  ["Booked", "bg-blue-500", [["MH-12 AB 4021", "Full service"], ["GJ-03 CD 1180", "AC check"]]],
  ["In workshop", "bg-amber-500", [["GJ-01 EF 7712", "Brake work"], ["MH-14 GH 2290", "Engine tune-up"], ["RJ-14 JK 5531", "Clutch repair"]]],
  ["Waiting for parts", "bg-purple-500", [["GJ-05 LM 3308", "Suspension"]]],
  ["Ready", "bg-emerald-500", [["MH-12 NP 9024", "Wash and polish"], ["GJ-06 QR 6617", "Wheel alignment"]]],
  ["Delivered", "bg-slate-500", [["GJ-03 ST 1405", "Periodic service"]]],
] as const;

const journey = [
  [CalendarCheck, "Appointment", "The customer books a slot. The workshop sees the day's load before it starts."],
  [ClipboardCheck, "Inspection", "A job card is opened with the vehicle's condition and the customer's complaints."],
  [Calculator, "Estimate approved", "Parts and labour are quoted. The work starts once the customer approves."],
  [Wrench, "Repair and parts", "The technician works on the job and spare parts are issued against the job card."],
  [Truck, "Delivery", "The final bill is made, the vehicle is delivered and feedback is collected."],
] as const;

const jobSteps = ["Booked", "In workshop", "Waiting for parts", "Ready", "Delivered"] as const;

const jobPoints = [
  [ClipboardList, "One job card", "Complaints, work done, parts used and charges all stay on one card."],
  [Users, "Technician assigned", "Give each job to a technician and see who is busy and who is free."],
  [PackageSearch, "Parts on the card", "Parts are issued against the job, so stock and billing always match."],
  [BellRing, "Customer updates", "Tell the customer when the vehicle is ready, without a phone call."],
] as const;

const features = [
  [CalendarCheck, "Service appointments", "Customers book a slot and the workshop plans the day ahead."],
  [ClipboardList, "Job cards", "Open, track and close every job on one clear card."],
  [Users, "Technician allocation", "Share the work fairly and see every technician's jobs."],
  [PackageSearch, "Spare parts issue", "Issue parts against a job card and keep stock accurate."],
  [Calculator, "Estimates and billing", "Quote before the work and bill without re-typing anything."],
  [Gauge, "Service reminders", "Remind customers when the next service is due, so they come back."],
] as const;

const oldWay = [
  "Job details written on paper slips and easily lost",
  "Customers keep calling to ask whether the vehicle is ready",
  "Parts used are noted late, so bills go out wrong",
];

const newWay = [
  "Every job is a digital card with its full history",
  "The customer is told automatically when the vehicle is ready",
  "Parts are issued on the card, so the bill is right the first time",
];

const relatedModules = [
  [Users, "Sales & CRM", "Enquiries, quotations and bookings.", "mod-sales-crm"],
  [Package, "Purchase & Inventory", "Stock, purchase requests and approvals.", "mod-purchase-inventory"],
  [ReceiptText, "Finance & Banking", "GST billing, invoices and live reports.", "mod-finance-banking"],
  [CarFront, "Vehicle & Gate", "Every vehicle visible, start to finish.", "mod-vehicle-gate"],
  [Clock, "HR & Payroll", "Attendance, salaries and incentives.", "mod-hr-payroll"],
  [ShieldCheck, "Role-based access", "The right people see the right data.", "contact"],
] as const;

/* ---------- a small car on a lift, drawn with SVG (wheels and gear turn) ---------- */

function CarOnLift() {
  const spin = { transformBox: "fill-box", transformOrigin: "center" } as const;
  return (
    <svg viewBox="0 0 340 190" role="img" aria-label="A car on a workshop lift" className="h-auto w-full">
      {/* lift posts and platform */}
      <rect x="40" y="70" width="10" height="100" rx="3" fill="#475569" />
      <rect x="290" y="70" width="10" height="100" rx="3" fill="#475569" />
      <rect x="20" y="168" width="300" height="8" rx="4" fill="#334155" />
      <rect x="50" y="134" width="240" height="8" rx="4" fill="#94a3b8" />

      {/* car, floating slightly */}
      <g className="animate-bob motion-reduce:animate-none">
        <path d="M62 128 L74 104 Q80 92 96 90 L132 88 L156 66 Q162 60 172 60 L218 60 Q228 60 236 68 L254 90 L268 94 Q282 98 284 112 L284 128 Z" fill="#e30613" />
        <path d="M142 88 L162 68 L190 68 L190 88 Z" fill="#dbeafe" />
        <path d="M198 68 L220 68 L240 88 L198 88 Z" fill="#dbeafe" />
        <rect x="270" y="104" width="14" height="8" rx="3" fill="#ffd65a" />
        <rect x="62" y="108" width="8" height="8" rx="2" fill="#fca5a5" />
        {[110, 232].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="128" r="17" fill="#0f172a" />
            <g className="animate-spin" style={{ ...spin, animationDuration: "1.6s" }}>
              <circle cx={cx} cy="128" r="9" fill="#cbd5e1" />
              <path d={`M${cx} 120 V136 M${cx - 8} 128 H${cx + 8}`} stroke="#475569" strokeWidth="3" />
            </g>
          </g>
        ))}
      </g>

      {/* turning gear under the car */}
      <g className="animate-spin" style={{ ...spin, animationDuration: "6s" }}>
        <circle cx="170" cy="156" r="10" fill="none" stroke="#ffd65a" strokeWidth="5" strokeDasharray="4 3" />
        <circle cx="170" cy="156" r="3" fill="#ffd65a" />
      </g>
    </svg>
  );
}

/* ---------- the page ---------- */

export function ServiceWorkshopModulePage() {
  const intro = useSeen();
  const board = useSeen();
  const steps = useSeen();
  const job = useSeen();
  const feat = useSeen();
  const compare = useSeen();
  const more = useSeen();

  // interactive job card: which stage the job is in
  const [stage, setStage] = useState(1);

  return (
    <>
      {/* breadcrumb: a gray bar under the header, with icons */}
            <nav aria-label="Breadcrumb" className="overflow-x-auto border-0 border-b border-solid border-slate-200 bg-slate-100 px-4 py-2">
        <ol className="m-0 mx-auto flex max-w-6xl list-none flex-nowrap items-center gap-0 p-0 sm:gap-1">
          <li>
            <AppLink route="home" className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-1 py-1 text-xs font-bold text-[#101d3d] no-underline transition hover:bg-slate-200 sm:gap-2 sm:px-2 sm:text-sm">
              <span className="grid size-7 place-items-center rounded-full bg-[#003399] text-white sm:size-8"><House size={16} /></span>
              Home
            </AppLink>
          </li>
          <li aria-hidden="true" className="text-slate-300"><ChevronRight size={16} /></li>
          <li className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#101d3d] sm:gap-2 sm:px-2 sm:text-sm">
            <LayoutGrid size={16} className="text-slate-400" />
            Modules
          </li>
          <li aria-hidden="true" className="text-slate-300"><ChevronRight size={16} /></li>
          <li aria-current="page" className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#003399] sm:gap-2 sm:px-2 sm:text-sm">
            <Wrench size={16} />
            Service &amp; Workshop
          </li>
        </ol>
      </nav>
      
      {/* 1. hero: image first, right under the header (white) */}
      <section ref={intro.ref} className="relative overflow-hidden bg-white px-4 py-16 text-center md:py-24">
        <div className={`mx-auto max-w-3xl ${reveal(intro.seen)}`}>
          <h1 className="m-0! font-hand text-4xl! leading-tight! text-[#101d3d]! md:text-6xl!">
            See Service &amp; Workshop <Mark seen={intro.seen}>in action</Mark>
          </h1>
          <p className="m-0! mx-auto! mt-5! max-w-xl text-base leading-7 text-slate-600!">
            From the first booking to the final delivery, run your workshop without paper slips.
          </p>
        </div>

        <div style={{ transitionDelay: "0.3s" }} className={`relative mx-auto mt-12 grid max-w-5xl items-center gap-10 overflow-hidden rounded-3xl bg-[#0b1630] p-6 text-left md:grid-cols-2 md:p-12 ${reveal(intro.seen)}`}>
          <div className="absolute -right-16 -top-16 size-72 animate-pulse rounded-full bg-[#e30613]/30 blur-3xl motion-reduce:animate-none" />
          <div className="absolute -bottom-20 -left-16 size-72 animate-pulse rounded-full bg-[#2563eb]/30 blur-3xl motion-reduce:animate-none" />

          <div className="relative order-2 md:order-1">
            <span className="inline-block rounded-full bg-[#e30613] px-3 py-1 text-[11px] font-bold tracking-widest text-white">FOR WORKSHOPS</span>
            <h2 className="m-0! mt-4! font-hand text-3xl! leading-tight! text-white! md:text-5xl!">Every job, from booking to delivery.</h2>
            <ul className="m-0 mt-6 grid list-none gap-3 p-0">
              {introPoints.map((point, i) => (
                <li key={point} style={{ transitionDelay: `${0.6 + i * 0.2}s` }} className={`flex items-center gap-3 text-sm text-slate-200 ${reveal(intro.seen)}`}>
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#e30613] text-white"><Check size={14} /></span>
                  {point}
                </li>
              ))}
            </ul>
            <AppLink route="contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e30613] px-6 py-3 text-sm font-bold text-white! no-underline transition duration-300 hover:-translate-y-1">
              Book a demo <ArrowRight size={16} />
            </AppLink>
          </div>

          <div className="relative order-1 mx-auto w-full max-w-md py-6 md:order-2">
            <div className="rounded-3xl border border-solid border-white/10 bg-white/5 p-4">
              <CarOnLift />
            </div>
            <span className="absolute -top-1 left-0 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <ClipboardCheck size={13} className="text-[#e30613]" /> Job card opened
            </span>
            <span style={{ animationDelay: "0.5s" }} className="absolute right-0 top-1/3 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <Settings size={13} className="text-amber-600" /> In workshop
            </span>
            <span style={{ animationDelay: "1s" }} className="absolute bottom-0 left-4 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <MessageCircle size={13} className="text-emerald-600" /> Customer informed
            </span>
          </div>
        </div>
      </section>

      {/* 2. job board (navy, curved top) */}
      <section ref={board.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark center seen={board.seen} eyebrow="THE WORKSHOP FLOOR" text="Every job," mark="one board." />

          <div className="mt-10 overflow-x-auto rounded-3xl bg-white p-4 shadow-2xl md:p-6">
            <div className="grid min-w-[900px] grid-cols-5 gap-4">
              {stages.map(([name, dot, cards], col) => (
                <div key={name}>
                  <div className="flex items-center justify-between border-0 border-b border-solid border-slate-200 pb-2 text-xs font-bold text-[#101d3d]">
                    <span className="flex items-center gap-2"><i className={`size-2 rounded-full ${dot}`} />{name}</span>
                    <span className="text-slate-400">{cards.length}</span>
                  </div>
                  <div className="mt-3 grid gap-2">
                    {cards.map(([plate, work], i) => (
                      <div
                        key={plate}
                        style={{ transitionDelay: `${0.3 + col * 0.12 + i * 0.1}s` }}
                        className={`rounded-xl border border-solid border-slate-200 bg-slate-50 p-3 transition duration-700 ${board.seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                      >
                        <b className="block text-xs text-[#101d3d]">{plate}</b>
                        <span className="mt-1 block text-[11px] text-slate-500">{work}</span>
                        <span className="mt-2 block h-1 overflow-hidden rounded-full bg-slate-200">
                          <span className={`block h-full rounded-full ${dot} transition-all duration-1000 ease-out`} style={{ width: board.seen ? `${(col + 1) * 20}%` : "0%", transitionDelay: `${0.8 + i * 0.1}s` }} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data</p>
        </div>
      </section>

      {/* 3. journey (white) */}
      <section ref={steps.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl text-center">
          <Title center seen={steps.seen} eyebrow="THE SERVICE PATH" text="From booking to" mark="delivery." />
          <p className={`m-0! mx-auto! mt-5! max-w-2xl text-base leading-7 text-slate-600! ${reveal(steps.seen)}`}>
            Every vehicle follows the same path, and everyone in the workshop can see where it is.
          </p>

          <div className="relative mt-14">
            <svg aria-hidden="true" className="absolute left-0 top-8 hidden h-4 w-full overflow-visible lg:block">
              <line x1="10%" y1="8" x2="90%" y2="8" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 12" />
              <circle cy="8" r="7" fill="#e30613">
                <animate attributeName="cx" values="10%;90%" dur="5s" repeatCount="indefinite" />
              </circle>
            </svg>

            <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {journey.map(([Icon, name, copy], i) => (
                <div key={name} style={{ transitionDelay: `${0.2 + i * 0.2}s` }} className={reveal(steps.seen)}>
                  <span className="relative mx-auto grid size-16 place-items-center rounded-2xl border border-solid border-slate-200 bg-white text-[#e30613] shadow-lg">
                    <Icon size={28} />
                    <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-[#e30613] text-[10px] font-bold text-white">{i + 1}</span>
                  </span>
                  <h3 className="m-0! mt-4! font-hand text-2xl! text-[#101d3d]!">{name}</h3>
                  <p className="m-0! mt-2! text-sm leading-6 text-slate-600!">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. track a job (navy, curved top) */}
      <section ref={job.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Title dark seen={job.seen} eyebrow="JOB CARD" text="Track every job," mark="step by step." />
            <ul className="m-0 mt-8 grid list-none gap-3 p-0">
              {jobPoints.map(([Icon, name, copy], i) => (
                <li key={name} style={{ transitionDelay: `${0.3 + i * 0.15}s` }} className={reveal(job.seen)}>
                  <div className="flex items-start gap-3 rounded-2xl border border-solid border-white/10 bg-white/5 p-4 transition duration-300 hover:translate-x-2 hover:border-[#e30613]">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#e30613] text-white"><Icon size={18} /></span>
                    <span>
                      <b className="block text-sm text-white">{name}</b>
                      <span className="mt-1 block text-xs leading-5 text-slate-300">{copy}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ transitionDelay: "0.4s" }} className={reveal(job.seen)}>
            <div className="rounded-3xl bg-white p-5 shadow-2xl md:p-6">
              <div className="flex items-center justify-between gap-2">
                <b className="text-sm text-[#101d3d]">Job card · GJ-01 EF 7712</b>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-700">{jobSteps[stage]}</span>
              </div>
              <p className="m-0! mt-2! text-xs text-slate-500!">Brake work · Technician: Ramesh</p>

              {/* progress bar for the five stages */}
              <div className="mt-5 flex items-center">
                {jobSteps.map((name, i) => (
                  <div key={name} className="flex flex-1 items-center last:flex-none">
                    <span className={`grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-bold transition-colors duration-500 ${i <= stage ? "bg-[#e30613] text-white" : "bg-slate-200 text-slate-500"}`}>
                      {i < stage ? <Check size={12} /> : i + 1}
                    </span>
                    {i < jobSteps.length - 1 && <span className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i < stage ? "bg-[#e30613]" : "bg-slate-200"}`} />}
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[9px] text-slate-500">
                {jobSteps.map((name) => <span key={name} className="w-12 text-center first:text-left last:text-right">{name}</span>)}
              </div>

              <div className="mt-5 grid gap-2 text-xs text-[#101d3d]">
                {[["Front brake pads", "₹ 2,400"], ["Labour", "₹ 800"], ["Wheel alignment", "₹ 600"]].map(([item, price]) => (
                  <div key={item} className="flex justify-between rounded-lg border border-solid border-slate-200 bg-slate-50 px-3 py-2.5"><span>{item}</span><b>{price}</b></div>
                ))}
              </div>

              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => setStage(0)} className="flex-1 cursor-pointer rounded-lg border border-solid border-slate-300 bg-white py-2.5 text-xs font-bold text-[#101d3d]">Reset</button>
                <button
                  type="button"
                  disabled={stage === jobSteps.length - 1}
                  onClick={() => setStage((s) => Math.min(s + 1, jobSteps.length - 1))}
                  className="flex-1 cursor-pointer rounded-lg border-0 bg-[#e30613] py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Move to next stage
                </button>
              </div>
              {stage === jobSteps.length - 1 && (
                <div className="mt-3 flex animate-rise items-center gap-2 rounded-lg border border-solid border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-700">
                  <BadgeCheck size={14} /> Delivered. Feedback request sent to the customer.
                </div>
              )}
            </div>
            <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data. Try the buttons.</p>
          </div>
        </div>
      </section>

      {/* 5. top features (white) */}
      <section ref={feat.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Title seen={feat.seen} eyebrow="FEATURES" text="Top features," mark="dealer-ready." />
            <AppLink route="contact" className={`inline-flex items-center gap-2 text-sm font-bold text-[#e30613]! no-underline ${reveal(feat.seen)}`}>
              See them in a demo <ArrowRight size={16} />
            </AppLink>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {features.map(([Icon, name, copy], i) => (
              <div key={name} style={{ transitionDelay: `${0.2 + i * 0.12}s` }} className={reveal(feat.seen)}>
                <article className="group box-border h-full rounded-2xl border border-solid border-slate-200 bg-slate-50 p-4 sm:rounded-3xl sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-[#e30613] hover:shadow-xl">
                  <span className="grid size-12 place-items-center rounded-xl bg-[#101d3d] text-white transition duration-300 group-hover:rotate-6 group-hover:bg-[#e30613]">
                    <Icon size={22} />
                  </span>
                  <h3 className="m-0! mt-4! font-hand text-2xl! text-[#101d3d]!">{name}</h3>
                  <p className="m-0! mt-2! text-sm leading-6 text-slate-600!">{copy}</p>
                </article>
              </div>
            ))}
          </div>

          <div style={{ transitionDelay: "0.9s" }} className={`mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#101d3d] px-6 py-4 ${reveal(feat.seen)}`}>
            <b className="font-hand text-xl text-white">A busier workshop, with less running around.</b>
            <AppLink route="contact" className="text-sm font-bold text-[#ffd65a]! no-underline">Book a demo →</AppLink>
          </div>
        </div>
      </section>

      {/* 6. paper vs AutoBook (navy, curved top) */}
      <section ref={compare.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-5xl">
          <Title dark center seen={compare.seen} eyebrow="TODAY VS AUTOBOOK" text="Less paper," mark="more cars out." />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div style={{ transitionDelay: "0.2s" }} className={reveal(compare.seen)}>
              <div className="box-border h-full rounded-3xl border border-dashed border-white/30 bg-white/5 p-6">
                <span className="text-[11px] font-bold tracking-widest text-slate-400">TODAY</span>
                <h3 className="m-0! mt-2! font-hand text-2xl! text-white!">Slips and phone calls</h3>
                <ul className="m-0 mt-5 grid list-none gap-3 p-0">
                  {oldWay.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red-500/20 text-red-400"><X size={12} /></span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div style={{ transitionDelay: "0.4s" }} className={reveal(compare.seen)}>
              <div className="box-border h-full rounded-3xl border-0 border-t-4 border-solid border-t-[#e30613] bg-white p-6 shadow-2xl">
                <span className="text-[11px] font-bold tracking-widest text-[#003399]">WITH AUTOBOOK</span>
                <h3 className="m-0! mt-2! font-hand text-2xl! text-[#101d3d]!">One digital job card</h3>
                <ul className="m-0 mt-5 grid list-none gap-3 p-0">
                  {newWay.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600"><Check size={12} /></span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. one need, one module + brands (light blue-white) */}
      <section ref={more.ref} className="bg-[#f4f7fc] px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div>
            <Title seen={more.seen} eyebrow="MORE MODULES" text="One need," mark="one module." />
            <p className={`m-0! mt-4! text-base text-slate-600! ${reveal(more.seen)}`}>Add more when you are ready. They all share the same data.</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedModules.map(([Icon, name, copy, route], i) => (
              <div key={name} style={{ transitionDelay: `${0.2 + i * 0.1}s` }} className={reveal(more.seen)}>
                <AppLink route={route} className="group box-border flex h-full items-center gap-4 rounded-2xl border border-solid border-slate-200 bg-white p-4 no-underline transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-lg">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-red-50 text-[#e30613] transition duration-300 group-hover:bg-[#e30613] group-hover:text-white">
                    <Icon size={22} />
                  </span>
                  <span>
                    <b className="block text-sm text-[#101d3d]">{name}</b>
                    <span className="mt-1 block text-xs text-slate-600">{copy}</span>
                  </span>
                </AppLink>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <p className="m-0! mb-8! text-center text-xs font-bold tracking-[0.16em] text-slate-500!">
              BUILT FOR DEALERSHIPS OF INDIA'S LEADING BRANDS
            </p>
            <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
              <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused] motion-reduce:animate-none">
                {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((logo, i) => (
                  <div key={`${logo}-${i}`} className="shrink-0 pr-6 sm:pr-12 md:pr-20" aria-hidden={i >= brandLogos.length}>
                    <img src={`/brands/${logo}.webp`} alt={logo} className="block h-10 w-16 object-contain sm:h-14 sm:w-24 md:h-20 md:w-32" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}