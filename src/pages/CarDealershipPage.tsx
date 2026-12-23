import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Hammer,
  House,
  KeyRound,
  Landmark,
  Package,
  Repeat,
  Users,
  Wrench,
} from "lucide-react";
import { AppLink } from "../components/Link";
import { brandLogos } from "../data/navigation";
import { BreadcrumbMenu } from "../components/BreadcrumbMenu";

const heroCarImage = "/brands/XUV-CAR-IMAGE.png";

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

function SectionTag({
  children,
  dark = false,
  center = false,
}: {
  children: ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  const textTone = dark ? "text-slate-300" : "text-[#0b1630]";
  const boxTone = dark
    ? "border border-solid border-white/15 bg-[#16264d] text-white"
    : "border border-solid border-slate-200 bg-[#f4f5f8] text-[#0b1630]";

  return (
    <span
      className={`inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] ${textTone} ${center ? "justify-center" : ""}`}
    >
      <span className="block h-0.5 w-6 bg-[#e30613]" />
      <span className={`grid size-6 place-items-center rounded-md ${boxTone}`}>
        <Car size={13} />
      </span>
      {children}
    </span>
  );
}

const rupee = (n: number) => "₹ " + n.toFixed(2) + " L";

/* ---------- content ---------- */

const heroHighlights: [string, string][] = [
  ["01", "Every enquiry assigned with a clear next step"],
  ["02", "Test drives, exchange quotes and bookings unified"],
  ["03", "Showroom and workshop share one vehicle record"],
];

const heroStats: [string, string][] = [
  ["1 Flow", "Enquiry to service"],
  ["Zero", "Double-booked slots"],
  ["Mobile", "Built for floor teams"],
];

const funnelStages: {
  name: string;
  count: number;
  note: string;
  action: string;
}[] = [
    {
      name: "Enquiries",
      count: 100,
      note: "Walk-ins, calls and online leads land in one clean inbox.",
      action: "Assign an owner within minutes so leads never go cold.",
    },
    {
      name: "Test drives",
      count: 66,
      note: "Two out of three enquiries move forward when a slot is easy to book.",
      action: "Keep live car availability visible to every sales executive.",
    },
    {
      name: "Quotations",
      count: 46,
      note: "Share variants, offers and exchange valuations on a single quote.",
      action: "Follow up on pending quotes before customers compare elsewhere.",
    },
    {
      name: "Bookings",
      count: 31,
      note: "Track finance approvals, payments and allocation against each booking.",
      action: "Remove delays between quotation approval and booking token.",
    },
    {
      name: "Deliveries",
      count: 24,
      note: "Close insurance, registration and handover without chasing files.",
      action: "Schedule the first service reminder right at delivery.",
    },
  ];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const times = ["10:00", "11:30", "14:00", "16:00", "17:30"];
const taken = new Set(["Tue-11:30", "Thu-14:00", "Sat-10:00", "Mon-16:00"]);
const models: [string, string][] = [
  ["Compact SUV", "Petrol / Automatic"],
  ["Sedan", "Petrol / Manual"],
  ["Hatchback", "CNG / Manual"],
];

const tabs: [LucideIcon, string, string, string[]][] = [
  [
    Users,
    "Sales & CRM",
    "Every enquiry gets an owner and a next step, so none are lost between calls and walk-ins.",
    ["Enquiries captured from every source", "Automatic follow-up reminders", "Quotation and booking in one flow"],
  ],
  [
    KeyRound,
    "Test drives",
    "Plan test drives across the day and see which demo cars are out on the road.",
    ["Time slots by day and vehicle", "Car and customer on one record", "Feedback logged right after the drive"],
  ],
  [
    Package,
    "Stock & variants",
    "Know exactly what is parked in your yard by model, variant and exterior colour.",
    ["Colour and variant stock matrix", "Direct allocation to bookings", "Aging inventory clearly visible"],
  ],
  [
    Repeat,
    "Exchange",
    "Value the customer's old car at the desk and attach it directly to the new deal.",
    ["Old vehicle details kept on file", "Valuation linked with the quote", "Approval tracked before closing"],
  ],
  [
    Landmark,
    "Finance & papers",
    "Manage loans, receipts and mandatory paperwork without chasing physical folders.",
    ["Finance status per booking", "Payments mapped against orders", "Insurance and registration tracked"],
  ],
  [
    Wrench,
    "Workshop",
    "Run job cards, parts tracking and handover from gate check-in to final delivery.",
    ["Job card created on check-in", "Work stages visible to advisors", "Reminders set for the next service"],
  ],
];

const serviceSteps: [LucideIcon, string, string, string[], string][] = [
  [
    ClipboardCheck,
    "Check-in",
    "Job card opened at the gate",
    ["Customer and car matched to the record", "Complaints and mileage noted", "Delivery time agreed with the customer"],
    "Your car is checked in. Job card JC-301 is open.",
  ],
  [
    Car,
    "Inspection",
    "The advisor inspects the car",
    ["Issues noted together with the customer", "Estimate approved before work starts", "Parts needed are listed"],
    "Inspection is done. The estimate is ready for your approval.",
  ],
  [
    Wrench,
    "Work",
    "Work in the service bay",
    ["Technician assigned to the job card", "Parts issued against the job", "Extra work needs a fresh approval"],
    "Work has started on your car.",
  ],
  [
    Hammer,
    "Final check",
    "Quality check before billing",
    ["Work checked against the job card", "Wash and road test completed", "Bill prepared for the customer"],
    "Your car is ready. The final check is complete.",
  ],
  [
    KeyRound,
    "Handover",
    "Handover and next service",
    ["Bill shared and payment recorded", "Keys handed over to the customer", "Next service reminder set"],
    "Thank you. Your next service reminder is set.",
  ],
];

const faqs: [string, string][] = [
  [
    "Can I track every enquiry from the first call?",
    "Yes. Each enquiry gets an owner, a status and a next follow-up, so you can see where every customer stands.",
  ],
  [
    "Can I plan test drives for the whole day?",
    "Test drives are booked by day and time with the car and the customer, so two people never get the same slot.",
  ],
  [
    "Can I handle exchange cars?",
    "You can keep the old car's details and the valuation with the quote, so the exchange is part of the same deal.",
  ],
  [
    "Does the workshop work with the showroom?",
    "Yes. Customer and vehicle records are shared, so the workshop sees what was sold and when it was delivered.",
  ],
  [
    "Can my team use it on a phone?",
    "The screens work on phones as well as computers, so your team can use them on the floor and at the gate.",
  ],
  [
    "Do I have to start with every module?",
    "No. Many dealers start with Sales & CRM and add stock, workshop and finance later. All modules share the same data.",
  ],
];

const startWith: [LucideIcon, string, string, "mod-sales-crm" | "mod-service-workshop" | "mod-finance-banking"][] = [
  [Users, "Sales & CRM", "Enquiries, test drives and bookings.", "mod-sales-crm"],
  [Wrench, "Service & Workshop", "Job cards and delivery.", "mod-service-workshop"],
  [Landmark, "Finance & Banking", "Payments, loans and approvals.", "mod-finance-banking"],
];

const otherIndustries: [string, string, "ind-two-wheeler" | "ind-ev" | "ind-commercial"][] = [
  ["Two Wheeler Dealer", "Fast walk-ins, quick bookings, steady service.", "ind-two-wheeler"],
  ["EV Dealer", "Bookings, charging setup and service.", "ind-ev"],
  ["Commercial Dealer", "Fleet quotes, orders and deliveries in order.", "ind-commercial"],
];

/* ---------- main page ---------- */

export function CarDealershipPage() {
  const hero = useSeen();
  const funnelSec = useSeen();
  const drive = useSeen();
  const exch = useSeen();
  const feat = useSeen();
  const shop = useSeen();
  const faq = useSeen();
  const end = useSeen();

  // interactive funnel stage selector
  const [activeStage, setActiveStage] = useState(1);

  // test drive scheduler
  const [day, setDay] = useState(1);
  const [time, setTime] = useState("14:00");
  const [model, setModel] = useState(0);
  const slotTaken = (d: number, t: string) => taken.has(`${days[d]}-${t}`);
  const pick = (d: number, t: string) => {
    if (!slotTaken(d, t)) {
      setDay(d);
      setTime(t);
    }
  };
  const chosenTaken = slotTaken(day, time);
  const refCode = `AB-${days[day].toUpperCase()}-${time.replace(":", "")}`;

  // exchange estimate
  const [price, setPrice] = useState(8);
  const [age, setAge] = useState(5);
  const [km, setKm] = useState(60);
  const base = price * Math.max(0.2, 1 - 0.11 * age);
  const estimate = base * Math.max(0.65, 1 - km / 500);
  const ageLoss = Math.max(0, price - base);
  const kmLoss = Math.max(0, base - estimate);
  const retainedPct = Math.round((estimate / price) * 100);
  const ageLossPct = Math.round((ageLoss / price) * 100);
  const kmLossPct = Math.max(0, 100 - retainedPct - ageLossPct);

  // feature module tabs
  const [tab, setTab] = useState(0);
  const ActiveIcon = tabs[tab][0];

  // workshop step selector
  const [workStep, setWorkStep] = useState(0);

  // faq accordion
  const [openFaq, setOpenFaq] = useState(0);

  const selectedStage = funnelStages[activeStage];
  const prevCount = activeStage === 0 ? selectedStage.count : funnelStages[activeStage - 1].count;
  const stageRate = activeStage === 0 ? 100 : Math.round((selectedStage.count / prevCount) * 100);
  const dropCount = activeStage === 0 ? 0 : prevCount - selectedStage.count;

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
            <Car size={16} />
            Car Dealership
          </li>
        </ol>
      </nav>

     {/* 1. HERO — WHITE (STATIC IMAGE, NO SLIDER) */}
      <section ref={hero.ref} className="overflow-hidden bg-white px-4 py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className={`order-2 lg:order-1 ${rise(hero.seen)}`}>
            <SectionTag>For Car Showrooms</SectionTag>
            <h1 className="m-0! mt-5! font-hand text-5xl! font-bold! leading-[1.08]! text-[#0b1630]! sm:text-6xl! lg:text-6xl!">
              Run your <Accent>car dealership</Accent> like a single system.
            </h1>
            <p className="m-0! mt-5! max-w-lg text-base leading-7 text-slate-600!">
              From the first walk-in enquiry to the next workshop service, AutoBook keeps sales, test drives, exchange deals, finance and service bays perfectly aligned.
            </p>

            {/* numbered crisp checklist */}
            <ul className="m-0 mt-7 grid list-none gap-2.5 p-0">
              {heroHighlights.map(([num, text]) => (
                <li
                  key={num}
                  className="flex items-center gap-3 rounded-xl border border-solid border-slate-200 bg-[#f8fafc] px-4 py-3 text-sm font-semibold text-[#0b1630]"
                >
                  <span className="text-xs font-extrabold text-[#e30613]">{num}</span>
                  <span className="block h-4 w-px shrink-0 bg-slate-300" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <AppLink
                route="contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline shadow-md shadow-red-900/15 transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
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

          <div
            style={{ transitionDelay: "0.15s" }}
            className={`order-1 w-full lg:order-2 ${rise(hero.seen)}`}
          >
                        {/* big car on a soft orange circle, breaking out of the circle */}
            <div className="relative mx-auto max-w-2xl py-6 sm:py-10">
              {/* background shapes */}
              <span aria-hidden="true" className="absolute left-1/2 top-1/2 block aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-100" />
              <span aria-hidden="true" className="absolute bottom-2 left-0 block h-28 w-44 rounded-3xl bg-orange-200/60 sm:h-40 sm:w-60" />
              <span aria-hidden="true" className="absolute left-2 top-2 block size-16 rounded-full border-2 border-dashed border-orange-300 sm:size-24" />
              <span aria-hidden="true" className="absolute bottom-6 right-4 block size-4 rounded-full bg-[#e30613]" />

              {/* soft shadow on the ground under the car */}
              <span aria-hidden="true" className="absolute bottom-[14%] left-1/2 block h-5 w-[62%] -translate-x-1/2 rounded-full bg-slate-900/25 blur-xl" />

              {/* the car: bigger than the circle, floats gently */}
              <div className="relative animate-bob motion-reduce:animate-none">
                <img
                  src={heroCarImage}
                  alt="Car displayed in the showroom"
                  className="relative mx-auto block h-auto w-[112%] max-w-none -translate-x-[6%] drop-shadow-xl"
                />
              </div>
            </div>
            {/* clean 3-column summary strip below image */}
            <div className="relative mt-6 grid grid-cols-3 gap-3">
              {heroStats.map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-solid border-slate-200 bg-[#f8fafc] px-3 py-3 text-center sm:px-4"
                >
                  <b className="block text-sm font-extrabold text-[#0b1630] sm:text-base">{value}</b>
                  <span className="mt-0.5 block text-[11px] font-medium text-slate-500">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SALES FUNNEL — LIGHT GRAY */}
      <section ref={funnelSec.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between ${rise(funnelSec.seen)}`}>
            <div className="max-w-xl">
              <SectionTag>The Sales Funnel</SectionTag>
              <h2 className="m-0! mt-5! font-hand text-4xl! font-bold! leading-tight! text-[#0b1630]! md:text-5xl!">
                Spot every <Accent>drop-off</Accent> before month end.
              </h2>
              <p className="m-0! mt-4! text-base leading-7 text-slate-600!">
                Select any stage below to see how customers convert from enquiry to delivery and where your team should follow up next.
              </p>
            </div>

            {/* top KPI metrics strip */}
            <div className="grid grid-cols-3 gap-3 sm:w-auto">
              {[
                ["100", "Enquiries"],
                ["24", "Deliveries"],
                ["24%", "Close rate"],
              ].map(([val, lbl]) => (
                <div
                  key={lbl}
                  className="rounded-2xl border border-solid border-slate-200 bg-white px-4 py-3 text-center sm:min-w-[104px]"
                >
                  <b className="block text-xl font-extrabold text-[#0b1630] sm:text-2xl">{val}</b>
                  <span className="text-[11px] font-medium text-slate-600">{lbl}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{ transitionDelay: "0.18s" }}
            className={`mt-10 grid gap-6 lg:grid-cols-[1.35fr_0.65fr] ${rise(funnelSec.seen)}`}
          >
            {/* interactive pipeline panel */}
            <div className="rounded-3xl border border-solid border-slate-200 bg-white p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3 border-0 border-b border-solid border-slate-200 pb-4">
                <b className="text-xs font-bold uppercase tracking-[0.16em] text-slate-600">
                  Showroom Pipeline View
                </b>
                <span className="text-[11px] font-semibold text-slate-500">Click a stage to inspect</span>
              </div>

              <div className="grid gap-3">
                {funnelStages.map((stage, i) => {
                  const isActive = activeStage === i;
                  const stepPct = i === 0 ? 100 : Math.round((stage.count / funnelStages[i - 1].count) * 100);
                  return (
                    <button
                      key={stage.name}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveStage(i)}
                      className={`group grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-3 rounded-2xl border border-solid p-3.5 text-left transition duration-200 sm:grid-cols-[150px_1fr_76px] sm:p-4 ${isActive
                          ? "border-[#e30613] bg-red-50"
                          : "border-slate-200 bg-[#f8fafc] hover:border-slate-400"
                        }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold ${isActive ? "bg-[#e30613] text-white" : "bg-slate-200 text-slate-600"
                            }`}
                        >
                          0{i + 1}
                        </span>
                        <span className="text-sm font-bold text-[#0b1630]">{stage.name}</span>
                      </span>

                      <span className="col-span-2 order-3 block h-3 w-full overflow-hidden rounded-full bg-slate-200 sm:col-span-1 sm:order-none sm:h-4">
                        <i
                          className={`block h-full rounded-full transition-all duration-700 ease-out ${isActive ? "bg-[#e30613]" : "bg-slate-400 group-hover:bg-slate-500"
                            }`}
                          style={{
                            width: funnelSec.seen ? `${stage.count}%` : "0%",
                            transitionDelay: `${0.12 + i * 0.08}s`,
                          }}
                        />
                      </span>

                      <span className="order-2 text-right sm:order-none">
                        <b className="block text-sm font-extrabold text-[#0b1630]">{stage.count}%</b>
                        <span className="block text-[10px] font-semibold text-slate-600">
                          {i === 0 ? "Base" : `${stepPct}% kept`}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="m-0! mt-4! text-[11px] text-slate-500!">Sample pipeline figures for illustration only.</p>
            </div>

            {/* active stage inspector card */}
            <div className="flex flex-col justify-between rounded-3xl bg-white p-6 text-[#0b1630] shadow-xl sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md bg-[#f4f5f8] px-2.5 py-1 text-xs font-extrabold text-[#0b1630]">
                    STAGE 0{activeStage + 1} / 05
                  </span>
                  {activeStage > 0 && (
                    <span className="rounded-md bg-red-50 px-2.5 py-1 text-[11px] font-bold text-[#e30613]">
                      -{dropCount} dropped
                    </span>
                  )}
                </div>

                <h3 className="m-0! mt-5! font-hand text-3xl! font-bold! text-[#0b1630]!">
                  {selectedStage.name}
                </h3>
                <p className="m-0! mt-3! text-sm leading-6 text-slate-600!">{selectedStage.note}</p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-solid border-slate-200 bg-[#f8fafc] p-3.5">
                    <span className="block text-[11px] font-semibold text-slate-500">Share of total</span>
                    <b className="mt-1 block text-2xl font-extrabold text-[#0b1630]">
                      {selectedStage.count}%
                    </b>
                  </div>
                  <div className="rounded-2xl border border-solid border-slate-200 bg-[#f8fafc] p-3.5">
                    <span className="block text-[11px] font-semibold text-slate-500">Step conversion</span>
                    <b className="mt-1 block text-2xl font-extrabold text-[#e30613]">
                      {stageRate}%
                    </b>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border-0 border-l-4 border-solid border-[#e30613] bg-[#f4f5f8] p-4">
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b1630]">
                  Manager tip
                </span>
                <p className="m-0! mt-1! text-xs font-semibold leading-5 text-[#0b1630]!">
                  {selectedStage.action}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TEST DRIVE SCHEDULER — WHITE */}
      <section ref={drive.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(drive.seen)}`}>
            <SectionTag center>Test Drives</SectionTag>
            <h2 className="m-0! mt-5! font-hand text-4xl! font-bold! leading-tight! text-[#0b1630]! md:text-5xl!">
              Book a test drive in <Accent>two taps.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">
              Choose a vehicle and pick an open slot. Reserved times lock automatically so two executives never double-book the same demo car.
            </p>
          </div>

          <div
            style={{ transitionDelay: "0.18s" }}
            className={`mt-10 grid items-stretch gap-6 lg:grid-cols-[1.25fr_0.75fr] ${rise(drive.seen)}`}
          >
            {/* left calendar desk */}
            <div className="min-w-0 rounded-3xl border border-solid border-slate-200 bg-[#f8fafc] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <b className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b1630]">
                  1. Select demo car
                </b>
                <span className="text-[11px] font-semibold text-slate-500">3 active vehicles</span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {models.map(([name, spec], i) => {
                  const active = model === i;
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setModel(i)}
                      className={`cursor-pointer rounded-2xl border border-solid p-3.5 text-left transition duration-200 ${active
                          ? "border-[#0b1630] bg-[#0b1630] text-white shadow-md"
                          : "border-slate-200 bg-white text-[#0b1630] hover:border-[#0b1630]"
                        }`}
                    >
                      <b className="block text-sm font-bold">{name}</b>
                      <span
                        className={`mt-0.5 block text-[11px] ${active ? "text-slate-300" : "text-slate-500"}`}
                      >
                        {spec}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <b className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b1630]">
                  2. Choose day & time
                </b>
                <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <i className="block size-2.5 rounded-sm border border-solid border-slate-300 bg-white" />
                    Open
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="block size-2.5 rounded-sm bg-[#0b1630]" />
                    Selected
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="block size-2.5 rounded-sm bg-slate-200" />
                    Booked
                  </span>
                </div>
              </div>

              <div className="mt-3 overflow-x-auto pb-1">
                <div className="grid min-w-[460px] grid-cols-[repeat(6,1fr)] gap-2">
                  {days.map((d, di) => (
                    <div key={d} className="grid gap-2">
                      <span
                        className={`rounded-lg py-1.5 text-center text-[11px] font-bold uppercase tracking-wider ${day === di ? "bg-[#0b1630] text-white" : "bg-white text-slate-500"
                          }`}
                      >
                        {d}
                      </span>
                      {times.map((t) => {
                        const off = slotTaken(di, t);
                        const on = day === di && time === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            disabled={off}
                            aria-pressed={on}
                            onClick={() => pick(di, t)}
                            className={`rounded-xl border border-solid px-1 py-2.5 text-xs font-bold transition duration-200 ${off
                                ? "cursor-not-allowed border-slate-200 bg-slate-200/70 text-slate-400 line-through"
                                : on
                                  ? "cursor-pointer border-[#e30613] bg-[#e30613] text-white shadow-sm"
                                  : "cursor-pointer border-slate-200 bg-white text-[#0b1630] hover:border-[#0b1630]"
                              }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* right digital showroom pass */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#0b1630] text-white shadow-xl">
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-[#16264d] text-white">
                    <CalendarDays size={20} />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${chosenTaken ? "bg-slate-600 text-white" : "bg-[#e30613] text-white"
                      }`}
                  >
                    {chosenTaken ? "Unavailable" : "Confirmed"}
                  </span>
                </div>

                <span className="mt-6 block text-[11px] font-bold uppercase tracking-[0.2em] text-slate-300">
                  Digital Drive Pass
                </span>
                <h3 className="m-0! mt-1! font-hand text-3xl! font-bold! text-white!">
                  {chosenTaken ? "Pick an open slot" : "Test drive ready"}
                </h3>

                <dl className="m-0 mt-6 grid gap-3 text-sm">
                  {(
                    [
                      ["Vehicle", models[model][0]],
                      ["Variant", models[model][1]],
                      ["Day", days[day]],
                      ["Time slot", time],
                    ] as [string, string][]
                  ).map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between border-0 border-b border-solid border-white/10 pb-2.5"
                    >
                      <dt className="text-slate-300">{k}</dt>
                      <dd className="m-0 font-bold text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* ticket perforation divider */}
              <div className="relative flex items-center">
                <span className="block size-6 -translate-x-3 rounded-full bg-white" />
                <span className="block flex-1 border-0 border-t-2 border-dashed border-white/20" />
                <span className="block size-6 translate-x-3 rounded-full bg-white" />
              </div>

              <div className="flex items-center justify-between gap-3 px-6 py-5 sm:px-7">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Booking Ref
                  </span>
                  <b className="text-sm font-bold text-slate-200">{refCode}</b>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#16264d] px-3 py-2 text-[11px] font-bold text-white">
                  <Check size={14} className="text-[#e30613]" />
                  SMS sent
                </span>
              </div>
            </div>
          </div>
          <p className="m-0! mt-4! text-center text-[11px] text-slate-400!">
            Sample scheduler with sample availability.
          </p>
        </div>
      </section>

      {/* 4. EXCHANGE VALUE ESTIMATOR — LIGHT GRAY */}
      <section ref={exch.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* left white valuation desk */}
          <div className={`order-2 lg:order-1 ${rise(exch.seen)}`}>
            <div className="rounded-3xl bg-white p-6 text-[#0b1630] shadow-2xl sm:p-8">
              <div className="mb-6 flex items-center justify-between border-0 border-b border-solid border-slate-200 pb-4">
                <b className="text-xs font-bold uppercase tracking-[0.16em] text-[#0b1630]">
                  Instant Exchange Desk
                </b>
                <span className="rounded-md bg-[#f4f5f8] px-2.5 py-1 text-[11px] font-bold text-[#0b1630]">
                  {retainedPct}% retained
                </span>
              </div>

              <div className="grid gap-5">
                {(
                  [
                    ["Original purchase price", `₹ ${price} L`, price, 3, 30, 0.5, setPrice],
                    ["Age of the car", `${age} ${age === 1 ? "year" : "years"}`, age, 1, 15, 1, setAge],
                    ["Kilometres driven", `${km},000 km`, km, 5, 250, 5, setKm],
                  ] as [string, string, number, number, number, number, (n: number) => void][]
                ).map(([label, shown, value, min, max, step, set]) => (
                  <label key={label} className="block">
                    <span className="flex items-center justify-between text-xs font-bold text-[#0b1630]">
                      {label}
                      <span className="rounded-md bg-[#0b1630] px-2.5 py-1 text-xs font-bold text-white">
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

              {/* segmented solid breakdown bar */}
              <div className="mt-6">
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-[#0b1630] transition-all duration-300"
                    style={{ width: `${retainedPct}%` }}
                  />
                  <div
                    className="h-full bg-[#e30613] transition-all duration-300"
                    style={{ width: `${ageLossPct}%` }}
                  />
                  <div
                    className="h-full bg-slate-400 transition-all duration-300"
                    style={{ width: `${kmLossPct}%` }}
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap justify-between gap-2 text-[11px] font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <i className="block size-2 rounded-sm bg-[#0b1630]" />
                    Value: {rupee(estimate)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="block size-2 rounded-sm bg-[#e30613]" />
                    Age: -{rupee(ageLoss)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="block size-2 rounded-sm bg-slate-400" />
                    Usage: -{rupee(kmLoss)}
                  </span>
                </div>
              </div>

              {/* solid navy estimate readout */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0b1630] px-5 py-4 text-white">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300">
                    Estimated exchange offer
                  </span>
                  <b className="mt-0.5 block text-3xl font-extrabold text-white sm:text-4xl">
                    {rupee(estimate)}
                  </b>
                </div>
                <span className="rounded-xl bg-[#e30613] px-3 py-1.5 text-[11px] font-bold text-white">
                  Added to quote
                </span>
              </div>

              <p className="m-0! mt-3! text-[11px] text-slate-500!">
                Illustrative estimate only. Final valuation depends on inspection condition and local demand.
              </p>
            </div>
          </div>

          {/* right editorial copy */}
          <div style={{ transitionDelay: "0.18s" }} className={`order-1 lg:order-2 ${rise(exch.seen)}`}>
            <SectionTag>Exchange Deals</SectionTag>
            <h2 className="m-0! mt-5! font-hand text-4xl! font-bold! leading-tight! text-[#0b1630]! md:text-5xl!">
              Value the old car <Accent>right at the counter.</Accent>
            </h2>
            <p className="m-0! mt-4! text-base leading-7 text-slate-600!">
              Customers decide faster when they know what their current car brings to the table. Keep inspection notes, valuation and final approval inside the same quotation.
            </p>

            <ul className="m-0 mt-7 grid list-none gap-3 p-0">
              {[
                ["Old car dossier", "Registration, photos and service notes stay linked."],
                ["Quote integration", "Net payable amount updates instantly with exchange value."],
                ["Clean approval trail", "Managers sign off before the booking is locked."],
              ].map(([title, copy]) => (
                <li
                  key={title}
                  className="flex items-start gap-3.5 rounded-2xl border border-solid border-slate-200 bg-white p-4"
                >
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-[#e30613] text-white">
                    <Check size={14} />
                  </span>
                  <span>
                    <b className="block text-sm font-bold text-[#0b1630]">{title}</b>
                    <span className="mt-0.5 block text-xs text-slate-600">{copy}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. FEATURES AS HORIZONTAL INDEXED TABS — WHITE */}
      <section ref={feat.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${rise(feat.seen)}`}>
            <div>
              <SectionTag>What You Get</SectionTag>
              <h2 className="m-0! mt-5! font-hand text-4xl! font-bold! leading-tight! text-[#0b1630]! md:text-5xl!">
                Every desk, <Accent>connected.</Accent>
              </h2>
            </div>
            <p className="m-0! max-w-sm text-sm leading-6 text-slate-600!">
              Pick a department below to preview how your team works on one shared platform.
            </p>
          </div>

          {/* top horizontal tab rail */}
          <div
            role="tablist"
            aria-label="Showroom modules"
            style={{ transitionDelay: "0.12s" }}
            className={`mt-9 grid grid-cols-2 gap-2 border-0 border-b border-solid border-slate-200 pb-0 sm:grid-cols-3 lg:grid-cols-6 ${rise(feat.seen)}`}
          >
            {tabs.map(([Icon, name], i) => {
              const active = tab === i;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(i)}
                  className={`relative flex cursor-pointer flex-col items-start gap-2 border-0 bg-transparent px-3 py-4 text-left transition duration-200 sm:px-4 ${active ? "bg-[#f8fafc] text-[#0b1630]" : "text-slate-500 hover:bg-slate-50 hover:text-[#0b1630]"
                    }`}
                >
                  <span className="flex w-full items-center justify-between">
                    <span
                      className={`grid size-8 place-items-center rounded-lg ${active ? "bg-[#0b1630] text-white" : "bg-slate-100 text-slate-500"
                        }`}
                    >
                      <Icon size={16} />
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">0{i + 1}</span>
                  </span>
                  <span className="text-xs font-bold sm:text-[13px]">{name}</span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-1 transition-all duration-200 ${active ? "bg-[#e30613]" : "bg-transparent"
                      }`}
                  />
                </button>
              );
            })}
          </div>

          {/* split architectural tab panel */}
          <div
            key={tab}
            role="tabpanel"
            className="mt-6 grid animate-rise overflow-hidden rounded-3xl border border-solid border-slate-200 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <div className="flex flex-col justify-between bg-white p-7 text-[#0b1630] md:p-10">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-13 place-items-center rounded-2xl bg-[#e30613] text-white">
                    <ActiveIcon size={24} />
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    0{tab + 1} / 0{tabs.length}
                  </span>
                </div>
                <h3 className="m-0! mt-6! font-hand text-3xl! font-bold! text-[#0b1630]! md:text-4xl!">
                  {tabs[tab][1]}
                </h3>
                <p className="m-0! mt-3! text-sm leading-7 text-slate-600!">{tabs[tab][2]}</p>
              </div>

              <div className="mt-8 flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous module"
                  onClick={() => setTab((t) => (t - 1 + tabs.length) % tabs.length)}
                  className="grid size-10 cursor-pointer place-items-center rounded-xl border border-solid border-slate-300 bg-white text-[#0b1630] transition hover:border-[#e30613] hover:bg-[#e30613] hover:text-white"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next module"
                  onClick={() => setTab((t) => (t + 1) % tabs.length)}
                  className="grid size-10 cursor-pointer place-items-center rounded-xl border border-solid border-slate-300 bg-white text-[#0b1630] transition hover:border-[#e30613] hover:bg-[#e30613] hover:text-white"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-[#f8fafc] p-6 md:p-10">
              <b className="mb-4 block text-xs font-bold uppercase tracking-[0.16em] text-[#0b1630]">
                Key capabilities included
              </b>
              <ul className="m-0 grid list-none gap-3 p-0">
                {tabs[tab][3].map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-solid border-slate-200 bg-white px-5 py-4"
                  >
                    <span className="flex items-center gap-3.5">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e30613] text-white">
                        <Check size={14} />
                      </span>
                      <span className="text-sm font-bold text-[#0b1630]">{item}</span>
                    </span>
                    <span className="hidden text-xs font-bold text-slate-500 sm:block">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WORKSHOP JOURNEY — LIGHT GRAY */}
      <section ref={shop.ref} className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(shop.seen)}`}>
            <SectionTag center>Workshop</SectionTag>
            <h2 className="m-0! mt-5! font-hand text-4xl! font-bold! leading-tight! text-[#0b1630]! md:text-5xl!">
              From check-in to <Accent>handover.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base leading-7 text-slate-600!">
              Tap a step to see what your service team does and what the customer is told at that moment.
            </p>
          </div>

          {/* step selector with a connecting line */}
          <div style={{ transitionDelay: "0.14s" }} className={`relative mt-12 ${rise(shop.seen)}`}>
            <span className="absolute left-[10%] right-[10%] top-6 block h-0.5 bg-slate-300" aria-hidden="true">
              <i
                className="block h-full bg-[#e30613] transition-all duration-500"
                style={{ width: `${(workStep / (serviceSteps.length - 1)) * 100}%` }}
              />
            </span>
            <div role="tablist" aria-label="Workshop steps" className="relative grid grid-cols-5 gap-1 sm:gap-3">
              {serviceSteps.map(([Icon, name], i) => {
                const active = i === workStep;
                const done = i < workStep;
                return (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWorkStep(i)}
                    className="flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0"
                  >
                    <span
                      className={`grid size-12 place-items-center rounded-full border-2 border-solid transition duration-300 ${active
                          ? "border-[#e30613] bg-[#e30613] text-white"
                          : done
                            ? "border-[#0b1630] bg-[#0b1630] text-white"
                            : "border-slate-300 bg-white text-slate-500"
                        }`}
                    >
                      <Icon size={20} />
                    </span>
                    <span className={`text-[10px] font-bold sm:text-xs ${active ? "text-[#0b1630]" : "text-slate-500"}`}>
                      {name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* step detail */}
          <div
            key={workStep}
            role="tabpanel"
            className="mt-10 grid animate-rise overflow-hidden rounded-3xl bg-white text-[#0b1630] shadow-2xl lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="p-6 sm:p-9">
              <span className="text-xs font-extrabold text-[#e30613]">
                STEP 0{workStep + 1} OF 0{serviceSteps.length}
              </span>
              <h3 className="m-0! mt-2! font-hand text-3xl! font-bold! text-[#0b1630]!">
                {serviceSteps[workStep][2]}
              </h3>
              <ul className="m-0 mt-5 grid list-none gap-2.5 p-0">
                {serviceSteps[workStep][3].map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm font-semibold text-[#0b1630]">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0b1630] text-white">
                      <Check size={13} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous step"
                  onClick={() => setWorkStep((s) => (s - 1 + serviceSteps.length) % serviceSteps.length)}
                  className="grid size-10 cursor-pointer place-items-center rounded-xl border border-solid border-slate-300 bg-white text-[#0b1630] transition hover:border-[#0b1630]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next step"
                  onClick={() => setWorkStep((s) => (s + 1) % serviceSteps.length)}
                  className="grid size-10 cursor-pointer place-items-center rounded-xl border-0 bg-[#e30613] text-white transition hover:bg-[#c80510]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* what the customer receives */}
            <div className="flex flex-col justify-center bg-[#f8fafc] p-6 sm:p-9">
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Message to the customer
              </span>
              <div className="mt-3 rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
                <b className="block text-xs text-[#e30613]">AutoBook Service</b>
                <p className="m-0! mt-1! text-sm leading-6 text-[#0b1630]!">{serviceSteps[workStep][4]}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                <Check size={13} className="text-[#e30613]" /> Sent automatically from the job card
              </span>
            </div>
          </div>
          <p className="m-0! mt-4! text-center text-[11px] text-slate-500!">Sample steps and messages for illustration only.</p>
        </div>
      </section>

      {/* 7. FAQ — WHITE (2-COLUMN EDITORIAL) */}
      <section ref={faq.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className={rise(faq.seen)}>
            <div className="lg:sticky lg:top-24">
              <SectionTag>Questions Dealers Ask</SectionTag>
              <h2 className="m-0! mt-5! font-hand text-4xl! font-bold! leading-tight! text-[#0b1630]! md:text-5xl!">
                Good to <Accent>know.</Accent>
              </h2>
              <p className="m-0! mt-4! text-sm leading-6 text-slate-600!">
                Clear answers about enquiries, exchange deals, workshop sync and mobile floor use.
              </p>

              <div className="mt-7 rounded-2xl border border-solid border-slate-200 bg-[#f4f6fa] p-5">
                <b className="block text-sm font-bold text-[#0b1630]">Need a specific workflow?</b>
                <p className="m-0! mt-1.5! text-xs leading-5 text-slate-600!">
                  Walk us through your showroom process and we will show how it fits.
                </p>
                <AppLink
                  route="contact"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#0b1630]! no-underline hover:text-[#e30613]!"
                >
                  Talk to our team <ArrowRight size={14} />
                </AppLink>
              </div>
            </div>
          </div>

          <div
            style={{ transitionDelay: "0.14s" }}
            className={`border-0 border-t border-solid border-slate-200 ${rise(faq.seen)}`}
          >
            {faqs.map(([q, a], i) => {
              const open = openFaq === i;
              return (
                <div
                  key={q}
                  className={`border-0 border-b border-solid border-slate-200 transition-colors duration-200 ${open ? "bg-[#f8fafc]" : "bg-white"
                    }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-4 py-5 text-left"
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className={`text-xs font-extrabold ${open ? "text-[#e30613]" : "text-slate-400"
                          }`}
                      >
                        0{i + 1}
                      </span>
                      <span className="text-sm font-bold text-[#0b1630] sm:text-base">{q}</span>
                    </span>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-lg border border-solid transition duration-200 ${open
                          ? "border-[#0b1630] bg-[#0b1630] text-white"
                          : "border-slate-200 bg-white text-[#0b1630]"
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
                      <p className="m-0! pb-5 pl-12 pr-6 text-sm leading-6 text-slate-600! sm:pl-14">
                        {a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. GET STARTED, INDUSTRIES, BRANDS & CTA — SOFT SLATE */}
      <section
        ref={end.ref}
        className="border-0 border-t border-solid border-slate-200 bg-[#f4f5f8] px-4 py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          {/* start with these */}
          <div className={rise(end.seen)}>
            <SectionTag>Get Started</SectionTag>
            <h2 className="m-0! mt-5! font-hand text-4xl! font-bold! leading-tight! text-[#0b1630]! md:text-5xl!">
              Start with <Accent>these.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">
              Launch with your core team today and add modules whenever you are ready.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {startWith.map(([Icon, name, copy, route], i) => (
              <div key={name} style={{ transitionDelay: `${0.1 + i * 0.08}s` }} className={rise(end.seen)}>
                <AppLink
                  route={route}
                  className="group box-border flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-solid border-slate-200 bg-white no-underline transition duration-200 hover:-translate-y-1 hover:border-[#0b1630] hover:shadow-lg"
                >
                  <span className="block h-1.5 w-full bg-[#0b1630] transition-colors duration-200 group-hover:bg-[#e30613]" />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="grid size-12 place-items-center rounded-xl bg-[#f4f5f8] text-[#0b1630] transition duration-200 group-hover:bg-[#0b1630] group-hover:text-white">
                          <Icon size={22} />
                        </span>
                        <span className="text-xs font-extrabold text-slate-300">
                          0{i + 1}
                        </span>
                      </div>
                      <b className="mt-5 block text-base font-extrabold text-[#0b1630]">{name}</b>
                      <span className="mt-1.5 block text-sm text-slate-600">{copy}</span>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1630]">
                      Explore module
                      <ArrowRight size={14} className="transition duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </AppLink>
              </div>
            ))}
          </div>

          {/* other industries */}
          <div className="mt-14">
            <p className="m-0! mb-5! text-xs font-bold uppercase tracking-[0.18em] text-slate-500!">
              Other Industries We Serve
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {otherIndustries.map(([label, copy, route], i) => (
                <div key={route} style={{ transitionDelay: `${0.12 + i * 0.08}s` }} className={rise(end.seen)}>
                  <AppLink
                    route={route}
                    className="group box-border flex h-full items-center justify-between gap-4 rounded-2xl border border-solid border-slate-200 bg-white p-6 no-underline transition duration-200 hover:-translate-y-1 hover:border-[#e30613]"
                  >
                    <span>
                      <b className="block font-hand text-xl font-bold text-[#0b1630]">{label}</b>
                      <span className="mt-1 block text-xs leading-5 text-slate-600">{copy}</span>
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e30613] text-white transition duration-200 group-hover:translate-x-1">
                      <ArrowRight size={16} />
                    </span>
                  </AppLink>
                </div>
              ))}
            </div>
          </div>

          {/* brand marquee in a clean solid white strip */}
          <div className="mt-14 rounded-3xl border border-solid border-slate-200 bg-white px-4 py-8 sm:px-8">
            <p className="m-0! mb-7! text-center text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500!">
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

          {/* closing CTA card — Deep Navy */}
          <div className="mt-14 overflow-hidden rounded-3xl border-0 border-l-[6px] border-solid border-[#e30613] bg-[#0b1630] px-6 py-10 shadow-xl md:px-10 md:py-12">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4 sm:items-center">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-[#0b1630]">
                  <Car size={26} />
                </span>
                <div>
                  <h2 className="m-0! font-hand text-3xl! font-bold! text-white! sm:text-4xl!">
                    Ready to drive sales?
                  </h2>
                  <p className="m-0! mt-1.5! text-sm text-slate-300!">
                    See AutoBook on your own showroom workflow. A short walkthrough, zero jargon.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <AppLink
                  route="contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
                >
                  Book a free demo
                  <ArrowRight size={16} className="transition duration-200 group-hover:translate-x-1" />
                </AppLink>
                <AppLink
                  route="platform"
                  className="inline-flex items-center gap-2 rounded-xl border border-solid border-white/25 bg-[#122245] px-6 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:border-white"
                >
                  Explore platform
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}