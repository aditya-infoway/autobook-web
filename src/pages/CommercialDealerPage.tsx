import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  FileText,
  House,
  Landmark,
  Minus,
  Package,
  Plus,
  Route,
  ShieldCheck,
  Truck,
  Users,
  Warehouse,
  Wrench,
} from "lucide-react";
import { AppLink } from "../components/Link";
import { brandLogos } from "../data/navigation";

const truckImage = "/brands/COMMERCIAL.png";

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

function Kicker({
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
      className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] ${dark ? "text-slate-300" : "text-[#0b1630]"
        } ${center ? "justify-center" : ""}`}
    >
      <span
        className={`grid size-5 place-items-center rounded ${dark ? "bg-[#e30613] text-white" : "bg-[#0b1630] text-white"
          }`}
      >
        <Truck size={12} />
      </span>
      {children}
      <i className="block h-0.5 w-6 bg-[#e30613]" />
    </span>
  );
}

const lakh = (n: number) => "₹ " + n.toFixed(2) + " L";

/* ---------- content ---------- */

const heroTicks = [
  "Multi-unit quotes with body type & GST",
  "Live chassis tracking at body builders",
  "AMC & fleet service reminders on one record",
];

const milestones = ["Quote", "Order", "Body built", "Dispatch", "Delivered"];

const vehicles: [string, string, number][] = [
  ["Pickup", "Small loads, city runs", 8],
  ["Light truck", "Goods in and around town", 14],
  ["Heavy truck", "Long haul and heavy loads", 32],
  ["Bus", "Staff and school transport", 28],
];

const bodies: [string, number][] = [
  ["Open body", 0],
  ["Closed body", 1.5],
  ["Tipper", 3],
];

const stages: { name: string; pill: string; bar: string }[] = [
  { name: "Ordered", pill: "bg-slate-100 text-[#0b1630]", bar: "bg-slate-400" },
  { name: "Body building", pill: "bg-red-50 text-[#e30613]", bar: "bg-[#e30613]" },
  { name: "Ready", pill: "bg-[#0b1630] text-white", bar: "bg-[#0b1630]" },
  { name: "Delivered", pill: "bg-emerald-50 text-emerald-700", bar: "bg-emerald-600" },
];

const orders: [string, string, string][] = [
  ["Order 101", "5 pickups", "Open body"],
  ["Order 102", "2 heavy trucks", "Tipper"],
  ["Order 103", "10 light trucks", "Closed body"],
  ["Order 104", "3 buses", "School spec"],
  ["Order 105", "1 tipper", "Heavy duty"],
  ["Order 106", "6 pickups", "Open body"],
];

const features: [LucideIcon, string, string][] = [
  [FileText, "Fleet quotations", "Build one structured quote covering multiple vehicles, body types and bulk quantities."],
  [ClipboardList, "Order tracking", "Follow every commercial booking from purchase order through final yard handover."],
  [Wrench, "Body building", "Track chassis movement at the body fabricator and update buyers before delivery."],
  [Landmark, "Finance & approvals", "Keep disbursements, LC papers, payment receipts and manager sign-offs together."],
  [CalendarClock, "Service contracts", "Schedule preventive maintenance across every vehicle in a customer's fleet."],
  [ShieldCheck, "Delivery paperwork", "Verify insurance, permits and registration before any truck leaves the gate."],
];

const fleets: [string, number, string, number, string, string][] = [
  ["Sample Logistics", 24, "In 5 days", 82, "bg-[#e30613]", "Due soon"],
  ["Sample Transport", 12, "In 12 days", 55, "bg-[#0b1630]", "Upcoming"],
  ["Sample School Buses", 8, "In 21 days", 30, "bg-emerald-600", "Scheduled"],
  ["Sample Builders", 15, "In 28 days", 18, "bg-emerald-600", "Scheduled"],
];

const faqs: [string, string][] = [
  [
    "Can I make one quote for a big fleet order?",
    "Yes. A single quotation can include multiple vehicles with body type, quantity and fleet discounts shown cleanly.",
  ],
  [
    "Can I follow the body building stage?",
    "Each order moves through visible stages, including body building, so buyers always know where their vehicles stand.",
  ],
  [
    "Can I see every vehicle a customer owns?",
    "All sold vehicles remain linked under the fleet account, along with registration papers and service schedules.",
  ],
  [
    "How do service reminders work for fleets?",
    "Maintenance dates are tracked per vehicle, making it easy to plan batch workshop visits for a whole fleet.",
  ],
  [
    "Does it work for buses and tippers too?",
    "Yes. Capture vehicle type, body fabrication spec and custom requirements directly on every quote and order.",
  ],
  [
    "Do I need every module on day one?",
    "No. Start with Sales & CRM and add stock, finance, workshop or gate management whenever your team is ready.",
  ],
];

const startWith: [LucideIcon, string, string, "mod-sales-crm" | "mod-finance-banking" | "mod-vehicle-gate"][] = [
  [Users, "Sales & CRM", "Enquiries, fleet quotes and follow-ups.", "mod-sales-crm"],
  [Landmark, "Finance & Banking", "Payments, loans and approvals.", "mod-finance-banking"],
  [Truck, "Vehicle & Gate", "Chassis movement in and out of the yard.", "mod-vehicle-gate"],
];

const otherIndustries: [string, string, "ind-car" | "ind-two-wheeler" | "ind-ev"][] = [
  ["Car Dealership", "Showroom, workshop and gate on one system.", "ind-car"],
  ["Two Wheeler Dealer", "Fast walk-ins, quick bookings, steady service.", "ind-two-wheeler"],
  ["EV Dealer", "Bookings, charging setup and service.", "ind-ev"],
];

/* ---------- main page ---------- */

export function CommercialDealerPage() {
  const hero = useSeen();
  const road = useSeen();
  const quote = useSeen();
  const board = useSeen();
  const feat = useSeen();
  const fleet = useSeen();
  const faq = useSeen();
  const end = useSeen();

  // fleet quote builder
  const [vehicle, setVehicle] = useState(1);
  const [qty, setQty] = useState(5);
  const [body, setBody] = useState(0);
  const [discount, setDiscount] = useState(2);
  const [saved, setSaved] = useState(false);

  const unit = vehicles[vehicle][2] + bodies[body][1];
  const gross = unit * qty;
  const off = (gross * discount) / 100;
  const taxable = gross - off;
  const gst = taxable * 0.18;
  const total = taxable + gst;

  const resetQuote = () => {
    setVehicle(1);
    setQty(5);
    setBody(0);
    setDiscount(2);
    setSaved(false);
  };

  // live order tracker list (filterable)
  const [stage, setStage] = useState<number[]>([0, 1, 2, 0, 1, 3]);
  const [filter, setFilter] = useState<number>(-1);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!board.seen || paused) return;
    let turn = 0;
    const id = window.setInterval(() => {
      const index = turn % orders.length;
      turn += 1;
      setStage((list) => list.map((s, i) => (i === index ? (s + 1) % stages.length : s)));
    }, 2200);
    return () => window.clearInterval(id);
  }, [board.seen, paused]);

  const visibleOrders = orders
    .map((order, i) => ({ order, i, currentStage: stage[i] }))
    .filter((entry) => filter === -1 || entry.currentStage === filter);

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
            <Truck size={16} />
            Commercial Dealer
          </li>
        </ol>
      </nav>

      {/* 1. HERO — WHITE (LEFT CONTENT, RIGHT BIG IMAGE) */}
      <section ref={hero.ref} className="overflow-hidden bg-white px-4 py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* left content */}
          <div className={rise(hero.seen)}>
            <Kicker>For Commercial Vehicle Dealers</Kicker>
            <h1 className="m-0! mt-5! font-hand text-5xl! font-bold! leading-[1.08]! text-[#0b1630]! sm:text-6xl!">
              Built for <Accent>commercial</Accent> fleet dealerships.
            </h1>
            <p className="m-0! mt-5! max-w-lg text-base leading-7 text-slate-600!">
              Fleet quotes, body building, yard dispatch and long-term service contracts — all organized in one clean system built for heavy B2B orders.
            </p>

            <ul className="m-0 mt-6 grid list-none gap-2.5 p-0">
              {heroTicks.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-semibold text-[#0b1630]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#e30613] text-white">
                    <Check size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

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
          </div>

          {/* right: big truck */}
          <div style={{ transitionDelay: "0.14s" }} className={`w-full ${rise(hero.seen)}`}>
            <div className="relative mx-auto max-w-2xl py-6 sm:py-10">
              <span aria-hidden="true" className="absolute left-1/2 top-1/2 block aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-100" />
              <span aria-hidden="true" className="absolute bottom-2 left-0 block h-28 w-44 rounded-3xl bg-orange-200/60 sm:h-40 sm:w-60" />
              <span aria-hidden="true" className="absolute left-2 top-2 block size-16 rounded-full border-2 border-dashed border-orange-300 sm:size-24" />
              <span aria-hidden="true" className="absolute bottom-6 right-4 block size-4 rounded-full bg-[#e30613]" />

              {/* soft shadow on the ground under the truck */}
              <span aria-hidden="true" className="absolute bottom-[13%] left-1/2 block h-5 w-[66%] -translate-x-1/2 rounded-full bg-slate-900/25 blur-xl" />

              {/* the truck: bigger than the circle, floats gently */}
              <div className="relative animate-bob motion-reduce:animate-none">
                <img
                  src={truckImage}
                  alt="Commercial fleet trucks"
                  className="relative mx-auto block h-auto w-[110%] max-w-none -translate-x-[5%] drop-shadow-xl"
                />
              </div>
            </div>

            <div className="mt-2 grid grid-cols-3 gap-3">
              {["Pickups", "Trucks", "Buses"].map((seg) => (
                <div
                  key={seg}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] py-3 text-xs font-bold text-[#0b1630]"
                >
                  <Route size={13} className="text-[#e30613]" />
                  {seg}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ORDER JOURNEY LINE — DEEP NAVY */}
      <section ref={road.ref} className="bg-[#f4f5f8] px-4 py-12 md:py-16">
        <div className="mx-auto max-w-5xl">
          <p className={`m-0! text-center font-hand text-3xl! font-bold! text-[#0b1630]! md:text-4xl! ${rise(road.seen)}`}>
            Every order, <Accent>mile by mile.</Accent>
          </p>

          <div className="relative mt-9">
            <span
              className="absolute left-[10%] right-[10%] top-5 hidden h-0.5 bg-slate-300 sm:block"
              aria-hidden="true"
            />
            <ol className="relative m-0 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-5">
              {milestones.map((m, i) => (
                <li
                  key={m}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                  className={`text-center ${rise(road.seen)}`}
                >
                  <span
                    className={`relative z-10 mx-auto grid size-10 place-items-center rounded-full text-xs font-extrabold ring-8 ring-[#f4f5f8] ${i === 4 ? "bg-[#e30613] text-white" : "bg-[#0b1630] text-white"
                      }`}
                  >
                    0{i + 1}
                  </span>
                  <span className="mt-3 block text-xs font-bold text-slate-600 sm:text-sm">{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3. FLEET QUOTE STUDIO — WHITE (TOP VEHICLE TABS + SPLIT SUMMARY) */}
      <section ref={quote.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(quote.seen)}`}>
            <Kicker center>Fleet Quote</Kicker>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Quote an entire fleet in <Accent>one sheet.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">
              Pick a vehicle class below, choose the body type and quantity — totals recalculate live with GST.
            </p>
          </div>

          {/* horizontal vehicle selector tabs */}
          <div
            role="tablist"
            aria-label="Vehicle classes"
            className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {vehicles.map(([name, note, basePrice], i) => {
              const active = vehicle === i;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSaved(false);
                    setVehicle(i);
                  }}
                  className={`cursor-pointer rounded-2xl border border-solid p-4 text-left transition duration-200 ${active
                    ? "border-[#0b1630] bg-[#0b1630] text-white shadow-md"
                    : "border-slate-200 bg-[#f8fafc] text-[#0b1630] hover:border-[#0b1630]"
                    }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Truck size={19} className={active ? "text-[#e30613]" : "text-slate-400"} />
                    <span
                      className={`text-xs font-bold ${active ? "text-slate-200" : "text-slate-500"
                        }`}
                    >
                      ₹ {basePrice} L
                    </span>
                  </div>
                  <b className="mt-2.5 block text-sm font-extrabold">{name}</b>
                  <span className={`block text-[11px] ${active ? "text-slate-300" : "text-slate-500"}`}>
                    {note}
                  </span>
                </button>
              );
            })}
          </div>

          {/* configurator + dark navy summary */}
          <div
            style={{ transitionDelay: "0.14s" }}
            className={`mt-5 grid overflow-hidden rounded-3xl border border-solid border-slate-200 shadow-lg lg:grid-cols-[1.08fr_0.92fr] ${rise(quote.seen)}`}
          >
            {/* left options */}
            <div className="bg-[#f8fafc] p-6 sm:p-8">
              <b className="block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Body Fabrication
              </b>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {bodies.map(([name, add], i) => {
                  const active = body === i;
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSaved(false);
                        setBody(i);
                      }}
                      className={`cursor-pointer rounded-xl border border-solid px-4 py-3 text-left transition duration-200 ${active
                        ? "border-[#e30613] bg-[#e30613] text-white"
                        : "border-slate-200 bg-white text-[#0b1630] hover:border-[#0b1630]"
                        }`}
                    >
                      <b className="block text-xs font-bold">{name}</b>
                      <span
                        className={`mt-0.5 block text-[10px] ${active ? "text-white/85" : "text-slate-500"
                          }`}
                      >
                        {add === 0 ? "Standard" : `+ ₹ ${add} L`}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div>
                  <b className="block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    Quantity (units)
                  </b>
                  <div className="mt-3 inline-flex items-center gap-3 rounded-xl border border-solid border-slate-300 bg-white p-1.5">
                    <button
                      type="button"
                      aria-label="Fewer vehicles"
                      onClick={() => {
                        setSaved(false);
                        setQty((q) => Math.max(1, q - 1));
                      }}
                      className="grid size-9 cursor-pointer place-items-center rounded-lg border-0 bg-[#f1f5f9] text-[#0b1630] transition hover:bg-[#0b1630] hover:text-white"
                    >
                      <Minus size={15} />
                    </button>
                    <b className="w-10 text-center text-lg font-extrabold text-[#0b1630]">
                      {qty}
                    </b>
                    <button
                      type="button"
                      aria-label="More vehicles"
                      onClick={() => {
                        setSaved(false);
                        setQty((q) => Math.min(50, q + 1));
                      }}
                      className="grid size-9 cursor-pointer place-items-center rounded-lg border-0 bg-[#f1f5f9] text-[#0b1630] transition hover:bg-[#0b1630] hover:text-white"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <label className="block">
                  <b className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    Fleet Discount
                    <span className="rounded bg-[#0b1630] px-2 py-0.5 text-xs text-white">
                      {discount}%
                    </span>
                  </b>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={0.5}
                    value={discount}
                    onChange={(e) => {
                      setSaved(false);
                      setDiscount(Number(e.target.value));
                    }}
                    aria-label="Fleet discount"
                    className="mt-5 w-full cursor-pointer accent-[#e30613]"
                  />
                </label>
              </div>

              <p className="m-0! mt-7! text-[11px] text-slate-500!">
                Sample pricing for illustration only. Final quotes depend on model, body spec and local taxes.
              </p>
            </div>

            {/* right dark navy summary */}
            <div className="flex flex-col justify-between bg-[#0b1630] p-6 text-white sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <b className="font-hand text-2xl font-bold text-white">Quote Summary</b>
                  <span className="rounded bg-[#162952] px-2.5 py-1 text-[10px] font-bold text-slate-300">
                    FQ-408
                  </span>
                </div>
                <p className="m-0! mt-1! text-xs text-slate-300!">
                  {qty} × {vehicles[vehicle][0]} · {bodies[body][0]}
                </p>

                <dl className="m-0 mt-5 grid gap-2.5 text-sm">
                  {(
                    [
                      ["Unit price (incl. body)", lakh(unit)],
                      ["Gross subtotal", lakh(gross)],
                      [`Discount (${discount}%)`, "- " + lakh(off)],
                      ["GST (18%)", lakh(gst)],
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
                <div className="flex items-end justify-between border-0 border-b border-solid border-white/15 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Grand Total
                  </span>
                  <b className="font-hand text-4xl font-bold text-white">{lakh(total)}</b>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSaved(true)}
                    className="flex-1 cursor-pointer rounded-xl border-0 bg-[#e30613] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#c80510]"
                  >
                    Save quote summary
                  </button>
                  <button
                    type="button"
                    onClick={resetQuote}
                    className="cursor-pointer rounded-xl border border-solid border-white/25 bg-transparent px-4 py-3 text-xs font-bold text-white transition hover:border-white"
                  >
                    Reset
                  </button>
                </div>

                {saved && (
                  <p className="m-0! mt-3! flex items-center gap-1.5 rounded-lg bg-[#162952] px-3 py-2 text-[11px] font-bold text-white!">
                    <Check size={13} className="text-[#e30613]" />
                    Saved: {qty} × {vehicles[vehicle][0]} — {lakh(total)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FILTERABLE LIVE ORDER TRACKER — DEEP NAVY (HORIZONTAL LIST) */}
      <section ref={board.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between ${rise(board.seen)}`}>
            <div>
              <Kicker>Live Order Tracker</Kicker>
              <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
                Every order, <Accent>in view.</Accent>
              </h2>
              <p className="m-0! mt-2! max-w-lg text-base text-slate-600!">
                Filter by dispatch stage to see which vehicles are in fabrication, ready or delivered.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="w-fit cursor-pointer rounded-full border border-solid border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0b1630] transition hover:border-white"
            >
              {paused ? "Resume updates" : "Pause updates"}
            </button>
          </div>

          {/* filter tabs */}
          <div className="mt-7 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter(-1)}
              className={`cursor-pointer rounded-full border border-solid px-4 py-1.5 text-xs font-bold transition ${filter === -1
                ? "border-[#e30613] bg-[#e30613] text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-white/40"
                }`}
            >
              All ({orders.length})
            </button>
            {stages.map((st, idx) => (
              <button
                key={st.name}
                type="button"
                onClick={() => setFilter(idx)}
                className={`cursor-pointer rounded-full border border-solid px-4 py-1.5 text-xs font-bold transition ${filter === idx
                  ? "border-[#e30613] bg-[#e30613] text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-white/40"
                  }`}
              >
                {st.name} ({stage.filter((s) => s === idx).length})
              </button>
            ))}
          </div>

          {/* horizontal manifest rows */}
          <div style={{ transitionDelay: "0.14s" }} className={`mt-6 grid gap-3 ${rise(board.seen)}`}>
            {visibleOrders.length === 0 ? (
              <div className="rounded-2xl border border-solid border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
                No orders in this stage right now.
              </div>
            ) : (
              visibleOrders.map(({ order: [id, what, spec], currentStage }) => {
                const meta = stages[currentStage];
                return (
                  <div
                    key={id}
                    className="grid items-center gap-4 rounded-2xl bg-white px-5 py-4 text-[#0b1630] md:grid-cols-[200px_1fr_140px]"
                  >
                    <div>
                      <b className="block text-sm font-extrabold">{id}</b>
                      <span className="text-xs text-slate-500">
                        {what} · {spec}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-1.5">
                      {stages.map((s, n) => (
                        <div key={s.name} className="min-w-0">
                          <span
                            className={`block h-2 rounded-full transition-colors duration-300 ${n <= currentStage ? meta.bar : "bg-slate-200"
                              }`}
                          />
                          <span className="mt-1 hidden truncate text-[10px] font-semibold text-slate-500 sm:block">
                            {s.name}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="md:text-right">
                      <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold ${meta.pill}`}>
                        {meta.name}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
          <p className="m-0! mt-4! text-center text-[11px] text-slate-500!">
            Sample orders cycling through stages automatically.
          </p>
        </div>
      </section>

      {/* 5. BIG-ORDER CAPABILITIES — WHITE (3x2 ELEVATED NUMBERED CARDS) */}
      <section ref={feat.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(feat.seen)}`}>
            <Kicker center>What You Get</Kicker>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Made for <Accent>big orders.</Accent>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([Icon, name, copy], i) => (
              <article
                key={name}
                style={{ transitionDelay: `${0.08 + i * 0.06}s` }}
                className={`group relative overflow-hidden rounded-3xl border border-solid border-slate-200 bg-[#f8fafc] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#0b1630] hover:bg-white hover:shadow-lg ${rise(feat.seen)}`}
              >
                <span className="pointer-events-none absolute right-4 top-2 font-hand text-6xl font-bold leading-none text-slate-200 transition-colors group-hover:text-red-100">
                  0{i + 1}
                </span>
                <span className="relative grid size-12 place-items-center rounded-xl bg-[#0b1630] text-white transition-colors duration-200 group-hover:bg-[#e30613]">
                  <Icon size={21} />
                </span>
                <h3 className="relative m-0! mt-4! font-hand text-2xl! font-bold! text-[#0b1630]!">
                  {name}
                </h3>
                <p className="relative m-0! mt-2! text-sm leading-6 text-slate-600!">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FLEET ACCOUNTS — DEEP NAVY (2x2 WHITE ACCOUNT CARDS) */}
      <section ref={fleet.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`grid items-end gap-6 lg:grid-cols-[1fr_1fr] ${rise(fleet.seen)}`}>
            <div>
              <Kicker>Fleet Customers</Kicker>
              <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
                One account, <Accent>every vehicle.</Accent>
              </h2>
            </div>
            <p className="m-0! text-base leading-7 text-slate-600!">
              Commercial buyers stay for years. Keep every truck, bus, permit and AMC service reminder grouped cleanly under the customer&apos;s fleet profile.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {fleets.map(([name, count, when, fill, color, badge], i) => (
              <div
                key={name}
                style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
                className={`rounded-3xl bg-white p-6 text-[#0b1630] shadow-lg ${rise(fleet.seen)}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="m-0! font-hand text-2xl! font-bold! text-[#0b1630]!">{name}</h3>
                    <span className="text-xs font-semibold text-slate-500">{count} active vehicles</span>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${badge === "Due soon"
                      ? "bg-red-50 text-[#e30613]"
                      : badge === "Upcoming"
                        ? "bg-[#f1f5f9] text-[#0b1630]"
                        : "bg-emerald-50 text-emerald-700"
                      }`}
                  >
                    {badge}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5 text-slate-600">
                    <CalendarClock size={14} className="text-[#e30613]" />
                    Next service: {when}
                  </span>
                  <span className="text-[#0b1630]">{fill}%</span>
                </div>
                <span className="mt-2 block h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <i
                    className={`block h-full rounded-full transition-all duration-1000 ease-out ${color}`}
                    style={{
                      width: fleet.seen ? `${fill}%` : "0%",
                      transitionDelay: `${0.25 + i * 0.12}s`,
                    }}
                  />
                </span>
              </div>
            ))}
          </div>
          <p className="m-0! mt-4! text-center text-[11px] text-slate-500!">
            Sample fleet accounts. The bar shows proximity to the next scheduled service.
          </p>
        </div>
      </section>

      {/* 7. FAQ — WHITE (LEFT QUESTIONS, RIGHT IMAGE) */}
      <section ref={faq.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* left accordion */}
          <div className={rise(faq.seen)}>
            <Kicker>Questions Dealers Ask</Kicker>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Good to <Accent>know.</Accent>
            </h2>

            <div className="mt-8 grid gap-3">
              {faqs.map(([q, a], i) => {
                const open = openFaq === i;
                return (
                  <div
                    key={q}
                    className={`overflow-hidden rounded-2xl border border-solid transition duration-200 ${open ? "border-[#0b1630] bg-[#f8fafc]" : "border-slate-200 bg-white"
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
                          className={`text-xs font-extrabold ${open ? "text-[#e30613]" : "text-slate-400"
                            }`}
                        >
                          0{i + 1}
                        </span>
                        <span className="text-sm font-bold text-[#0b1630]">{q}</span>
                      </span>
                      <span
                        className={`grid size-7 shrink-0 place-items-center rounded-lg transition duration-200 ${open ? "bg-[#e30613] text-white" : "bg-[#f1f5f9] text-[#0b1630]"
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

          {/* right clean image beside questions */}
          <div style={{ transitionDelay: "0.14s" }} className={`lg:sticky lg:top-24 ${rise(faq.seen)}`}>
            <div className="overflow-hidden rounded-3xl border border-solid border-slate-200 bg-white shadow-xl">
              <img
                src={truckImage}
                alt="Commercial vehicles at the depot"
                className="block h-auto w-full"
              />
              <div className="p-6 text-[#0b1630]">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#e30613] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  <Warehouse size={12} /> Fleet Depot
                </span>
                <h3 className="m-0! mt-3! font-hand text-2xl! font-bold! text-[#0b1630]!">
                  Yard, orders & papers in sync.
                </h3>
                <p className="m-0! mt-1.5! text-xs leading-5 text-slate-600!">
                  Walk us through your commercial dealership and we will show how AutoBook maps to your workflow.
                </p>
                <AppLink
                  route="contact"
                  className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b1630] px-5 py-3 text-xs font-bold text-white! no-underline transition hover:bg-[#e30613]"
                >
                  Book a fleet walkthrough
                  <ArrowRight size={14} className="transition duration-200 group-hover:translate-x-1" />
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. GET STARTED, INDUSTRIES, BRANDS & CLOSING CTA — SOFT SLATE */}
      <section ref={end.ref} className="border-0 border-t border-solid border-slate-200 bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={rise(end.seen)}>
            <Kicker>Get Started</Kicker>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Start with <Accent>these.</Accent>
            </h2>
            <p className="m-0! mt-2! text-base text-slate-600!">
              Start lean with core commercial modules and scale as your yard expands.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {startWith.map(([Icon, name, copy, route], i) => (
              <div key={name} style={{ transitionDelay: `${0.1 + i * 0.08}s` }} className={rise(end.seen)}>
                <AppLink
                  route={route}
                  className="group box-border flex h-full flex-col overflow-hidden rounded-2xl border border-solid border-slate-200 bg-white no-underline transition duration-200 hover:-translate-y-1 hover:border-[#0b1630] hover:shadow-md"
                >
                  <span className="block h-1.5 w-full bg-[#0b1630] transition-colors group-hover:bg-[#e30613]" />
                  <div className="flex flex-1 items-center gap-4 p-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#f1f5f9] text-[#0b1630] transition duration-200 group-hover:bg-[#e30613] group-hover:text-white">
                      <Icon size={21} />
                    </span>
                    <div>
                      <b className="block font-hand text-xl font-bold text-[#0b1630]">{name}</b>
                      <span className="mt-0.5 block text-xs text-slate-600">{copy}</span>
                    </div>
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
              {otherIndustries.map(([label, copy, route], i) => (
                <AppLink
                  key={route}
                  route={route}
                  className="group box-border flex items-center justify-between gap-3 rounded-2xl border border-solid border-slate-300 bg-white px-5 py-4 no-underline transition duration-200 hover:border-[#0b1630]"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1 text-xs font-extrabold text-[#e30613]">0{i + 1}</span>
                    <span>
                      <b className="block font-hand text-xl font-bold text-[#0b1630]">{label}</b>
                      <span className="mt-0.5 block text-xs text-slate-500">{copy}</span>
                    </span>
                  </div>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f1f5f9] text-[#0b1630] transition duration-200 group-hover:bg-[#0b1630] group-hover:text-white">
                    <ArrowRight size={14} />
                  </span>
                </AppLink>
              ))}
            </div>
          </div>

          {/* brand logos marquee */}
          <div className="mt-14 rounded-2xl border border-solid border-slate-200 bg-white px-4 py-8 sm:px-8">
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

          {/* centered deep-navy closing CTA */}
          <div className="mt-14 rounded-3xl bg-[#0b1630] px-6 py-12 text-center text-white shadow-xl md:px-12">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#e30613] text-white">
              <Package size={26} />
            </span>
            <h2 className="m-0! mt-5! font-hand text-4xl! font-bold! text-white! md:text-5xl!">
              Ready to move more fleets?
            </h2>
            <p className="m-0! mx-auto! mt-3! max-w-lg text-sm leading-6 text-slate-300! sm:text-base!">
              See AutoBook on your commercial dealership — fleet quotes, body tracking and dispatch in one short walkthrough.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <AppLink
                route="contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#e30613] px-8 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
              >
                Book a free demo
                <ArrowRight size={16} className="transition duration-200 group-hover:translate-x-1" />
              </AppLink>
              <AppLink
                route="platform"
                className="inline-flex items-center gap-2 rounded-full border border-solid border-white/25 bg-transparent px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:border-white"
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