import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Bell,
  Bike,
  Boxes,
  Building2,
  CalendarCheck,
  Check,
  ChevronRight,
  ChevronDown,
  Gauge,
  HardHat,
  House,
  IndianRupee,
  Moon,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Sunrise,
  Sunset,
  UserPlus,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { AppLink } from "../components/Link";
import { brandLogos } from "../data/navigation";



const bikeImage = "/brands/TWO-WHEELER-IMAGE.png";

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

function Label({
  children,
  dark = false,
  center = false,
}: {
  children: ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-solid px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${dark
        ? "border-white/15 bg-[#122245] text-slate-200"
        : "border-slate-300 bg-[#f8fafc] text-[#0b1630]"
        } ${center ? "justify-center" : ""}`}
    >
      <span className="block size-1.5 rounded-full bg-[#e30613]" />
      {children}
    </span>
  );
}

const rupee = (n: number) => "₹ " + Math.round(n).toLocaleString("en-IN");

/* ---------- content ---------- */

const heroPerks: [LucideIcon, string, string][] = [
  [UserPlus, "30-sec walk-in", "Log leads fast on mobile"],
  [Banknote, "Counter EMI", "Live quotes before booking"],
  [Bell, "Service alerts", "Auto free-service reminders"],
  [ShieldCheck, "HSRP & RTO", "Papers tracked to handover"],
];

const heroStats: [string, string][] = [
  ["< 30 sec", "Walk-in entry"],
  ["1-Tap", "EMI quote"],
  ["Auto", "Service alerts"],
];

const ticker = [
  "Walk-in enquiries",
  "Test ride gate pass",
  "Instant EMI quote",
  "Old-bike exchange",
  "Helmet & guard combo",
  "Insurance & HSRP",
  "RTO registration",
  "Free service alerts",
  "Same-day handover",
];

const flowSteps: {
  icon: LucideIcon;
  shortName: string;
  name: string;
  time: string;
  copy: string;
  panelTitle: string;
  panelSub: string;
  rows: [string, string][];
  status: string;
  buttonText: string;
}[] = [
    {
      icon: UserPlus,
      shortName: "Walk-in",
      name: "Capture every walk-in",
      time: "~1 min",
      copy: "Log the customer name, mobile number, preferred bike and finance need before they step out of the showroom.",
      panelTitle: "Enquiry #ENQ-2048",
      panelSub: "Floor executive · Desk 2",
      rows: [
        ["Customer", "A. Verma"],
        ["Mobile", "+91 98765 ••••22"],
        ["Model", "Scooter 110cc"],
        ["Source", "Showroom walk-in"],
      ],
      status: "Follow-up set · Tomorrow 11 AM",
      buttonText: "Save enquiry",
    },
    {
      icon: Bike,
      shortName: "Test ride",
      name: "Controlled test rides",
      time: "~15 min",
      copy: "Verify driving licence, issue a helmet and record out/in odometer readings on a clean digital gate pass.",
      panelTitle: "Test ride pass #TR-104",
      panelSub: "Gate desk · 4:30 PM",
      rows: [
        ["Demo unit", "Scooter 110cc"],
        ["DL verified", "Checked & stored"],
        ["Helmet issued", "Yes (#H-08)"],
        ["Odometer", "Out 12 · In 15 km"],
      ],
      status: "Ride returned on time",
      buttonText: "Close test ride",
    },
    {
      icon: Banknote,
      shortName: "Finance",
      name: "Finance & exchange together",
      time: "~10 min",
      copy: "Track loan approval status, down payment and old-bike exchange valuation inside the exact same booking.",
      panelTitle: "Deal finance summary",
      panelSub: "Partner finance desk",
      rows: [
        ["Loan status", "Approved"],
        ["Down payment", "₹ 15,000"],
        ["Exchange credit", "₹ 28,000"],
        ["Monthly EMI", "₹ 3,766 × 24"],
      ],
      status: "KYC documents cleared",
      buttonText: "Update status",
    },
    {
      icon: ShoppingBag,
      shortName: "Booking",
      name: "Booking & combo billing",
      time: "~5 min",
      copy: "Reserve the exact colour in stock, add helmets or body guards and lock the delivery time slot.",
      panelTitle: "Booking #BK-912",
      panelSub: "Yard allocation · #PW-419",
      rows: [
        ["Colour", "Pearl white"],
        ["Accessories", "Helmet, guard, cover"],
        ["Insurance", "5-year included"],
        ["Delivery slot", "Sat · 11:00 AM"],
      ],
      status: "Booking token issued",
      buttonText: "Send confirmation",
    },
    {
      icon: BadgeCheck,
      shortName: "Delivery",
      name: "Smooth handover",
      time: "Same day",
      copy: "Finish billing, track RC/HSRP plates and complete the handover checklist with the first service date saved.",
      panelTitle: "Handover checklist",
      panelSub: "Delivery bay 01",
      rows: [
        ["Tax invoice", "Completed"],
        ["RTO & HSRP", "Submitted"],
        ["Keys & manual", "Handed over"],
        ["1st free service", "Reminder scheduled"],
      ],
      status: "Vehicle delivered",
      buttonText: "Complete handover",
    },
  ];

const colourSwatches: [string, string, number][] = [
  ["Pearl white", "#f1f5f9", 8],
  ["Matte black", "#1e293b", 5],
  ["Racing red", "#e30613", 3],
  ["Ocean blue", "#2563eb", 6],
];

const serviceSchedule: [string, string][] = [
  ["1st Free Service", "750 km / 30 days"],
  ["2nd Free Service", "3,000 km / 120 days"],
  ["3rd Free Service", "6,000 km / 240 days"],
];

const accessories = ["ISI Helmet", "Seat cover", "Body cover", "Side guard", "Floor mat", "Plate frame"];

const rtoChecklist: [string, string][] = [
  ["Insurance policy", "Issued"],
  ["RTO registration", "Filed"],
  ["HSRP fitment", "Scheduled"],
];

const handoverItems = [
  "Tax invoice generated",
  "Fuel & PDI checked",
  "Keys & owner manual",
  "1st service date saved",
];

const pricePresets: [string, number][] = [
  ["Commuter", 85000],
  ["Scooter", 95000],
  ["EV Scooter", 125000],
  ["Sports", 165000],
];

const categories: {
  name: string;
  kind: "commuter" | "scooter" | "sports" | "electric";
  label: string;
  copy: string;
  tags: string[];
  redBar: boolean;
}[] = [
    {
      name: "Commuter bikes",
      kind: "commuter",
      label: "High-volume sales",
      copy: "Keep fast-moving everyday models ready with clear variant stock, colour visibility and rapid EMI closure.",
      tags: ["Variant stock", "Colour matrix", "Fast finance"],
      redBar: true,
    },
    {
      name: "Scooters",
      kind: "scooter",
      label: "Quick turnaround",
      copy: "Manage heavy walk-in footfall, weekend test rides and helmet or guard combos without counter delays.",
      tags: ["Walk-ins", "Test rides", "Accessories"],
      redBar: false,
    },
    {
      name: "Sports bikes",
      kind: "sports",
      label: "Guided follow-up",
      copy: "Support longer buying decisions with disciplined follow-up reminders, exchange quotes and insurance tracking.",
      tags: ["Follow-ups", "Exchange quote", "Insurance"],
      redBar: true,
    },
    {
      name: "Electric scooters",
      kind: "electric",
      label: "Battery & charger",
      copy: "Keep battery serial numbers, charger handovers and warranty records linked to every buyer.",
      tags: ["Battery serial", "Charger log", "Delivery slot"],
      redBar: false,
    },
  ];

const categoryIcon: Record<"commuter" | "scooter" | "sports" | "electric", LucideIcon> = {
  commuter: Bike,
  scooter: ShoppingBag,
  sports: Gauge,
  electric: Zap,
};

const dayPlan: [string, string, string, string[], LucideIcon][] = [
  [
    "09:00 AM",
    "Showroom opens",
    "Live yard stock, pending follow-ups and scheduled deliveries are ready before the first customer arrives.",
    ["Yard count ready", "Deliveries queued"],
    Sunrise,
  ],
  [
    "12:00 PM",
    "Walk-ins & test rides",
    "Executives capture enquiries on mobile, quote EMIs and issue demo vehicles without paper registers.",
    ["Zero lost slips", "Gate pass active"],
    Sun,
  ],
  [
    "04:00 PM",
    "Billing & handover",
    "Bikes are invoiced with accessories, insurance policies and RTO/HSRP tracking ready for same-day delivery.",
    ["Checklist signed", "Service alert set"],
    Sunset,
  ],
  [
    "07:00 PM",
    "Day-end review",
    "Owners see total bookings, completed deliveries and pending paperwork across the showroom in one summary.",
    ["Pending docs flagged", "Next-day calls set"],
    Moon,
  ],
];

const faqs: [string, string][] = [
  [
    "Can I capture a walk-in who does not buy today?",
    "Yes. Save the enquiry with the model and finance need, then set a follow-up date so it pops up on your executive's daily list.",
  ],
  [
    "Can the team use it on a phone?",
    "Yes. Every screen works smoothly on mobile phones as well as computers, so teams can update leads right on the floor.",
  ],
  [
    "Does it handle exchange bikes and finance?",
    "Yes. Record the old bike's valuation and the loan approval status together on the same booking for complete clarity.",
  ],
  [
    "Can I see stock by model and colour?",
    "Yes. Stock is maintained by model, variant and colour across branches so you know which unit is ready to deliver today.",
  ],
  [
    "Does it track insurance, RC and HSRP plates?",
    "Yes. Follow every vehicle's insurance policy, RTO filing and HSRP plate fitment status until the handover is closed.",
  ],
  [
    "What about the workshop and free services?",
    "Service & Workshop is a connected module that manages job cards and sends reminders before free services are due.",
  ],
  [
    "Can it handle festive-season rush?",
    "Yes. Multiple executives can log walk-ins, test rides and bookings simultaneously without overwriting each other's records.",
  ],
  [
    "Do I have to start with every module?",
    "No. Most dealers begin with Sales & CRM and add stock, service and finance later. All modules share one database.",
  ],
];

const startWith: [LucideIcon, string, string, "mod-sales-crm" | "mod-purchase-inventory" | "mod-service-workshop"][] = [
  [Users, "Sales & CRM", "Capture and follow every walk-in.", "mod-sales-crm"],
  [Package, "Purchase & Inventory", "Stock by model, colour and branch.", "mod-purchase-inventory"],
  [Wrench, "Service & Workshop", "Free service and repair job cards.", "mod-service-workshop"],
];

const otherIndustries: [string, string, "ind-car" | "ind-ev" | "ind-commercial"][] = [
  ["Car Dealership", "Showroom, workshop and gate on one system.", "ind-car"],
  ["EV Dealer", "From booking to charger, with nothing missed.", "ind-ev"],
  ["Commercial Dealer", "Fleet quotes, orders and deliveries in order.", "ind-commercial"],
];

/* ---------- main page ---------- */

export function TwoWheelerDealerPage() {
  const hero = useSeen();
  const flow = useSeen();
  const counter = useSeen();
  const emi = useSeen();
  const lineup = useSeen();
  const day = useSeen();
  const faq = useSeen();
  const end = useSeen();

  // walk-in to delivery stepper
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!flow.seen || paused) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % flowSteps.length), 4500);
    return () => window.clearTimeout(id);
  }, [step, flow.seen, paused]);
  const activeFlow = flowSteps[step];
  const ActiveFlowIcon = activeFlow.icon;

  // EMI calculator
  const [price, setPrice] = useState(95000);
  const [down, setDown] = useState(15000);
  const [months, setMonths] = useState(24);
  const [rate, setRate] = useState(12);
  const [shared, setShared] = useState(false);

  const downPaid = Math.min(down, price);
  const loan = price - downPaid;
  const r = rate / 12 / 100;
  const monthly =
    loan === 0
      ? 0
      : r === 0
        ? loan / months
        : (loan * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const total = monthly * months;
  const interest = total - loan;
  const loanPct = total === 0 ? 100 : Math.round((loan / total) * 100);
  const interestPct = Math.max(0, 100 - loanPct);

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
            <Bike size={16} />
            Two Wheeler Dealer
          </li>
        </ol>
      </nav>

      {/* 1. HERO — WHITE (COPY + 2x2 PERKS LEFT, CLEAN PHOTO + STATS RIGHT) */}
      <section ref={hero.ref} className="bg-white px-4 py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div className={`order-2 lg:order-1 ${rise(hero.seen)}`}>
            <Label>For Two-Wheeler Showrooms</Label>
            <h1 className="m-0! mt-5! font-hand text-5xl! font-bold! leading-[1.08]! text-[#0b1630]! sm:text-6xl!">
              Built for <Accent>high-volume</Accent> bike dealerships.
            </h1>
            <p className="m-0! mt-4! max-w-lg text-base leading-7 text-slate-600!">
              From fast walk-ins and live EMI quotes to HSRP tracking and free-service alerts — keep every counter moving on one clean system.
            </p>

            {/* fresh 2x2 compact perk grid */}
            <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {heroPerks.map(([Icon, title, sub]) => (
                <div
                  key={title}
                  className="flex items-center gap-3 rounded-xl border border-solid border-slate-200 bg-[#f4f5f8]! px-4 py-2.5"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#0b1630] text-white">
                    <Icon size={16} />
                  </span>
                  <div>
                    <b className="block text-xs font-extrabold text-[#0b1630]">{title}</b>
                    <span className="block text-[11px] text-slate-500">{sub}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <AppLink
                route="contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
              >
                Book a free demo
                <ArrowRight size={16} className="transition duration-200 group-hover:translate-x-1" />
              </AppLink>
              <AppLink
                route="platform"
                className="inline-flex items-center gap-2 rounded-full border border-solid border-[#0b1630] bg-white px-7 py-3.5 text-sm font-bold text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b1630] hover:text-white!"
              >
                See the platform
              </AppLink>
            </div>

            <p className="m-0! mt-5! font-hand text-xl! font-bold! text-[#e30613]!">
              From walk-in to delivery, on one system!
            </p>
          </div>

          <div
            style={{ transitionDelay: "0.14s" }}
            className={`order-1 w-full lg:order-2 ${rise(hero.seen)}`}
          >
                        {/* big bike on a soft orange circle, breaking out of the circle */}
            <div className="relative mx-auto max-w-2xl py-6 sm:py-10">
              {/* background shapes (mirrored: circle on the left side) */}
              <span aria-hidden="true" className="absolute left-1/2 top-1/2 block aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-100" />
              <span aria-hidden="true" className="absolute bottom-2 right-0 block h-28 w-44 rounded-3xl bg-orange-200/60 sm:h-40 sm:w-60" />
              <span aria-hidden="true" className="absolute right-2 top-2 block size-16 rounded-full border-2 border-dashed border-orange-300 sm:size-24" />
              <span aria-hidden="true" className="absolute bottom-6 left-4 block size-4 rounded-full bg-[#e30613]" />

              {/* soft shadow on the ground under the bike */}
              <span aria-hidden="true" className="absolute bottom-[14%] left-1/2 block h-5 w-[55%] -translate-x-1/2 rounded-full bg-slate-900/25 blur-xl" />

              {/* the bike: bigger than the circle, floats gently */}
              <div className="relative animate-bob motion-reduce:animate-none">
                <img
                  src={bikeImage}
                  alt="Two wheeler displayed in the showroom"
                  className="relative mx-auto block h-auto w-[104%] max-w-none -translate-x-[2%] drop-shadow-xl"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {heroStats.map(([val, lbl]) => (
                <div key={lbl} className="rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] px-2 py-3 text-center">
                  <b className="block font-hand text-xl font-bold text-[#0b1630] sm:text-2xl">{val}</b>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">{lbl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPEED TICKER — DEEP NAVY */}
      <div className="overflow-hidden border-0 border-y border-solid border-slate-200 bg-[#f4f5f8] py-4">
        <div className="flex w-max animate-marquee-left motion-reduce:animate-none">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((item, i) => (
            <span
              key={`${item}-${i}`}
              aria-hidden={i >= ticker.length}
              className="inline-flex items-center gap-5 pr-5 text-xs font-bold uppercase tracking-[0.18em] text-[#0b1630]"
            >
              {item}
              <i className="block size-1.5 rounded-full bg-[#e30613]" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. WALK-IN TO HANDOVER — WHITE (VERTICAL RAIL + DARK NAVY CONSOLE) */}
      <section ref={flow.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${rise(flow.seen)}`}>
            <div>
              <Label>The Sale, Step by Step</Label>
              <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
                From walk-in to <Accent>handover.</Accent>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="w-fit cursor-pointer rounded-full border border-solid border-slate-300 bg-[#f8fafc] px-4 py-2 text-xs font-bold text-[#0b1630] transition hover:border-[#0b1630]"
            >
              {paused ? "Resume steps" : "Pause steps"}
            </button>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[0.78fr_1.22fr]">
            {/* left vertical step rail */}
            <div role="tablist" aria-label="Two-wheeler sale steps" className="grid gap-2">
              {flowSteps.map((s, i) => {
                const Icon = s.icon;
                const active = i === step;
                return (
                  <button
                    key={s.shortName}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStep(i)}
                    className={`relative flex cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl border border-solid px-4 py-3.5 text-left transition duration-200 ${active
                      ? "border-[#0b1630] border-l-[5px] border-l-[#e30613] bg-[#f8fafc] text-[#0b1630]"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-[#f8fafc]"
                      }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-xl ${active ? "bg-[#0b1630] text-white" : "bg-slate-100 text-slate-500"
                          }`}
                      >
                        <Icon size={17} />
                      </span>
                      <span>
                        <b className="block text-sm font-extrabold text-[#0b1630]">
                          0{i + 1}. {s.shortName}
                        </b>
                        <span className="block text-[11px] text-slate-500">{s.time}</span>
                      </span>
                    </span>
                    <ChevronRight
                      size={16}
                      className={active ? "text-[#e30613]" : "text-slate-300"}
                    />
                  </button>
                );
              })}
            </div>

            {/* right dark navy preview console */}
            <div
              key={step}
              role="tabpanel"
              className="flex animate-rise flex-col justify-between overflow-hidden rounded-3xl bg-[#0b1630] text-white shadow-xl"
            >
              {/* console top chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-0 border-b border-solid border-white/10 px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="block size-2.5 rounded-full bg-[#e30613]" />
                  <span className="block size-2.5 rounded-full bg-white/30" />
                  <span className="block size-2.5 rounded-full bg-white/15" />
                  <span className="ml-2 text-[11px] font-bold text-slate-300">
                    STEP 0{step + 1} / 05 · {activeFlow.time}
                  </span>
                </div>
                <span className="rounded-full bg-[#162952] px-3 py-1 text-[11px] font-bold text-slate-200">
                  {activeFlow.status}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="m-0! font-hand text-3xl! font-bold! text-white!">
                  {activeFlow.name}
                </h3>
                <p className="m-0! mt-2! text-sm leading-6 text-slate-300!">
                  {activeFlow.copy}
                </p>

                {/* inner crisp white record card */}
                <div className="mt-6 rounded-2xl bg-white p-5 text-[#0b1630]">
                  <div className="flex items-center justify-between gap-3 border-0 border-b border-solid border-slate-200 pb-3.5">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-xl bg-[#0b1630] text-white">
                        <ActiveFlowIcon size={18} />
                      </span>
                      <div>
                        <b className="block text-sm font-extrabold">{activeFlow.panelTitle}</b>
                        <span className="text-[11px] text-slate-500">{activeFlow.panelSub}</span>
                      </div>
                    </div>
                    <span className="rounded-lg bg-[#e30613] px-3.5 py-2 text-[11px] font-bold text-white">
                      {activeFlow.buttonText}
                    </span>
                  </div>

                  <dl className="m-0 mt-4 grid grid-cols-2 gap-3">
                    {activeFlow.rows.map(([k, v]) => (
                      <div key={k} className="rounded-xl bg-[#f8fafc] px-3.5 py-2.5">
                        <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          {k}
                        </dt>
                        <dd className="m-0 mt-0.5 text-xs font-extrabold text-[#0b1630] sm:text-sm">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* progress bar + manual arrows */}
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <i
                      className="block h-full bg-[#e30613]"
                      style={{
                        width: "100%",
                        transition: !paused ? "width 4.5s linear" : "none",
                      }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous step"
                      onClick={() => setStep((s) => (s - 1 + flowSteps.length) % flowSteps.length)}
                      className="grid size-9 cursor-pointer place-items-center rounded-lg border border-solid border-white/20 bg-[#122245] text-white transition hover:border-[#e30613] hover:bg-[#e30613]"
                    >
                      <ChevronRight size={16} className="rotate-180" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next step"
                      onClick={() => setStep((s) => (s + 1) % flowSteps.length)}
                      className="grid size-9 cursor-pointer place-items-center rounded-lg border border-solid border-white/20 bg-[#122245] text-white transition hover:border-[#e30613] hover:bg-[#e30613]"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIX COUNTER TOOLS — DEEP NAVY (2-TIER BALANCED GRID, NO GRAPHS) */}
      <section ref={counter.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(counter.seen)}`}>
            <Label center>Everything at the Counter</Label>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Six tools every counter <Accent>relies on.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">
              Stock visibility, service reminders, accessories, exchange and HSRP paperwork — cleanly organized for fast daily operations.
            </p>
          </div>

          {/* tier 1: 2 wide spotlight cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Stock by colour */}
            <article
              style={{ transitionDelay: "0.08s" }}
              className={`rounded-3xl bg-white p-6 text-[#0b1630] shadow-lg sm:p-7 ${rise(counter.seen)}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-[#0b1630] text-white">
                  <Boxes size={22} />
                </span>
                <span className="rounded-md bg-[#f1f5f9] px-3 py-1 text-xs font-bold text-[#0b1630]">
                  22 units ready
                </span>
              </div>
              <h3 className="m-0! mt-4! font-hand text-2xl! font-bold! text-[#0b1630]!">
                Stock by model & colour
              </h3>
              <p className="m-0! mt-1.5! text-sm text-slate-600!">
                Check exact yard availability before promising same-day delivery.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {colourSwatches.map(([name, hex, qty]) => (
                  <div
                    key={name}
                    className="rounded-xl border border-solid border-slate-200 bg-[#f8fafc] p-3 text-center"
                  >
                    <i
                      className="mx-auto block size-5 rounded-full border border-solid border-slate-300"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="mt-1.5 block truncate text-[11px] font-bold text-[#0b1630]">
                      {name.split(" ")[0]}
                    </span>
                    <b className="text-sm font-extrabold text-[#e30613]">{qty}</b>
                  </div>
                ))}
              </div>
            </article>

            {/* Same-day delivery desk */}
            <article
              style={{ transitionDelay: "0.14s" }}
              className={`rounded-3xl border border-solid border-slate-200 bg-white p-6 text-[#0b1630] shadow-lg sm:p-7 ${rise(counter.seen)}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-[#e30613] text-white">
                  <BadgeCheck size={22} />
                </span>
                <span className="rounded-md bg-slate-200 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Handover Desk
                </span>
              </div>
              <h3 className="m-0! mt-4! font-hand text-2xl! font-bold! text-[#0b1630]!">
                Same-day delivery checklist
              </h3>
              <p className="m-0! mt-1.5! text-sm text-slate-600!">
                Complete every check cleanly so nothing slips during busy evenings.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {handoverItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl bg-[#0b1630] px-3.5 py-2.5 text-xs font-semibold text-white"
                  >
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#e30613] text-white">
                      <Check size={11} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* tier 2: 4 equal compact white cards */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <article
              style={{ transitionDelay: "0.18s" }}
              className={`flex flex-col justify-between rounded-3xl bg-white p-5 text-[#0b1630] ${rise(counter.seen)}`}
            >
              <div>
                <span className="grid size-10 place-items-center rounded-xl bg-red-50 text-[#e30613]">
                  <Bell size={19} />
                </span>
                <h3 className="m-0! mt-4! font-hand text-xl! font-bold! text-[#0b1630]!">
                  Free service alerts
                </h3>
                <p className="m-0! mt-1! text-xs leading-5 text-slate-600!">
                  Auto reminders bring riders back on schedule.
                </p>
              </div>
              <ul className="m-0 mt-4 grid list-none gap-1.5 p-0 text-[11px]">
                {serviceSchedule.map(([lbl, due]) => (
                  <li key={lbl} className="flex justify-between rounded-lg bg-[#f8fafc] px-2.5 py-1.5">
                    <b className="text-[#0b1630]">{lbl.split(" ")[0]}</b>
                    <span className="text-slate-500">{due}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article
              style={{ transitionDelay: "0.24s" }}
              className={`flex flex-col justify-between rounded-3xl bg-white p-5 text-[#0b1630] ${rise(counter.seen)}`}
            >
              <div>
                <span className="grid size-10 place-items-center rounded-xl bg-[#f1f5f9] text-[#0b1630]">
                  <HardHat size={19} />
                </span>
                <h3 className="m-0! mt-4! font-hand text-xl! font-bold! text-[#0b1630]!">
                  Accessories combo
                </h3>
                <p className="m-0! mt-1! text-xs leading-5 text-slate-600!">
                  Bill helmets and guards right with the bike.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {accessories.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-solid border-slate-200 bg-[#f8fafc] px-2 py-1 text-[10px] font-bold text-[#0b1630]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>

            <article
              style={{ transitionDelay: "0.3s" }}
              className={`flex flex-col justify-between rounded-3xl bg-white p-5 text-[#0b1630] ${rise(counter.seen)}`}
            >
              <div>
                <span className="grid size-10 place-items-center rounded-xl bg-red-50 text-[#e30613]">
                  <IndianRupee size={19} />
                </span>
                <h3 className="m-0! mt-4! font-hand text-xl! font-bold! text-[#0b1630]!">
                  Old-bike exchange
                </h3>
                <p className="m-0! mt-1! text-xs leading-5 text-slate-600!">
                  Keep RC details and deduction inside the booking.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-1 rounded-xl bg-[#0b1630] px-3 py-2.5 text-[10px] font-bold text-white">
                <span>RC</span>
                <ChevronRight size={12} className="text-[#e30613]" />
                <span>Value</span>
                <ChevronRight size={12} className="text-[#e30613]" />
                <span>Credit</span>
              </div>
            </article>

            <article
              style={{ transitionDelay: "0.36s" }}
              className={`flex flex-col justify-between rounded-3xl bg-white p-5 text-[#0b1630] ${rise(counter.seen)}`}
            >
              <div>
                <span className="grid size-10 place-items-center rounded-xl bg-[#f1f5f9] text-[#0b1630]">
                  <ShieldCheck size={19} />
                </span>
                <h3 className="m-0! mt-4! font-hand text-xl! font-bold! text-[#0b1630]!">
                  Insurance & HSRP
                </h3>
                <p className="m-0! mt-1! text-xs leading-5 text-slate-600!">
                  Track policy, RC and plate status easily.
                </p>
              </div>
              <div className="mt-4 grid gap-1.5">
                {rtoChecklist.map(([doc, state]) => (
                  <div key={doc} className="flex justify-between rounded-lg bg-[#f8fafc] px-2.5 py-1.5 text-[11px]">
                    <span className="font-semibold text-[#0b1630]">{doc}</span>
                    <b className="text-[#e30613]">{state}</b>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. EMI CALCULATOR — WHITE (INLINE PRESETS + SPLIT TICKET) */}
      <section ref={emi.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className={`text-center ${rise(emi.seen)}`}>
            <Label center>Quote in 30 Seconds</Label>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Clear EMI math <Accent>at the desk.</Accent>
            </h2>
            <p className="m-0! mx-auto! mt-3! max-w-xl text-base text-slate-600!">
              Pick a quick segment price or drag the sliders to share a monthly estimate instantly.
            </p>

            {/* inline presets */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {pricePresets.map(([label, val]) => {
                const active = price === val;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setShared(false);
                      setPrice(val);
                    }}
                    className={`cursor-pointer rounded-full border border-solid px-4 py-2 text-xs font-bold transition ${active
                      ? "border-[#0b1630] bg-[#0b1630] text-white"
                      : "border-slate-300 bg-[#f8fafc] text-[#0b1630] hover:border-[#0b1630]"
                      }`}
                  >
                    {label} · {rupee(val)}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{ transitionDelay: "0.14s" }}
            className={`mt-9 grid overflow-hidden rounded-3xl border border-solid border-slate-200 bg-[#f8fafc] shadow-xl shadow-slate-900/5 lg:grid-cols-[1.12fr_0.88fr] ${rise(emi.seen)}`}
          >
            {/* left sliders */}
            <div className="p-6 sm:p-8">
              <div className="grid gap-5">
                {(
                  [
                    ["Vehicle price", rupee(price), price, 40000, 250000, 5000, setPrice],
                    ["Down payment", rupee(downPaid), downPaid, 0, price, 1000, setDown],
                    ["Tenure", `${months} months`, months, 6, 48, 6, setMonths],
                    ["Interest rate (p.a.)", `${rate}%`, rate, 6, 24, 0.5, setRate],
                  ] as [string, string, number, number, number, number, (n: number) => void][]
                ).map(([label, shown, value, min, max, step, set]) => (
                  <label key={label} className="block">
                    <span className="flex items-center justify-between text-xs font-bold text-[#0b1630]">
                      {label}
                      <span className="rounded-md bg-white px-2.5 py-1 text-xs font-bold text-[#0b1630] ring-1 ring-slate-200">
                        {shown}
                      </span>
                    </span>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      step={step}
                      value={value}
                      onChange={(e) => {
                        setShared(false);
                        set(Number(e.target.value));
                      }}
                      aria-label={label}
                      className="mt-2.5 w-full cursor-pointer accent-[#e30613]"
                    />
                  </label>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-0 border-t border-solid border-slate-200 pt-5">
                <span className="mr-1 text-[11px] font-bold text-slate-500">Quick DP:</span>
                {([
                  ["0%", 0],
                  ["10%", 0.1],
                  ["20%", 0.2],
                  ["30%", 0.3],
                ] as [string, number][]).map(([lbl, pct]) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => {
                      setShared(false);
                      setDown(Math.round((price * pct) / 1000) * 1000);
                    }}
                    className="cursor-pointer rounded-md border border-solid border-slate-300 bg-white px-3 py-1 text-[11px] font-bold text-[#0b1630] transition hover:border-[#0b1630]"
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* right dark navy EMI ticket */}
            <div className="flex flex-col justify-between bg-[#0b1630] p-6 text-white sm:p-8">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300">
                  Estimated Monthly EMI
                </span>
                <b className="mt-1 block font-hand text-5xl font-bold text-white">
                  {rupee(monthly)}
                </b>
                <span className="text-xs text-slate-300">
                  {months} months at {rate}% p.a.
                </span>

                {/* solid horizontal ratio bar */}
                <div className="mt-6">
                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full bg-white transition-all duration-300"
                      style={{ width: `${loanPct}%` }}
                    />
                    <div
                      className="h-full bg-[#e30613] transition-all duration-300"
                      style={{ width: `${interestPct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[11px] font-bold">
                    <span className="text-white">Principal {loanPct}%</span>
                    <span className="text-[#e30613]">Interest {interestPct}%</span>
                  </div>
                </div>

                <dl className="m-0 mt-6 grid gap-2.5 text-xs">
                  {(
                    [
                      ["Loan amount", rupee(loan)],
                      ["Total interest", rupee(interest)],
                      ["Total payable (incl. DP)", rupee(total + downPaid)],
                    ] as [string, string][]
                  ).map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between border-0 border-b border-solid border-white/10 pb-2"
                    >
                      <dt className="text-slate-300">{k}</dt>
                      <dd className="m-0 font-bold text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShared(true)}
                  className="w-full cursor-pointer rounded-xl border-0 bg-[#e30613] py-3.5 text-xs font-bold text-white transition hover:bg-[#c80510]"
                >
                  Share this quote
                </button>
                {shared && (
                  <p className="m-0! mt-3! flex items-center justify-center gap-1.5 rounded-lg bg-[#162952] px-3 py-2 text-[11px] font-bold text-white!">
                    <Check size={13} className="text-[#e30613]" />
                    Ready: {rupee(monthly)}/mo × {months}m (DP {rupee(downPaid)})
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="m-0! mt-4! text-center text-[11px] text-slate-400!">
            Illustrative calculation only. Actual rates depend on your finance partner.
          </p>
        </div>
      </section>

      {/* 6. VEHICLE LINE-UP — DEEP NAVY (4 TALL ACCENT CARDS) */}
      <section ref={lineup.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(lineup.seen)}`}>
            <Label center>Every Kind of Two-Wheeler</Label>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Whatever you sell, <Accent>it fits.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">
              Commuters, scooters, sports bikes or EVs — handle every segment cleanly inside one showroom system.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((item, i) => {
              const Icon = categoryIcon[item.kind];
              return (
                <article
                  key={item.name}
                  style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
                  className={`flex flex-col justify-between overflow-hidden rounded-3xl border border-solid border-slate-200 bg-white ${rise(lineup.seen)}`}
                >
                  <span
                    className={`block h-1.5 w-full ${item.redBar ? "bg-[#e30613]" : "bg-white"}`}
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`grid size-12 place-items-center rounded-2xl text-white ${item.redBar ? "bg-[#e30613]" : "bg-[#0b1630]"
                            }`}
                        >
                          <Icon size={22} />
                        </span>
                        <span className="text-xs font-bold text-slate-500">0{i + 1}</span>
                      </div>
                      <span className="mt-5 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-600">
                        {item.label}
                      </span>
                      <h3 className="m-0! mt-1! font-hand text-2xl! font-bold! text-[#0b1630]!">
                        {item.name}
                      </h3>
                      <p className="m-0! mt-2! text-xs leading-5 text-slate-600!">{item.copy}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-0 border-t border-solid border-slate-200 pt-4">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-200 px-2.5 py-1 text-[10px] font-bold text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. A DAY IN THE SHOWROOM — WHITE (2x2 SHIFT MATRIX) */}
      <section ref={day.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(day.seen)}`}>
            <Label center>A Day in the Showroom</Label>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Morning to night, <Accent>under control.</Accent>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {dayPlan.map(([time, title, copy, pills, Icon], i) => (
              <article
                key={title}
                style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
                className={`flex flex-col justify-between rounded-3xl border border-solid border-slate-200 bg-[#f8fafc] p-6 sm:p-7 ${rise(day.seen)}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`grid size-11 place-items-center rounded-xl text-white ${i % 2 === 0 ? "bg-[#0b1630]" : "bg-[#e30613]"
                        }`}
                    >
                      <Icon size={20} />
                    </span>
                    <span className="rounded-lg bg-[#0b1630] px-3 py-1 text-xs font-bold text-white">
                      {time}
                    </span>
                  </div>
                  <h3 className="m-0! mt-5! font-hand text-2xl! font-bold! text-[#0b1630]!">
                    {title}
                  </h3>
                  <p className="m-0! mt-2! text-sm leading-6 text-slate-600!">{copy}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {pills.map((p) => (
                    <span
                      key={p}
                      className="inline-flex items-center gap-1.5 rounded-full border border-solid border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-[#0b1630]"
                    >
                      <Check size={12} className="text-[#e30613]" /> {p}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ + SHOWROOM IMAGE BESIDE IT — DEEP NAVY */}
      <section ref={faq.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* left questions accordion */}
          <div className={rise(faq.seen)}>
            <Label>Questions Dealers Ask</Label>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Good to <Accent>know.</Accent>
            </h2>

            <div className="mt-8 grid gap-3">
              {faqs.map(([q, a], i) => {
                const open = openFaq === i;
                return (
                  <div
                    key={q}
                    className={`overflow-hidden rounded-2xl border border-solid transition duration-200 ${open ? "border-[#e30613] bg-white" : "border-slate-200 bg-white"
                      }`}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-5 py-4 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-xs font-bold ${open ? "text-[#e30613]" : "text-slate-500"
                            }`}
                        >
                          0{i + 1}
                        </span>
                        <span className="text-sm font-bold text-[#0b1630]">{q}</span>
                      </span>
                      <span
                        className={`grid size-7 shrink-0 place-items-center rounded-lg transition duration-200 ${open ? "bg-[#e30613] text-white" : "bg-[#0b1630] text-slate-600"
                          }`}
                      >
                        <ChevronDown
                          size={15}
                          className={`transition duration-200 ${open ? "rotate-180" : ""}`}
                        />
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <p className="m-0! pb-4 pl-12 pr-5 text-sm leading-6 text-slate-600!">
                          {a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* right showroom image beside questions */}
          <div style={{ transitionDelay: "0.16s" }} className={`lg:sticky lg:top-24 ${rise(faq.seen)}`}>
            <div className="overflow-hidden rounded-3xl border border-solid border-slate-200 bg-white shadow-2xl">
              <img
                src={bikeImage}
                alt="Two-wheeler dealership floor"
                className="block aspect-[4/3] w-full object-cover"
              />
              <div className="p-6">
                <span className="inline-block rounded-md bg-[#e30613] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  Live Walkthrough
                </span>
                <h3 className="m-0! mt-3! font-hand text-2xl! font-bold! text-[#0b1630]!">
                  Want to see your own workflow?
                </h3>
                <p className="m-0! mt-1.5! text-xs leading-5 text-slate-600!">
                  Walk us through your showroom counters and we will show exactly how AutoBook fits.
                </p>
                <AppLink
                  route="contact"
                  className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#0b1630]! no-underline transition hover:bg-slate-100"
                >
                  Talk to our team
                  <ArrowRight size={14} className="transition duration-200 group-hover:translate-x-1" />
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. GET STARTED, INDUSTRIES, BRANDS & CLOSING CTA — SOFT SLATE */}
      <section ref={end.ref} className="border-0 border-t border-solid border-slate-200 bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={rise(end.seen)}>
            <Label>Get Started</Label>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Start with <Accent>these.</Accent>
            </h2>
            <p className="m-0! mt-2! text-base text-slate-600!">
              Go live with your core team first and add modules whenever you need them.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {startWith.map(([Icon, name, copy, route], i) => (
              <div key={name} style={{ transitionDelay: `${0.1 + i * 0.08}s` }} className={rise(end.seen)}>
                <AppLink
                  route={route}
                  className="group box-border flex h-full items-center gap-4 rounded-2xl border border-solid border-slate-200 bg-white p-5 no-underline transition duration-200 hover:-translate-y-1 hover:border-[#0b1630] hover:shadow-lg"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#0b1630] text-white transition duration-200 group-hover:bg-[#e30613]">
                    <Icon size={21} />
                  </span>
                  <span>
                    <b className="block text-sm font-extrabold text-[#0b1630]">{name}</b>
                    <span className="mt-0.5 block text-xs text-slate-600">{copy}</span>
                  </span>
                </AppLink>
              </div>
            ))}
          </div>

          {/* other industries */}
          <div className="mt-12">
            <p className="m-0! mb-4! text-xs font-bold uppercase tracking-[0.18em] text-slate-500!">
              Other Industries We Serve
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {otherIndustries.map(([label, copy, route]) => (
                <AppLink
                  key={route}
                  route={route}
                  className="group box-border flex items-center justify-between gap-3 rounded-2xl border border-solid border-slate-200 bg-white px-5 py-4 no-underline transition duration-200 hover:border-[#0b1630]"
                >
                  <span>
                    <b className="block font-hand text-xl font-bold text-[#0b1630]">{label}</b>
                    <span className="mt-0.5 block text-xs text-slate-500">{copy}</span>
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f1f5f9] text-[#0b1630] transition duration-200 group-hover:bg-[#0b1630] group-hover:text-white">
                    <ArrowRight size={15} />
                  </span>
                </AppLink>
              ))}
            </div>
          </div>

          {/* open hairline-bounded brand marquee */}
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

          {/* closing banner — Deep Navy */}
          <div className="mt-14 overflow-hidden rounded-3xl bg-[#0b1630] p-7 text-white shadow-xl sm:p-10 md:p-12">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4 sm:items-center">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#e30613] text-white">
                  <CalendarCheck size={26} />
                </span>
                <div>
                  <h2 className="m-0! font-hand text-3xl! font-bold! text-white! md:text-4xl!">
                    Ready for the fast lane?
                  </h2>
                  <p className="m-0! mt-1! text-sm text-slate-300!">
                    See AutoBook mapped directly to your two-wheeler showroom — no technical jargon.
                  </p>
                </div>
              </div>

              <AppLink
                route="contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
              >
                Book a free demo
                <ArrowRight size={16} className="transition duration-200 group-hover:translate-x-1" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}