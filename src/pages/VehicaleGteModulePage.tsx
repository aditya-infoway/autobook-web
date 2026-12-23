import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  House,
  LayoutGrid,
  CarFront,
  DoorOpen,
  ClipboardCheck,
  ScanLine,
  MapPin,
  History,
  KeyRound,
  ShieldCheck,
  Users,
  Package,
  ReceiptText,
  Wrench,
  Clock,
  BadgeCheck,
  X,
  FileCheck,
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
  "Every vehicle entry and exit logged at the gate",
  "A vehicle leaves only after every check is done",
  "Know which vehicle is inside, and where it is",
];

const gateStats = [
  ["Inside now", "38", "border-t-[#003399]"],
  ["Entered today", "14", "border-t-emerald-500"],
  ["Exited today", "9", "border-t-amber-500"],
  ["Awaiting clearance", "3", "border-t-[#e30613]"],
] as const;

const gateRows = [
  ["MH-12 NP 9024", "Delivery", "10:05", "-", "Awaiting clearance", "bg-amber-50 text-amber-700"],
  ["GJ-01 EF 7712", "Service", "09:20", "-", "Inside", "bg-blue-50 text-blue-700"],
  ["GJ-06 QR 6617", "Service", "08:50", "12:40", "Exited", "bg-emerald-50 text-emerald-700"],
  ["MH-14 GH 2290", "Test drive", "11:10", "-", "Inside", "bg-blue-50 text-blue-700"],
  ["RJ-14 JK 5531", "New stock", "07:45", "-", "Inside", "bg-blue-50 text-blue-700"],
] as const;

const journey = [
  [ScanLine, "Vehicle arrives", "A vehicle reaches the gate for delivery, service, stock or a test drive."],
  [ClipboardCheck, "Entry logged", "The gate records the vehicle, the purpose and the time in."],
  [MapPin, "Inside the premises", "Everyone can see whether the vehicle is in the showroom or the workshop."],
  [FileCheck, "Clearance check", "Billing, payment and documents are checked before the vehicle may leave."],
  [DoorOpen, "Exit", "The gate pass is released and the time out is recorded."],
] as const;

const checkItems = ["Invoice cleared", "Payment received", "Pre-delivery inspection done", "Documents handed over"] as const;

const jobPoints = [
  [ClipboardCheck, "Entry and exit log", "Every movement is recorded with the time, so nothing goes unseen."],
  [KeyRound, "Gate pass", "A vehicle leaves only when its gate pass is released."],
  [FileCheck, "Clearance checklist", "Billing, payment and documents are confirmed before exit."],
  [History, "Movement history", "See where a vehicle has been, and when, at any time."],
] as const;

const features = [
  [ClipboardCheck, "Entry and exit log", "Record every vehicle in and out, with purpose and time."],
  [KeyRound, "Gate pass", "Release a gate pass only after all clearances are done."],
  [MapPin, "Vehicle status", "Know whether a vehicle is inside, outside or awaiting clearance."],
  [FileCheck, "Delivery clearance", "Make sure billing, payment and documents are complete first."],
  [CarFront, "Test-drive vehicles", "Track demo and test-drive vehicles going out and coming back."],
  [History, "Movement history", "Keep a clear history of every vehicle's movements."],
] as const;

const oldWay = [
  "Entries and exits noted in a gate register that is easy to miss",
  "Nobody is sure whether a vehicle is cleared to leave",
  "Finding where a vehicle is means walking around or calling",
];

const newWay = [
  "Every entry and exit is logged digitally, with the time",
  "A vehicle leaves only after its clearance checklist is complete",
  "The status of every vehicle is visible on one screen",
];

const relatedModules = [
  [Users, "Sales & CRM", "Enquiries, quotations and bookings.", "mod-sales-crm"],
  [Package, "Purchase & Inventory", "Stock, purchase requests and approvals.", "mod-purchase-inventory"],
  [ReceiptText, "Finance & Banking", "GST billing, invoices and live reports.", "mod-finance-banking"],
  [Wrench, "Service & Workshop", "Job cards, technicians and parts.", "mod-service-workshop"],
  [Clock, "HR & Payroll", "Attendance, salaries and incentives.", "mod-hr-payroll"],
  [ShieldCheck, "Role-based access", "The right people see the right data.", "contact"],
] as const;

/* ---------- a gate barrier with a car driving through, drawn with SVG ---------- */

function GateVisual() {
  return (
    <svg viewBox="0 0 340 190" role="img" aria-label="A car passing through a gate barrier" className="h-auto w-full">
      {/* road */}
      <rect x="0" y="150" width="340" height="14" rx="4" fill="#334155" />
      <path d="M10 157 H330" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="14 12" />

      {/* gate post and booth */}
      <rect x="40" y="70" width="46" height="80" rx="6" fill="#475569" />
      <rect x="48" y="80" width="30" height="22" rx="3" fill="#bfdbfe" />
      <circle cx="63" cy="118" r="5" fill="#34d399">
        <animate attributeName="fill" values="#34d399;#e30613;#34d399" dur="6s" repeatCount="indefinite" />
      </circle>

      {/* barrier arm that lifts when the car arrives */}
      <g>
        <animateTransform attributeName="transform" type="rotate" values="0 86 96;0 86 96;-35 86 96;-35 86 96;0 86 96" keyTimes="0;0.2;0.35;0.8;1" dur="6s" repeatCount="indefinite" />
        <rect x="86" y="92" width="150" height="8" rx="4" fill="#ffffff" />
        <rect x="120" y="92" width="22" height="8" fill="#e30613" />
        <rect x="164" y="92" width="22" height="8" fill="#e30613" />
        <rect x="208" y="92" width="22" height="8" fill="#e30613" />
      </g>

      {/* car drives through */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="-140 0;-140 0;60 0;60 0;260 0" keyTimes="0;0.15;0.5;0.6;1" dur="6s" repeatCount="indefinite" />
        <path d="M130 148 L140 126 Q145 116 158 114 L186 112 L204 96 Q209 92 217 92 L250 92 Q258 92 264 98 L278 114 L292 118 Q302 121 304 132 L304 148 Z" fill="#e30613" />
        <path d="M192 112 L208 98 L230 98 L230 112 Z" fill="#dbeafe" />
        <path d="M236 98 L252 98 L268 112 L236 112 Z" fill="#dbeafe" />
        <rect x="292" y="126" width="12" height="7" rx="3" fill="#ffd65a" />
        <circle cx="160" cy="148" r="12" fill="#0f172a" /><circle cx="160" cy="148" r="5" fill="#cbd5e1" />
        <circle cx="262" cy="148" r="12" fill="#0f172a" /><circle cx="262" cy="148" r="5" fill="#cbd5e1" />
      </g>
    </svg>
  );
}

/* ---------- the page ---------- */

export function VehicleGateModulePage() {
  const intro = useSeen();
  const board = useSeen();
  const steps = useSeen();
  const job = useSeen();
  const feat = useSeen();
  const compare = useSeen();
  const more = useSeen();

  // gate pass mock: the car can leave only when every check is ticked
  const [checks, setChecks] = useState<boolean[]>([true, true, false, false]);
  const [released, setReleased] = useState(false);
  const allDone = checks.every(Boolean);
  const toggleCheck = (i: number) => {
    setReleased(false);
    setChecks((list) => list.map((v, n) => (n === i ? !v : v)));
  };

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
            <CarFront size={16} />
            Vehicle &amp; Gate
          </li>
        </ol>
      </nav>

      {/* 1. hero: image first, right under the header (white) */}
      <section ref={intro.ref} className="relative overflow-hidden bg-white px-4 py-16 text-center md:py-24">
        <div className={`mx-auto max-w-3xl ${reveal(intro.seen)}`}>
          <h1 className="m-0! font-hand text-4xl! leading-tight! text-[#101d3d]! md:text-6xl!">
            See Vehicle &amp; Gate <Mark seen={intro.seen}>in action</Mark>
          </h1>
          <p className="m-0! mx-auto! mt-5! max-w-xl text-base leading-7 text-slate-600!">
            Know which vehicle is inside, which one left, and whether it was cleared to go.
          </p>
        </div>

        <div style={{ transitionDelay: "0.3s" }} className={`relative mx-auto mt-12 grid max-w-5xl items-center gap-10 overflow-hidden rounded-3xl bg-[#0b1630] p-6 text-left md:grid-cols-2 md:p-12 ${reveal(intro.seen)}`}>
          <div className="absolute -right-16 -top-16 size-72 animate-pulse rounded-full bg-[#e30613]/30 blur-3xl motion-reduce:animate-none" />
          <div className="absolute -bottom-20 -left-16 size-72 animate-pulse rounded-full bg-[#2563eb]/30 blur-3xl motion-reduce:animate-none" />

          <div className="relative order-2 md:order-1">
            <span className="inline-block rounded-full bg-[#e30613] px-3 py-1 text-[11px] font-bold tracking-widest text-white">FOR DEALERSHIP GATES</span>
            <h2 className="m-0! mt-4! font-hand text-3xl! leading-tight! text-white! md:text-5xl!">Every vehicle in and out, on record.</h2>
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
              <GateVisual />
            </div>
            <span className="absolute -top-1 left-0 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <ScanLine size={13} className="text-[#e30613]" /> Entry logged
            </span>
            <span style={{ animationDelay: "0.5s" }} className="absolute right-0 top-1/3 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <MapPin size={13} className="text-amber-600" /> Inside showroom
            </span>
            <span style={{ animationDelay: "1s" }} className="absolute bottom-0 left-4 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <DoorOpen size={13} className="text-emerald-600" /> Gate pass released
            </span>
          </div>
        </div>
      </section>

      {/* 2. gate log (navy, curved top) */}
      <section ref={board.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark center seen={board.seen} eyebrow="THE GATE LOG" text="Every vehicle," mark="one place." />

          <div className="mt-10 overflow-x-auto rounded-3xl bg-white p-4 shadow-2xl md:p-6">
            <div className="min-w-[760px]">
              <div className="flex items-center justify-between">
                <b className="flex items-center gap-2 text-sm text-[#101d3d]"><DoorOpen size={16} className="text-[#003399]" /> Vehicle &amp; Gate · Movements</b>
                <span className="rounded-lg bg-[#e30613] px-3 py-1.5 text-[11px] font-bold text-white">+ Log entry</span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-3">
                {gateStats.map(([label, value, border], i) => (
                  <div key={label} style={{ transitionDelay: `${0.3 + i * 0.15}s` }} className={`rounded-xl border border-t-4 border-solid border-slate-200 bg-slate-50 p-3 transition duration-700 ${border} ${board.seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                    <span className="block text-[11px] text-slate-500">{label}</span>
                    <b className="text-xl text-[#101d3d]">{value}</b>
                  </div>
                ))}
              </div>

              <table className="mt-4 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="text-[10px] tracking-wider text-slate-400">
                    {["VEHICLE", "PURPOSE", "TIME IN", "TIME OUT", "STATUS"].map((head) => (
                      <th key={head} className="border-0 border-b border-solid border-slate-200 px-2 py-2 font-bold">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gateRows.map(([plate, purpose, inT, outT, status, chip], i) => (
                    <tr key={plate} style={{ transitionDelay: `${0.7 + i * 0.12}s` }} className={`text-[#101d3d] transition duration-700 ${board.seen ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5 font-bold text-[#e30613]">{plate}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{purpose}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{inT}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{outT}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${chip}`}>{status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data</p>
        </div>
      </section>

      {/* 3. journey (white) */}
      <section ref={steps.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl text-center">
          <Title center seen={steps.seen} eyebrow="THE VEHICLE PATH" text="From the gate to" mark="the exit." />
          <p className={`m-0! mx-auto! mt-5! max-w-2xl text-base leading-7 text-slate-600! ${reveal(steps.seen)}`}>
            Every vehicle follows the same path, and nothing leaves without a check.
          </p>

          <div className="relative mt-14">
            <svg aria-hidden="true" className="absolute left-0 top-8 hidden h-4 w-full overflow-visible lg:block">
              <line x1="10%" y1="8" x2="90%" y2="8" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 12" />
              <circle cy="8" r="7" fill="#e30613">
                <animate attributeName="cx" values="10%;90%" dur="5s" repeatCount="indefinite" />
              </circle>
            </svg>

            <div className="relative grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-5 lg:gap-4">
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

      {/* 4. gate pass (navy, curved top) */}
      <section ref={job.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Title dark seen={job.seen} eyebrow="GATE PASS" text="No clearance," mark="no exit." />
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
                <b className="text-sm text-[#101d3d]">Gate pass · MH-12 NP 9024</b>
                <span className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors duration-500 ${released ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{released ? "Released" : allDone ? "Ready to release" : "Awaiting clearance"}</span>
              </div>
              <p className="m-0! mt-2! text-xs text-slate-500!">Delivery to customer. Tick each check.</p>

              <div className="mt-4 grid gap-2">
                {checkItems.map((item, i) => (
                  <button key={item} type="button" aria-pressed={checks[i]} onClick={() => toggleCheck(i)} className={`box-border flex w-full cursor-pointer items-center gap-3 rounded-xl border border-solid px-3 py-3 text-left text-xs text-[#101d3d] transition ${checks[i] ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}>
                    <span className={`grid size-5 shrink-0 place-items-center rounded border border-solid ${checks[i] ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 bg-white text-transparent"}`}><Check size={12} /></span>
                    <b>{item}</b>
                  </button>
                ))}
              </div>

              <button type="button" disabled={!allDone} onClick={() => setReleased(true)} className="mt-4 w-full cursor-pointer rounded-lg border-0 bg-[#e30613] py-3 text-xs font-bold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50">
                Release gate pass
              </button>

              {released && (
                <div className="mt-3 flex animate-rise items-center gap-2 rounded-lg border border-solid border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-700">
                  <BadgeCheck size={14} /> Gate pass released. Exit time recorded.
                </div>
              )}
            </div>
            <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data. Tick all the checks and release.</p>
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
                <article className="group box-border h-full rounded-2xl border border-solid border-slate-200 bg-slate-50 p-4 sm:rounded-3xl sm:p-6">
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
            <b className="font-hand text-xl text-white">Every vehicle accounted for, from the gate to the exit.</b>
            <AppLink route="contact" className="text-sm font-bold text-[#ffd65a]! no-underline">Book a demo →</AppLink>
          </div>
        </div>
      </section>

      {/* 6. paper vs AutoBook (navy, curved top) */}
      <section ref={compare.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-5xl">
          <Title dark center seen={compare.seen} eyebrow="TODAY VS AUTOBOOK" text="No more registers," mark="no more doubt." />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div style={{ transitionDelay: "0.2s" }} className={reveal(compare.seen)}>
              <div className="box-border h-full rounded-3xl border border-dashed border-white/30 bg-white/5 p-6">
                <span className="text-[11px] font-bold tracking-widest text-slate-400">TODAY</span>
                <h3 className="m-0! mt-2! font-hand text-2xl! text-white!">A paper gate register</h3>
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
                <h3 className="m-0! mt-2! font-hand text-2xl! text-[#101d3d]!">One digital gate log</h3>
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

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {relatedModules.map(([Icon, name, copy, route], i) => (
              <div key={name} style={{ transitionDelay: `${0.2 + i * 0.1}s` }} className={reveal(more.seen)}>
                <AppLink route={route} className="group box-border flex h-full flex-col items-center gap-2 rounded-2xl border border-solid border-slate-200 bg-white p-3 text-center sm:flex-row sm:gap-4 sm:p-4 sm:text-left">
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