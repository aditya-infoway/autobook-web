import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronRight,
  Gauge,
  House,
  Landmark,
  Package,
  Plug,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { AppLink } from "../components/Link";
import { brandLogos } from "../data/navigation";

const evImage = "/brands/EV-CAR-IMAGE.png";

/* ---------- small helpers ---------- */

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
      { threshold: 0.1 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return { ref, seen };
}

const rise = (seen: boolean) =>
  `transition-all duration-700 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`;

function Accent({ children }: { children: ReactNode }) {
  return <span className="text-[#e30613]">{children}</span>;
}

function Eyebrow({ children, dark = false, center = false }: { children: ReactNode; dark?: boolean; center?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] ${dark ? "text-slate-300" : "text-[#0b1630]"
        } ${center ? "justify-center" : ""}`}
    >
      <span className="grid size-5 place-items-center rounded bg-[#e30613] text-white">
        <Zap size={12} />
      </span>
      {children}
      <i className={`block h-px w-8 ${dark ? "bg-white/25" : "bg-[#0b1630]/25"}`} />
    </span>
  );
}

const rupee = (n: number) => "₹ " + Math.round(n).toLocaleString("en-IN");

/* ---------- content ---------- */

const chargeMilestones = ["Booked", "Paid", "Charger", "Delivered"];

const readiness = [
  "Booking confirmed",
  "Payment cleared",
  "Battery health checked",
  "Charger installed at home",
  "Insurance and registration",
  "Handover training done",
];

const kmPresets = [20, 40, 75, 100];

const features: [LucideIcon, string, string][] = [
  [CalendarCheck, "Bookings & waitlist", "Take bookings and maintain a clear, ordered waiting list for every EV model and variant."],
  [Plug, "Charger installation", "Track the site visit, meter check and home charger fitment until testing is signed off."],
  [BatteryCharging, "Battery & range records", "Keep battery serials, capacity and range details linked to every vehicle record."],
  [Wrench, "EV service jobs", "Open structured job cards for EV maintenance and keep complete service history."],
  [Landmark, "Finance & payments", "Follow booking tokens, loan approvals and pending receipts without chasing folders."],
  [ShieldCheck, "Pre-delivery checklist", "Hold handover confirmation until every safety and charging check is marked done."],
];

const installSteps: [LucideIcon, string, string][] = [
  [CalendarCheck, "Site visit booked", "Schedule the inspection around the customer's parking spot and meter access."],
  [ShieldCheck, "Site checked", "Confirm earthing, load capacity and cable routing before any fitting starts."],
  [Plug, "Charger fitted", "Install the home charger, run a live test and verify clean power output."],
  [BadgeCheck, "Handed over", "Walk the owner through daily charging and close the installation job."],
];

const installPhases: { title: string; subtitle: string; items: string[] }[] = [
  {
    title: "Before the visit",
    subtitle: "Prep work logged right after booking",
    items: [
      "Customer and vehicle details synced",
      "Covered or open parking type noted",
      "Preferred site-visit slot confirmed",
    ],
  },
  {
    title: "At the visit",
    subtitle: "On-site technician checks",
    items: [
      "Power supply and earthing verified",
      "Wall charger mounted and load-tested",
      "Owner briefed on safe home charging",
    ],
  },
  {
    title: "After the visit",
    subtitle: "Ready for smooth delivery",
    items: [
      "Installation report saved to vehicle file",
      "Showroom delivery slot unlocked",
      "First EV service reminder scheduled",
    ],
  },
];

const faqs: [string, string][] = [
  [
    "Can I track the charger installation for each customer?",
    "Yes. Each vehicle carries its own site-visit and charger status so your team always knows who is waiting and who is ready.",
  ],
  [
    "Can I keep battery and range details with a vehicle?",
    "Yes. Note battery serials, specs and range details directly on the vehicle record for clean delivery and future servicing.",
  ],
  [
    "How do I manage a waiting list for popular models?",
    "Bookings are tracked by model and variant in the exact order received, so your executives know whom to call first.",
  ],
  [
    "Can the workshop handle EV service jobs?",
    "Service & Workshop is a connected module that keeps job cards and complete service history for every vehicle, EV or ICE.",
  ],
  [
    "Can the team use it on a phone?",
    "Yes. Every screen works comfortably on phones as well as computers, both on the showroom floor and at installation sites.",
  ],
  [
    "Do I have to start with every module?",
    "No. Many EV dealers start with Sales & CRM and add stock, workshop and finance later. All modules share one data record.",
  ],
];

const startWith: [LucideIcon, string, string, "mod-sales-crm" | "mod-purchase-inventory" | "mod-service-workshop"][] = [
  [Users, "Sales & CRM", "Bookings, follow-ups and quotations.", "mod-sales-crm"],
  [Package, "Purchase & Inventory", "Vehicles, chargers and spares in stock.", "mod-purchase-inventory"],
  [Wrench, "Service & Workshop", "EV service jobs and vehicle history.", "mod-service-workshop"],
];

const otherIndustries: [string, string, "ind-car" | "ind-two-wheeler" | "ind-commercial"][] = [
  ["Car Dealership", "Showroom, workshop and gate on one system.", "ind-car"],
  ["Two Wheeler Dealer", "Fast walk-ins, quick bookings, steady service.", "ind-two-wheeler"],
  ["Commercial Dealer", "Fleet quotes, orders and deliveries in order.", "ind-commercial"],
];

/* ---------- main page ---------- */

export function EvDealerPage() {
  const hero = useSeen();
  const cells = useSeen();
  const cost = useSeen();
  const ready = useSeen();
  const feat = useSeen();
  const install = useSeen();
  const faq = useSeen();
  const end = useSeen();

  // subtle animated cell sweep inside the navy status bar
  const [pulseCell, setPulseCell] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setPulseCell((n) => (n + 1) % 10);
    }, 650);
    return () => window.clearInterval(id);
  }, []);

  // running cost calculator
  const [km, setKm] = useState(40);
  const [petrol, setPetrol] = useState(102);
  const [mileage, setMileage] = useState(15);
  const [unit, setUnit] = useState(8);
  const EV_KM_PER_UNIT = 7;
  const petrolMonth = ((km * 30) / mileage) * petrol;
  const evMonth = ((km * 30) / EV_KM_PER_UNIT) * unit;
  const saving = Math.max(0, petrolMonth - evMonth);
  const biggest = Math.max(petrolMonth, evMonth, 1);

  // delivery readiness checklist
  const [done, setDone] = useState<boolean[]>([true, true, false, false, false, false]);
  const doneCount = done.filter(Boolean).length;
  const percent = Math.round((doneCount / done.length) * 100);
  const nextItem = readiness.find((_, i) => !done[i]);
  const toggle = (i: number) => setDone((list) => list.map((v, n) => (n === i ? !v : v)));

  // charger installation playbook tab
  const [phase, setPhase] = useState(0);

  // FAQ
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-white text-[#0b1630]">
      {/* Breadcrumb bar */}
      
      <nav
        aria-label="Breadcrumb"
        className="border-0 border-b border-solid border-slate-200 bg-slate-100 px-4 py-2"
      >
        <ol className="m-0 mx-auto flex max-w-6xl list-none flex-nowrap items-center gap-0 p-0 sm:gap-1">
          <li>
            <AppLink
              route="home"
              className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-1 py-1 text-xs font-bold text-[#101d3d] no-underline transition hover:bg-slate-200 sm:gap-2 sm:px-2 sm:text-sm"
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#003399] text-white sm:size-8">
                <House size={16} />
              </span>
              Home
            </AppLink>
          </li>
          <li aria-hidden="true" className="text-slate-300">
            <ChevronRight size={16} />
          </li>
          <li className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#101d3d] sm:gap-2 sm:px-2 sm:text-sm">
            <Building2 size={16} className="text-slate-400" />
            Industries
          </li>
          <li aria-hidden="true" className="text-slate-300">
            <ChevronRight size={16} />
          </li>
          <li
            aria-current="page"
            className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#003399] sm:gap-2 sm:px-2 sm:text-sm"
          >
            <Zap size={16} />
            EV Dealer
          </li>
        </ol>
      </nav>
      {/* 1. HERO — WHITE (IMAGE LEFT, EDITORIAL COPY RIGHT) */}
      <section ref={hero.ref} className="bg-white px-4 py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* left EV photo with clean orange accent shapes */}
          <div className={`w-full ${rise(hero.seen)}`}>
                        {/* big EV on a soft orange circle, breaking out of the circle */}
            <div className="relative mx-auto max-w-2xl py-6 sm:py-10">
              <span aria-hidden="true" className="absolute left-1/2 top-1/2 block aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-100" />
              <span aria-hidden="true" className="absolute bottom-2 left-0 block h-28 w-44 rounded-3xl bg-orange-200/60 sm:h-40 sm:w-60" />
              <span aria-hidden="true" className="absolute right-2 top-2 block size-16 rounded-full border-2 border-dashed border-orange-300 sm:size-24" />
              <span aria-hidden="true" className="absolute bottom-6 right-4 block size-4 rounded-full bg-[#e30613]" />

              {/* soft shadow on the ground under the car */}
              <span aria-hidden="true" className="absolute bottom-[14%] left-1/2 block h-5 w-[62%] -translate-x-1/2 rounded-full bg-slate-900/25 blur-xl" />

              <div className="relative animate-bob motion-reduce:animate-none">
                <img
                  src={evImage}
                  alt="Electric car in the showroom"
                  className="relative mx-auto block h-auto w-[112%] max-w-none -translate-x-[6%] drop-shadow-xl"
                />
              </div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-3">
              {[
                [Plug, "Home charger", "Tracked"],
                [BatteryCharging, "Battery spec", "On file"],
                [CalendarCheck, "Delivery slot", "Verified"],
              ].map(([Icon, title, sub]) => {
                const I = Icon as LucideIcon;
                return (
                  <div
                    key={title as string}
                    className="flex flex-col items-center gap-1 rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] px-2 py-3.5 text-center"
                  >
                    <I size={16} className="shrink-0 text-[#e30613]" />
                    <b className="block text-[11px] font-bold leading-tight text-[#0b1630] sm:text-xs">
                      {title as string}
                    </b>
                    <span className="block text-[10px] text-slate-500">{sub as string}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* right copy */}
          <div style={{ transitionDelay: "0.14s" }} className={rise(hero.seen)}>
            <Eyebrow>For EV Showrooms</Eyebrow>
            <h1 className="font-hand m-0! mt-5! text-5xl! leading-[1.08]! text-[#0b1630]! sm:text-6xl! lg:text-7xl!">
              Built for <Accent>electric</Accent> dealerships.
            </h1>
            <p className="m-0! mt-5! max-w-md text-base leading-7 text-slate-600!">
              An EV handover takes more than an invoice. AutoBook keeps bookings, battery records, home charger installation and service jobs running together on one platform.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-0 border-l-[3px] border-solid border-[#0b1630] bg-[#f8fafc] px-4 py-3 text-xs font-bold text-[#0b1630]">
              From booking to charging, with zero guesswork at delivery.
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <AppLink
                route="contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
              >
                Book a free demo
                <ArrowRight size={16} className="transition duration-200 group-hover:translate-x-1" />
              </AppLink>
              <AppLink
                route="platform"
                className="inline-flex items-center gap-2 rounded-xl border border-solid border-[#0b1630] bg-white px-7 py-3.5 text-sm font-bold text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b1630] hover:text-white!"
              >
                See the platform
              </AppLink>
            </div>
          </div>
        </div>
      </section>
      
      {/* 2. CHARGE STATUS STRIP — DEEP NAVY */}
      <section ref={cells.ref} className="bg-[#f4f5f8] px-4 py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 lg:flex-row">
          <div className="flex items-center gap-3 text-[#0b1630]">
            <span className="grid size-9 place-items-center rounded-lg bg-[#e30613] text-white">
              <Zap size={18} />
            </span>
            <div>
              <b className="block text-sm font-extrabold">One cell at a time, ready to charge.</b>
              <span className="text-[11px] text-slate-600">Every milestone tracked before keys are handed over.</span>
            </div>
          </div>

          {/* crisp 10-cell pure-CSS LED bar */}
          <div className="flex items-center gap-1.5 rounded-xl border border-solid border-slate-200 bg-white p-2">
            {Array.from({ length: 10 }, (_, i) => {
              const lit = i <= pulseCell;
              return (
                <span
                  key={i}
                  className={`block h-6 w-3.5 rounded-sm transition-colors duration-300 sm:w-5 ${lit ? (i >= 8 ? "bg-[#e30613]" : "bg-white") : "bg-slate-200"
                    }`}
                />
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-600">
            {chargeMilestones.map((m, i) => (
              <span key={m} className="inline-flex items-center gap-1.5">
                <i className={`block size-1.5 rounded-full ${i === 3 ? "bg-[#e30613]" : "bg-white0"}`} />
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RUNNING COST LAB — WHITE */}
      <section ref={cost.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${rise(cost.seen)}`}>
            <div className="max-w-xl">
              <Eyebrow>At the Counter</Eyebrow>
              <h2 className="font-hand m-0! mt-4! text-4xl! leading-tight! text-[#0b1630]! md:text-5xl!">
                Compare <Accent>petrol vs. electric</Accent> live.
              </h2>
              <p className="m-0! mt-3! text-base text-slate-600!">
                Show buyers their exact monthly and yearly fuel savings right before booking.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Daily run:
              </span>
              {kmPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setKm(preset)}
                  className={`cursor-pointer rounded-lg border border-solid px-3 py-1.5 text-xs font-bold transition ${km === preset
                      ? "border-[#0b1630] bg-[#0b1630] text-white"
                      : "border-slate-300 bg-white text-[#0b1630] hover:border-[#0b1630]"
                    }`}
                >
                  {preset} km
                </button>
              ))}
            </div>
          </div>

          <div
            style={{ transitionDelay: "0.14s" }}
            className={`mt-9 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] ${rise(cost.seen)}`}
          >
            {/* left 2x2 statement readout tiles */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="flex flex-col justify-between rounded-2xl border border-solid border-slate-200 bg-[#f8fafc] p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Petrol / month
                </span>
                <b className="mt-3 block text-2xl font-extrabold text-[#e30613] sm:text-3xl">
                  {rupee(petrolMonth)}
                </b>
                <span className="mt-2 block text-[11px] text-slate-500">
                  at {mileage} km/L · ₹{petrol}/L
                </span>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-solid border-slate-200 bg-[#f8fafc] p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Electric / month
                </span>
                <b className="mt-3 block text-2xl font-extrabold text-[#0b1630] sm:text-3xl">
                  {rupee(evMonth)}
                </b>
                <span className="mt-2 block text-[11px] text-slate-500">
                  {EV_KM_PER_UNIT} km/unit · ₹{unit}/unit
                </span>
              </div>

              <div className="col-span-2 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0b1630] p-6 text-white">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300">
                    Estimated monthly saving
                  </span>
                  <b className="mt-1 block text-3xl font-extrabold text-white sm:text-4xl">
                    {rupee(saving)}
                  </b>
                </div>
                <div className="rounded-xl bg-[#e30613] px-4 py-3 text-right">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-white/85">
                    Yearly saving
                  </span>
                  <b className="block text-xl font-extrabold text-white">
                    {rupee(saving * 12)}
                  </b>
                </div>
              </div>
            </div>

            {/* right sliders + solid comparison bars */}
            <div className="rounded-3xl border border-solid border-slate-200 bg-white p-6 sm:p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                {(
                  [
                    ["Daily distance", `${km} km`, km, 5, 150, 5, setKm],
                    ["Petrol price", `₹ ${petrol} / L`, petrol, 80, 130, 1, setPetrol],
                    ["Petrol mileage", `${mileage} km / L`, mileage, 8, 30, 1, setMileage],
                    ["Electricity rate", `₹ ${unit} / unit`, unit, 3, 15, 0.5, setUnit],
                  ] as [string, string, number, number, number, number, (n: number) => void][]
                ).map(([label, shown, value, min, max, step, set]) => (
                  <label key={label} className="block">
                    <span className="flex items-center justify-between text-xs font-bold text-[#0b1630]">
                      {label}
                      <span className="rounded bg-[#f1f5f9] px-2 py-0.5 text-[11px] text-[#0b1630]">
                        {shown}
                      </span>
                    </span>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      step={step}
                      value={value}
                      onChange={(e) => set(Number(e.target.value))}
                      aria-label={label}
                      className="mt-2.5 w-full cursor-pointer accent-[#e30613]"
                    />
                  </label>
                ))}
              </div>

              <div className="mt-7 grid gap-3 border-0 border-t border-solid border-slate-200 pt-5">
                {(
                  [
                    ["Petrol running cost", petrolMonth, "#e30613"],
                    ["Electric running cost", evMonth, "#0b1630"],
                  ] as [string, number, string][]
                ).map(([label, value, color]) => (
                  <div key={label}>
                    <span className="flex justify-between text-xs font-bold text-[#0b1630]">
                      <span>{label}</span>
                      <span className="">{rupee(value)}</span>
                    </span>
                    <span className="mt-1.5 block h-3 overflow-hidden rounded-full bg-slate-100">
                      <i
                        className="block h-full rounded-full transition-all duration-300"
                        style={{ width: `${(value / biggest) * 100}%`, backgroundColor: color }}
                      />
                    </span>
                  </div>
                ))}
              </div>

              <p className="m-0! mt-4! text-[11px] text-slate-400!">
                For illustration only. Assumes {EV_KM_PER_UNIT} km per unit and 30 days a month.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DELIVERY READINESS — DEEP NAVY (BATTERY GAUGE + 2-COL CHECKLIST) */}
      <section ref={ready.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          {/* left segmented battery gauge */}
          <div className={rise(ready.seen)}>
            <div className="rounded-3xl border border-solid border-slate-200 bg-white p-6 text-center sm:p-8">
              <div className="mx-auto w-28">
                <span className="mx-auto block h-3 w-12 rounded-t-md bg-slate-400" />
                <div className="grid gap-1 rounded-2xl border-[3px] border-solid border-slate-400 bg-[#0b1630] p-2">
                  {Array.from({ length: 6 }, (_, i) => {
                    const segIndex = 5 - i;
                    const active = segIndex < doneCount;
                    return (
                      <span
                        key={i}
                        className={`block h-5 w-full rounded-sm transition-colors duration-300 ${active
                            ? percent === 100
                              ? "bg-white"
                              : "bg-[#e30613]"
                            : "bg-white"
                          }`}
                      />
                    );
                  })}
                </div>
              </div>

              <b className="mt-5 block text-5xl font-extrabold text-[#0b1630]">{percent}%</b>
              <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <Zap size={13} className="text-[#e30613]" />
                {percent === 100 ? "Ready for delivery handover" : `Next: ${nextItem}`}
              </span>

              {percent === 100 && (
                <div className="mt-4 inline-flex animate-rise items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11px] font-bold text-[#0b1630]">
                  <BadgeCheck size={14} className="text-[#e30613]" />
                  Delivery slot unlocked
                </div>
              )}

              <div className="mt-6 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setDone(readiness.map(() => true))}
                  className="cursor-pointer rounded-lg border-0 bg-white px-3.5 py-2 text-[11px] font-bold text-[#0b1630] transition hover:bg-slate-200"
                >
                  Mark all ready
                </button>
                <button
                  type="button"
                  onClick={() => setDone([false, false, false, false, false, false])}
                  className="cursor-pointer rounded-lg border border-solid border-slate-300 bg-transparent px-3.5 py-2 text-[11px] font-bold text-[#0b1630] transition hover:border-white"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* right 2-column checklist */}
          <div style={{ transitionDelay: "0.14s" }} className={rise(ready.seen)}>
            <Eyebrow>Delivery Readiness</Eyebrow>
            <h2 className="font-hand m-0! mt-4! text-4xl! leading-tight! text-[#0b1630]! md:text-5xl!">
              Zero shortcuts before <Accent>handover.</Accent>
            </h2>
            <p className="m-0! mt-3! max-w-xl text-base leading-7 text-slate-600!">
              Tick each pre-delivery task below. The battery fills segment by segment so advisors never release an EV before home charging and paperwork are complete.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {readiness.map((item, i) => {
                const checked = done[i];
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggle(i)}
                    className={`box-border flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-solid p-4 text-left transition duration-200 ${checked
                        ? "border-[#e30613] bg-red-50 text-[#0b1630]"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      }`}
                  >
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-lg border border-solid transition duration-200 ${checked
                          ? "border-[#e30613] bg-[#e30613] text-white"
                          : "border-slate-300 text-transparent"
                        }`}
                    >
                      <Check size={14} />
                    </span>
                    <span className="text-sm font-bold">{item}</span>
                  </button>
                );
              })}
            </div>
            <p className="m-0! mt-4! text-[11px] text-slate-500!">
              Interactive sample PDI checklist — click any item to toggle.
            </p>
          </div>
        </div>
      </section>

      {/* 5. EV CAPABILITIES — WHITE (PRECISION HAIRLINE 3x2 GRID) */}
      <section ref={feat.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${rise(feat.seen)}`}>
            <div>
              <Eyebrow>What You Get</Eyebrow>
              <h2 className="font-hand m-0! mt-4! text-4xl! text-[#0b1630]! md:text-5xl!">
                Built for how <Accent>EVs are sold.</Accent>
              </h2>
            </div>
            <AppLink
              route="contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0b1630]! no-underline hover:text-[#e30613]!"
            >
              Request a live walkthrough <ArrowRight size={16} />
            </AppLink>
          </div>

          <div
            style={{ transitionDelay: "0.14s" }}
            className={`mt-10 grid overflow-hidden rounded-3xl border border-solid border-slate-200 md:grid-cols-2 lg:grid-cols-3 ${rise(feat.seen)}`}
          >
            {features.map(([Icon, name, copy], i) => (
              <article
                key={name}
                className="group box-border flex flex-col justify-between border-0 border-b border-solid border-slate-200 bg-white p-6 transition-colors duration-200 hover:bg-[#f8fafc] md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(n+4)]:border-b-0 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-[#0b1630] text-white transition-colors duration-200 group-hover:bg-[#e30613]">
                      <Icon size={20} />
                    </span>
                    <span className="text-xs font-extrabold text-slate-300">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-hand m-0! mt-5! text-2xl! text-[#0b1630]!">{name}</h3>
                  <p className="m-0! mt-2! text-sm leading-6 text-slate-600!">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOME CHARGER INSTALLATION — DEEP NAVY (STEP FLOW + PHASE TABS) */}
      <section ref={install.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(install.seen)}`}>
            <Eyebrow center>
              Charger Installation
            </Eyebrow>
            <h2 className="font-hand m-0! mt-4! text-4xl! text-[#0b1630]! md:text-5xl!">
              From site visit to <Accent>first charge.</Accent>
            </h2>
          </div>

          {/* 4-step connected roadmap */}
          <div className="relative mt-12">
            <span
              className="absolute left-[12%] right-[12%] top-7 hidden h-0.5 bg-slate-200 lg:block"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {installSteps.map(([Icon, name, copy], i) => (
                <div
                  key={name}
                  style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
                  className={`relative text-center ${rise(install.seen)}`}
                >
                  <span
                    className={`relative z-10 mx-auto grid size-14 place-items-center rounded-2xl text-white ring-8 ring-[#0b1630] ${i === 3 ? "bg-[#e30613]" : "bg-[#182b56]"
                      }`}
                  >
                    <Icon size={24} />
                  </span>
                  <span className="mt-4 block text-[11px] font-bold text-[#e30613]">
                    STEP 0{i + 1}
                  </span>
                  <h3 className="font-hand m-0! mt-1! text-2xl! text-[#0b1630]!">{name}</h3>
                  <p className="m-0! mt-1.5! text-xs leading-5 text-slate-600!">{copy}</p>
                </div>
              ))}
            </div>
          </div>

          {/* interactive 3-tab phase playbook */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-solid border-slate-200 bg-white">
            <div
              role="tablist"
              aria-label="Installation phases"
              className="grid grid-cols-1 border-0 border-b border-solid border-slate-200 sm:grid-cols-3"
            >
              {installPhases.map((p, i) => {
                const active = phase === i;
                return (
                  <button
                    key={p.title}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPhase(i)}
                    className={`cursor-pointer border-0 px-5 py-4 text-left transition ${active
                        ? "bg-[#e30613] text-white"
                        : "bg-transparent text-slate-600 hover:bg-white hover:text-white"
                      } ${i < 2 ? "sm:border-r sm:border-solid sm:border-slate-200" : ""}`}
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] opacity-80">
                      Phase 0{i + 1}
                    </span>
                    <b className="mt-0.5 block text-sm font-extrabold">{p.title}</b>
                  </button>
                );
              })}
            </div>

            <div key={phase} role="tabpanel" className="animate-rise p-6 sm:p-8">
              <p className="m-0! mb-5! text-sm font-semibold text-slate-600!">
                {installPhases[phase].subtitle}
              </p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {installPhases[phase].items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-solid border-slate-200 bg-[#0b1630] px-4 py-4 text-sm font-semibold text-white"
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#e30613] text-white">
                      <Check size={13} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ — WHITE (CLEAN CENTERED MINIMALIST STACK) */}
      <section ref={faq.ref} className="bg-white px-4 py-14 md:py-20">
        <div className={`mx-auto max-w-3xl ${rise(faq.seen)}`}>
          <div className="text-center">
            <Eyebrow center>Questions Dealers Ask</Eyebrow>
            <h2 className="font-hand m-0! mt-4! text-4xl! text-[#0b1630]! md:text-5xl!">
              Good to <Accent>know.</Accent>
            </h2>
          </div>

          <div className="mt-10 border-0 border-t-2 border-solid border-[#0b1630]">
            {faqs.map(([q, a], i) => {
              const open = openFaq === i;
              return (
                <div
                  key={q}
                  className="border-0 border-b border-solid border-slate-200"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent py-5 text-left"
                  >
                    <span className="text-sm font-bold text-[#0b1630] sm:text-base">{q}</span>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-lg transition duration-200 ${open ? "bg-[#e30613] text-white" : "bg-[#0b1630] text-white"
                        }`}
                    >
                      <ChevronDown
                        size={16}
                        className={`transition duration-200 ${open ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <p className="m-0! pb-5 pr-10 text-sm leading-6 text-slate-600!">{a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0b1630] px-6 py-4 text-white">
            <span className="text-sm font-semibold">Have another question about EV workflows?</span>
            <AppLink
              route="contact"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white! no-underline hover:text-[#e30613]!"
            >
              Ask our team <ArrowRight size={14} />
            </AppLink>
          </div>
        </div>
      </section>

      {/* 8. GET STARTED, INDUSTRIES, BRANDS & CENTERED CTA — SOFT SLATE */}
      <section ref={end.ref} className="border-0 border-t border-solid border-slate-200 bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={rise(end.seen)}>
            <Eyebrow>Get Started</Eyebrow>
            <h2 className="font-hand m-0! mt-4! text-4xl! text-[#0b1630]! md:text-5xl!">
              Start with <Accent>these.</Accent>
            </h2>
            <p className="m-0! mt-2! text-base text-slate-600!">
              Launch the essentials today and expand into more modules as your EV showroom grows.
            </p>
          </div>

          {/* white module cards */}
          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {startWith.map(([Icon, name, copy, route], i) => (
              <div key={name} style={{ transitionDelay: `${0.1 + i * 0.08}s` }} className={rise(end.seen)}>
                <AppLink
                  route={route}
                  className="group box-border flex h-full flex-col justify-between gap-5 rounded-3xl border border-solid border-slate-200 bg-white p-6 text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-[#e30613] text-white">
                      <Icon size={22} />
                    </span>
                    <span className="text-xs font-bold text-slate-500">0{i + 1}</span>
                  </div>
                  <div>
                    <b className="block text-base font-extrabold text-[#0b1630]">{name}</b>
                    <span className="mt-1 block text-xs leading-5 text-slate-600">{copy}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1630]">
                      Explore <ArrowRight size={14} className="text-[#e30613] transition duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </AppLink>
              </div>
            ))}
          </div>

          {/* other industries */}
          <div className="mt-12">
            <p className="m-0! mb-4! text-xs font-bold uppercase tracking-[0.18em] text-slate-500!">
              Other Industries We Serve
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {otherIndustries.map(([label, copy, route]) => (
                <AppLink
                  key={route}
                  route={route}
                  className="group box-border flex items-center justify-between gap-3 rounded-2xl border border-solid border-slate-200 bg-white px-5 py-4 no-underline transition duration-200 hover:border-[#0b1630]"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 block size-2 shrink-0 rounded-full bg-[#e30613]" />
                    <span>
                      <b className="block text-sm font-extrabold text-[#0b1630]">{label}</b>
                      <span className="mt-0.5 block text-xs text-slate-500">{copy}</span>
                    </span>
                  </div>
                  <ArrowRight size={16} className="shrink-0 text-[#0b1630] transition duration-200 group-hover:translate-x-1" />
                </AppLink>
              ))}
            </div>
          </div>

          {/* brand logos marquee (no gradient mask) */}
          <div className="mt-14 border-0 border-y border-solid border-slate-300 py-8">
            <p className="m-0! mb-6! text-center text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500!">
              Built for Dealerships of India&apos;s Leading Brands
            </p>
            <div className="overflow-hidden">
              <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused] motion-reduce:animate-none">
                {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((logo, i) => (
                  <div
                    key={`${logo}-${i}`}
                    className="shrink-0 pr-8 sm:pr-14 md:pr-20"
                    aria-hidden={i >= brandLogos.length}
                  >
                    <img
                      src={`/brands/${logo}.webp`}
                      alt={logo}
                      className="block h-10 w-16 object-contain sm:h-14 sm:w-24 md:h-16 md:w-28"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* centered bold white closing card with thick navy top bar */}
          <div className="mt-14 rounded-3xl border border-solid border-slate-200 border-t-[8px] border-t-[#0b1630] bg-white px-6 py-12 text-center shadow-lg md:px-12">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#0b1630] text-white">
              <Gauge size={26} />
            </span>
            <h2 className="font-hand m-0! mt-5! text-4xl! text-[#0b1630]! md:text-5xl!">
              Ready to charge ahead?
            </h2>
            <p className="m-0! mx-auto! mt-3! max-w-lg text-sm leading-6 text-slate-600! sm:text-base!">
              See AutoBook on your own EV showroom — bookings, home chargers, battery records and delivery readiness.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <AppLink
                route="contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#e30613] px-8 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
              >
                Book a free demo
                <ArrowRight size={16} className="transition duration-200 group-hover:translate-x-1" />
              </AppLink>
              <AppLink
                route="platform"
                className="inline-flex items-center gap-2 rounded-xl border border-solid border-[#0b1630] bg-white px-7 py-3.5 text-sm font-bold text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b1630] hover:text-white!"
              >
                Explore platform
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}