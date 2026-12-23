import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Blocks,
  Building2,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Gauge,
  House,
  Landmark,
  Layers,
  Package,
  Phone,
  Rocket,
  Settings,
  ShieldCheck,
  Truck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { AppLink } from "../components/Link";
import type { RouteKey } from "../types/routes";
import { brandLogos } from "../data/navigation";


const GRAY = "bg-[#f4f5f8]";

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
      { threshold: 0.12 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return { ref, seen };
}

const rise = (seen: boolean) =>
  `transition-all duration-700 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`;
// A photo tile: the photo fills the whole rounded box.
function PhotoTile({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl shadow-sm ${className}`}>
      <img src={src} alt={alt} className="block h-full w-full object-cover object-center" />
    </div>
  );
}

function Accent({ children }: { children: ReactNode }) {
  return <span className="text-[#e30613]">{children}</span>;
}

function Tag({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0b1630] ${center ? "justify-center" : ""
        }`}
    >
      <i className="block h-0.5 w-6 bg-[#e30613]" />
      {children}
    </span>
  );
}

/* ---------- content ---------- */

const collage = {
  left: "/brands/Scorpio-car.png",
  topMiddle: "/brands/Nexon.ev-image.png",
  bottomMiddle: "/brands/TwoWheeler.jpg",
  right: "/brands/commercial-image.png",
};

// the six nodes that orbit around AutoBook
const orbitNodes: [LucideIcon, string][] = [
  [Users, "Sales & CRM"],
  [Package, "Inventory"],
  [Landmark, "Finance"],
  [Wrench, "Workshop"],
  [Truck, "Vehicle & Gate"],
  [BarChart3, "Analytics"],
];

type ModuleCard = [LucideIcon, string, string, RouteKey];
const included: ModuleCard[] = [
  [Users, "Sales & CRM", "Enquiries, test drives, quotes and deliveries in one pipeline.", "mod-sales-crm"],
  [Package, "Purchase & Inventory", "Stock by model and colour, purchase orders and transfers.", "mod-purchase-inventory"],
  [Landmark, "Finance & Banking", "Loans, receipts, GST and bank reconciliation.", "mod-finance-banking"],
  [Wrench, "Service & Workshop", "Job cards, bays, parts and customer updates.", "mod-service-workshop"],
  [Truck, "Vehicle & Gate", "Every vehicle in and out of the yard, with a gate pass.", "mod-vehicle-gate"],
  [Building2, "HR & Payroll", "Attendance, leave, targets and salary for the whole team.", "mod-hr-payroll"],
];

type IndustryCard = [LucideIcon, string, string, RouteKey, string];
const builtFor: IndustryCard[] = [
  [Car, "Car dealerships", "Showroom, workshop and gate on one system.", "ind-car", "/brands/XUVcar.avif"],
  [Gauge, "Two wheeler dealers", "Fast walk-ins, quick bookings, steady service.", "ind-two-wheeler", "/brands/TwoWheeler.jpg"],
  [Zap, "EV dealers", "Bookings, charger fitment and battery records.", "ind-ev", "/brands/EVcarimage.webp"],
  [Truck, "Commercial dealers", "Fleet quotes, orders and deliveries in order.", "ind-commercial", "/brands/commercial-image.png"],
];

const heroStats: [string, string][] = [
  ["6", "Connected modules"],
  ["4", "Dealership types"],
  ["1", "Shared record"],
  ["0", "Double entries"],
];

const benefits: [LucideIcon, string, string][] = [
  [Layers, "One login", "Every team signs in to the same place."],
  [ShieldCheck, "One record", "A booking is entered once and used everywhere."],
  [BarChart3, "One report", "Owners see the whole dealership at a glance."],
];

type ModuleTab = { name: string; icon: LucideIcon; route: RouteKey; line: string; points: string[]; image: string };
const moduleTabs: ModuleTab[] = [
  { name: "Sales & CRM", icon: Users, route: "mod-sales-crm", line: "From the first enquiry to the delivery handover.", points: ["Lead capture with source and follow-up date", "Test drive and demo scheduling", "Quotations, booking and delivery tracking", "Exchange and finance requests on the same lead"], image: "/brands/XUVcar.avif" },
  { name: "Purchase & Inventory", icon: Package, route: "mod-purchase-inventory", line: "Know exactly what is in the yard and what is coming.", points: ["Stock by model, variant and colour", "Purchase orders and supplier follow-up", "Branch-to-branch stock transfers", "Ageing stock alerts"], image: "/brands/commercialimage.jpg" },
  { name: "Finance & Banking", icon: Landmark, route: "mod-finance-banking", line: "Receipts, loans and accounts without the paperwork chase.", points: ["Customer receipts and refunds", "Loan file and bank approval status", "GST invoices and ledgers", "Bank reconciliation"], image: "/brands/EVcarimage.webp" },
  { name: "Service & Workshop", icon: Wrench, route: "mod-service-workshop", line: "Keep every job card moving and every customer informed.", points: ["Appointments and job cards", "Bay and technician planning", "Parts requests and estimates", "Service reminders for returning customers"], image: "/brands/TwoWheeler.jpg" },
  { name: "Vehicle & Gate", icon: Truck, route: "mod-vehicle-gate", line: "Every vehicle in and out of the yard is recorded.", points: ["Gate in and gate out entries", "Test drive and delivery gate passes", "Vehicle location in the yard", "Document checks before release"], image: "/brands/commercialimage.jpg" },
  { name: "HR & Payroll", icon: Building2, route: "mod-hr-payroll", line: "Your people, targets and salaries in one place.", points: ["Attendance and leave", "Sales targets and incentives", "Salary and pay slips", "Employee records for every branch"], image: "/brands/XUVcar.avif" },
];

const steps: [LucideIcon, string, string][] = [
  [ClipboardList, "Share your process", "Tell us how your showroom, workshop and gate work today."],
  [Settings, "We set up AutoBook", "Modules, users and branches are set up the way you work."],
  [Users, "Train your team", "Short sessions for every department, on their own screens."],
  [Rocket, "Go live and grow", "Start with one module and add more whenever you are ready."],
];

const faqs: [string, string][] = [
  ["Do I need every module on day one?", "No. Start with the module that hurts most, for example Sales & CRM, and add stock, finance, workshop, gate or HR whenever your team is ready."],
  ["Can AutoBook work with the tools I already use?", "AutoBook is built to work alongside the software you already have. Tell us what you use and we will show how it connects during the demo."],
  ["Does it work on mobile phones?", "Yes. Every screen is designed to work on phones, tablets and desktops, so your team can use it on the showroom floor."],
  ["Is it only for car dealers?", "No. AutoBook is built for car, two wheeler, EV and commercial vehicle dealerships, each with its own screens and workflows."],
  ["How long does setup take?", "It depends on the modules and branches you choose. We agree a simple plan with you after the demo."],
];

const glance: [string, number, string][] = [
  ["New enquiries", 41, "h-[82%]"],
  ["Test drives", 28, "h-[56%]"],
  ["Deliveries", 19, "h-[38%]"],
  ["Service jobs", 36, "h-[72%]"],
];

const tasks: [string, string, number][] = [
  ["Follow up with 12 hot leads", "Due today", 70],
  ["Confirm 4 deliveries for tomorrow", "In progress", 45],
  ["Approve 2 purchase orders", "Waiting", 20],
];

/* ---------- main page ---------- */

export function PlatformOverviewPage() {
  const hero = useSeen();
  const system = useSeen();
  const eco = useSeen();
  const inc = useSeen();
  const who = useSeen();
  const day = useSeen();
  const above = useSeen();
  const end = useSeen();
  const tabs = useSeen();
  const how = useSeen();
  const faq = useSeen();
  const brands = useSeen();
  const [tab, setTab] = useState(0);
  // which tile in the "One System" dashboard is lit up right now
  const [sysActive, setSysActive] = useState(0);
  useEffect(() => {
    if (!system.seen) return;
    const id = window.setInterval(() => setSysActive((n) => (n + 1) % orbitNodes.length), 1400);
    return () => window.clearInterval(id);
  }, [system.seen]);
  const [openFaq, setOpenFaq] = useState(0);

  // "who AutoBook is built for" slider
  const sliderRef = useRef<HTMLDivElement>(null);
  const [sliderPaused, setSliderPaused] = useState(false);
  const slide = (dir: 1 | -1) => {
    const track = sliderRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 16 : track.clientWidth;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    if (dir === 1 && atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
    else track.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  useEffect(() => {
    if (sliderPaused) return;
    const id = window.setInterval(() => slide(1), 3500);
    return () => window.clearInterval(id);
  }, [sliderPaused]);
  const active = moduleTabs[tab];
  const ActiveIcon = active.icon;

  return (
    <div className="bg-white text-[#0b1630]">
      <style>{`
        @keyframes obFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes obToast {
          0%, 8% { opacity: 0; transform: translateY(12px) scale(0.95); }
          14%, 70% { opacity: 1; transform: translateY(0) scale(1); }
          78%, 100% { opacity: 0; transform: translateY(-8px) scale(0.95); }
        }
        @keyframes obRun { 0% { left: 0; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { left: 100%; opacity: 0; } }
        @keyframes obBar { 0% { width: 0; } 100% { width: 100%; } }
        .ob-float { animation: obFloat 4s ease-in-out infinite; }
        .ob-toast { animation: obToast 7s ease-in-out infinite; }
        .ob-run { animation: obRun 4.5s linear infinite; }
        .ob-bar { animation: obBar 1.4s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .ob-float, .ob-toast, .ob-run, .ob-bar { animation: none; }
          .ob-toast { opacity: 1; }
        }
      `}</style>

      {/* breadcrumb: a gray bar under the header, with icons */}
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
          <li
            aria-current="page"
            className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#003399] sm:gap-2 sm:px-2 sm:text-sm"
          >
            <Layers size={16} />
            Platform
          </li>
        </ol>
      </nav>
      {/* 1. HERO — WHITE (CENTERED TEXT + PICTURE COLLAGE) */}
      <section ref={hero.ref} className="bg-white px-4 py-12 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className={rise(hero.seen)}>
            <Tag center>Platform</Tag>
            <h1 className="m-0! mt-5! font-hand text-5xl! font-bold! leading-[1.1]! text-[#0b1630]! md:text-6xl!">
              Sales, Service and Gate in <Accent>One Platform</Accent>
            </h1>
            <p className="m-0! mx-auto! mt-5! max-w-2xl text-base leading-7 text-slate-600!">
              AutoBook is the one system dealership teams use to run enquiries, stock, finance, workshop and the
              gate. Every team works from the same record, so nothing is typed twice and nothing is lost.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <AppLink
                route="contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
              >
                Book a free demo
                <ArrowRight size={16} className="transition duration-200 group-hover:translate-x-1" />
              </AppLink>
              <AppLink
                route="pricing"
                className="inline-flex items-center gap-2 rounded-full border border-solid border-[#0b1630] bg-white px-7 py-3.5 text-sm font-bold text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b1630] hover:text-white!"
              >
                See pricing
              </AppLink>
            </div>
          </div>

          {/* picture collage: 4 wide photos, every photo is shown in full */}
          <div
            style={{ transitionDelay: "0.16s" }}
            className={`mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-2 sm:gap-4 ${rise(hero.seen)}`}
          >
            <PhotoTile src={collage.left} alt="Car in the city" className="aspect-video" />
            <PhotoTile src={collage.topMiddle} alt="Electric SUV" className="aspect-video" />
            <PhotoTile src={collage.bottomMiddle} alt="Two wheeler" className="aspect-video" />
            <PhotoTile src={collage.right} alt="Commercial truck" className="aspect-video" />
          </div>

          {/* quick facts */}
          <div
            style={{ transitionDelay: "0.3s" }}
            className={`mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 ${rise(hero.seen)}`}
          >
            {heroStats.map(([value, label], i) => {
              const StatIcon = [Blocks, Car, Layers, ShieldCheck][i % 4];
              return (
                <div
                  key={label}
                  className="group relative box-border overflow-hidden rounded-2xl border border-solid border-slate-200 bg-white px-3 pb-4 pt-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-md"
                >
                  <span className="absolute inset-x-0 top-0 block h-1 origin-left scale-x-0 bg-[#e30613] transition duration-300 group-hover:scale-x-100" />
                  <span className="mx-auto grid size-10 place-items-center rounded-full bg-red-50 text-[#e30613] transition duration-300 group-hover:bg-[#e30613] group-hover:text-white">
                    <StatIcon size={18} />
                  </span>
                  <b className="mt-3 block font-hand text-4xl font-bold leading-none text-[#0b1630]">{value}</b>
                  <span className="mt-2 block text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ONE SYSTEM — GRAY (DEVICE MOCKUP + TEXT) */}
      <section ref={system.ref} className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className="mx-auto max-w-6xl">
          {/* laptop + phone mockup built with CSS */}
          <div className={`relative mx-auto max-w-2xl ${rise(system.seen)}`}>
            <div className="overflow-hidden rounded-2xl border border-solid border-slate-300 bg-white shadow-xl shadow-slate-900/10">
              <div className="flex items-center gap-1.5 border-0 border-b border-solid border-slate-200 bg-slate-50 px-4 py-2.5">
                <i className="block size-2.5 rounded-full bg-[#e30613]" />
                <i className="block size-2.5 rounded-full bg-slate-300" />
                <i className="block size-2.5 rounded-full bg-slate-300" />
                <span className="ml-3 text-[11px] font-bold text-slate-500">AutoBook · Today</span>
                <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#e30613]">
                  <span className="relative grid size-2 place-items-center">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#e30613] opacity-60 motion-reduce:animate-none" />
                    <i className="relative block size-1.5 rounded-full bg-[#e30613]" />
                  </span>
                  Live
                </span>
              </div>
              <div className="h-0.5 w-full bg-slate-100">
                <div key={sysActive} className="ob-bar h-full bg-[#e30613]" />
              </div>
              <div className="grid grid-cols-3 gap-2.5 p-4 sm:grid-cols-3 sm:gap-3 sm:p-5">
                {orbitNodes.map(([Icon, label], i) => {
                  const on = sysActive === i;
                  return (
                    <div key={label} style={{ transitionDelay: `${0.2 + i * 0.07}s` }} className={rise(system.seen)}>
                      <div
                        className={`relative flex flex-col items-center gap-2 rounded-xl border border-solid px-2 py-4 text-center transition-all duration-500 ${on ? "-translate-y-1 scale-[1.04] border-[#e30613] bg-white shadow-lg shadow-red-500/10" : "border-slate-200 bg-[#f4f5f8]"
                          }`}
                      >
                        <span
                          className={`grid size-9 place-items-center rounded-lg transition-colors duration-500 ${on ? "bg-[#e30613] text-white" : "bg-white text-[#0b1630]"
                            }`}
                        >
                          <Icon size={17} />
                        </span>
                        <b className="text-[11px] font-bold leading-tight sm:text-xs">{label}</b>
                        <span
                          className={`absolute right-1.5 top-1.5 grid size-4 place-items-center rounded-full bg-[#e30613] text-white transition-all duration-500 ${on ? "scale-100 opacity-100" : "scale-0 opacity-0"
                            }`}
                        >
                          <Check size={10} />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* phone card overlapping the laptop */}
            <div className="ob-float absolute -bottom-10 -left-4 hidden w-36 overflow-hidden rounded-3xl border-4 border-solid border-white bg-white shadow-xl shadow-slate-900/20 sm:block md:-left-16">
              <div className="bg-[#0b1630] px-3 py-2 text-[10px] font-bold text-white">New lead</div>
              <div className="grid gap-1.5 p-3">
                <b className="text-xs">R. Mehta</b>
                <span className="text-[10px] text-slate-500">Test drive · SUV · 4 PM</span>
                <span className="mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-[#e30613]">
                  <Phone size={10} /> Call now
                </span>
              </div>
            </div>

            {/* small notification that pops in and out */}
            <div className="ob-toast absolute -right-2 -top-14 hidden items-center gap-2 rounded-xl border border-solid border-slate-200 bg-white px-3 py-2 shadow-lg sm:flex md:-right-10">
              <span className="grid size-6 place-items-center rounded-full bg-[#e30613] text-white">
                <Check size={13} />
              </span>
              <span className="text-[11px] font-bold leading-tight">
                Booking confirmed
                <i className="block text-[10px] font-medium not-italic text-slate-500">Stock and accounts updated</i>
              </span>
            </div>
          </div>

          <div className={`mx-auto mt-14 max-w-2xl text-center ${rise(system.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              One System for How Dealerships <Accent>Actually Work</Accent>
            </h2>
            <p className="m-0! mt-4! text-base leading-7 text-slate-600!">
              In a dealership, sales, stock, finance, workshop and the gate are deeply connected. AutoBook is built to
              reflect that reality. Instead of jumping between tools, your teams work from one shared system where
              every step builds on the last.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {benefits.map(([Icon, title, copy], i) => (
              <div
                key={title}
                style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
                className={`group rounded-2xl border border-solid border-slate-200 bg-white p-5 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-md ${rise(system.seen)}`}
              >
                <span className="grid size-10 place-items-center rounded-xl bg-[#f4f5f8] text-[#0b1630] transition-colors duration-300 group-hover:bg-[#e30613] group-hover:text-white">
                  <Icon size={19} />
                </span>
                <b className="mt-3 block font-hand text-xl font-bold">{title}</b>
                <span className="mt-1 block text-sm leading-6 text-slate-600">{copy}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CONNECTED ECOSYSTEM — WHITE (ROTATING ORBIT) */}
      <section ref={eco.ref} className="overflow-hidden bg-white px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* orbit first on phones */}
          <div className={`order-first ${rise(eco.seen)}`}>
            <div className="relative mx-auto aspect-square w-full max-w-[420px]">
              {/* outer dashed ring */}
              <span aria-hidden="true" className="absolute inset-[6%] block rounded-full border-2 border-dashed border-slate-300" />
              {/* inner dashed ring */}
              <span aria-hidden="true" className="absolute inset-[27%] block rounded-full border-2 border-dashed border-slate-200" />

              {/* rotating outer ring with the six module nodes */}
              <div className="absolute inset-0 animate-[spin_60s_linear_infinite] motion-reduce:animate-none">
                {orbitNodes.map(([Icon, label], i) => {
                  const angle = (i * 60 - 90) * (Math.PI / 180);
                  const left = 50 + 44 * Math.cos(angle);
                  const top = 50 + 44 * Math.sin(angle);
                  return (
                    <div
                      key={label}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${left}%`, top: `${top}%` }}
                    >
                      {/* counter-rotate so the label stays upright */}
                      <div className="flex w-20 animate-[spin_60s_linear_infinite_reverse] flex-col items-center gap-1 motion-reduce:animate-none sm:w-24">
                        <span className="grid size-11 place-items-center rounded-full border border-solid border-slate-200 bg-white text-[#0b1630] shadow-md sm:size-12">
                          <Icon size={19} />
                        </span>
                        <b className="text-center text-[10px] font-bold leading-tight sm:text-[11px]">{label}</b>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* inner ring with small red dots circling the centre */}
              <div className="absolute inset-[27%] animate-[spin_14s_linear_infinite_reverse] motion-reduce:animate-none">
                <i className="absolute left-1/2 top-0 block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e30613]" />
                <i className="absolute bottom-0 left-1/2 block size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#0b1630]" />
                <i className="absolute left-0 top-1/2 block size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-400" />
              </div>

              {/* centre badge */}
              <div className="absolute left-1/2 top-1/2 grid size-[34%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#0b1630] text-center text-white shadow-xl">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#0b1630]/10 motion-reduce:animate-none" />
                <span className="relative">
                  <b className="block text-sm font-extrabold tracking-wide sm:text-base">AUTOBOOK</b>
                  <span className="block text-[9px] text-slate-300 sm:text-[10px]">Connected platform</span>
                </span>
              </div>
            </div>
          </div>

          <div className={rise(eco.seen)}>
            <Tag>Connected Business</Tag>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              A Platform Built for Teams <Accent>Ready to Grow</Accent>
            </h2>
            <p className="m-0! mt-4! max-w-lg text-base leading-7 text-slate-600!">
              Every department keeps its own screen, but they all share one record. A booking made in Sales shows up
              in Finance, Inventory, Workshop and the Gate without anyone re-entering it.
            </p>
            <ul className="m-0 mt-6 grid list-none gap-2.5 p-0">
              {[
                "Lead to delivery on one connected record",
                "Stock, finance and gate always in sync",
                "Reports and alerts from the same data",
              ].map((line) => (
                <li key={line} className="flex items-center gap-3 text-sm font-semibold">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#e30613] text-white">
                    <Check size={14} />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <AppLink
                route="contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0b1630] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#e30613]"
              >
                Get a demo
                <ArrowRight size={16} className="transition duration-200 group-hover:translate-x-1" />
              </AppLink>
              <AppLink
                route="integrations"
                className="inline-flex items-center gap-2 rounded-full border border-solid border-[#0b1630] bg-white px-7 py-3.5 text-sm font-bold text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b1630] hover:text-white!"
              >
                See integrations
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT'S INCLUDED — GRAY (6 MODULE CARDS) */}
      <section ref={inc.ref} className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(inc.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              What&apos;s Included in <Accent>AutoBook</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">One connected platform with six modules:</p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {included.map(([Icon, name, copy, route], i) => (
              <div key={name} style={{ transitionDelay: `${0.08 + i * 0.07}s` }} className={rise(inc.seen)}>
                <AppLink
                  route={route}
                  className="group box-border flex h-full flex-col gap-3 rounded-2xl border border-solid border-slate-200 bg-white p-4 text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-lg sm:p-6"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-[#f4f5f8] text-[#0b1630] transition duration-200 group-hover:bg-[#e30613] group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  <b className="font-hand text-lg font-bold sm:text-xl">{name}</b>
                  <span className="text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">{copy}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1630]">
                    Explore <ArrowRight size={13} className="text-[#e30613] transition duration-200 group-hover:translate-x-1" />
                  </span>
                </AppLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4b. INSIDE EACH MODULE — WHITE (INTERACTIVE TABS WITH PHOTO) */}
      <section ref={tabs.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(tabs.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Inside Each <Accent>Module</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">Pick a module to see what your team gets.</p>
          </div>

          <div role="tablist" aria-label="Modules" className={`mt-8 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:justify-center ${rise(tabs.seen)}`}>
            {moduleTabs.map((m, i) => {
              const TabIcon = m.icon;
              return (
                <button
                  key={m.name}
                  type="button"
                  role="tab"
                  aria-selected={tab === i}
                  onClick={() => setTab(i)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-solid px-4 py-2 text-xs font-bold transition duration-200 ${tab === i
                    ? "border-[#e30613] bg-[#e30613] text-white"
                    : "border-slate-300 bg-white text-[#0b1630] hover:border-[#0b1630]"
                    }`}
                >
                  <TabIcon size={14} />
                  {m.name}
                </button>
              );
            })}
          </div>

          <div
            key={active.name}
            className="mt-6 grid animate-rise items-stretch overflow-hidden rounded-3xl border border-solid border-slate-200 bg-[#f4f5f8] md:grid-cols-2"
          >
            <div className="order-first h-56 overflow-hidden md:h-auto md:min-h-[22rem]">
              <img src={active.image} alt={active.name} className="block h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-9">
              <span className="grid size-11 place-items-center rounded-xl bg-white text-[#0b1630]">
                <ActiveIcon size={20} />
              </span>
              <h3 className="m-0! mt-4! font-hand text-3xl! font-bold! text-[#0b1630]!">{active.name}</h3>
              <p className="m-0! mt-2! text-sm leading-6 text-slate-600!">{active.line}</p>
              <ul className="m-0 mt-5 grid list-none gap-2.5 p-0">
                {active.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm font-semibold">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-[#e30613] text-white">
                      <Check size={12} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <AppLink
                route={active.route}
                className="group mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#0b1630] px-6 py-3 text-xs font-bold text-white! no-underline transition duration-200 hover:bg-[#e30613]"
              >
                Explore {active.name}
                <ArrowRight size={14} className="transition duration-200 group-hover:translate-x-1" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHO AUTOBOOK IS BUILT FOR — WHITE (4 INDUSTRY CARDS) */}
      <section ref={who.ref} className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className="mx-auto max-w-5xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(who.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Who AutoBook Is <Accent>Built For</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">AutoBook is built for dealership teams who:</p>
          </div>

          <div
            className={`relative mt-10 ${rise(who.seen)}`}
            onMouseEnter={() => setSliderPaused(true)}
            onMouseLeave={() => setSliderPaused(false)}
          >
            <div
              ref={sliderRef}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {builtFor.map(([Icon, name, copy, route, image]) => (
                <AppLink
                  key={name}
                  route={route}
                  className="group box-border flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-solid border-slate-200 bg-white text-[#0b1630]! no-underline transition duration-200 hover:border-[#0b1630] hover:shadow-lg sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)]"
                >
                  <span className="block aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={image}
                      alt={name}
                      className="block h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
                    <span className="grid size-9 place-items-center rounded-lg bg-[#f4f5f8] text-[#0b1630] transition duration-200 group-hover:bg-[#e30613] group-hover:text-white">
                      <Icon size={17} />
                    </span>
                    <b className="font-hand text-xl font-bold">{name}</b>
                    <span className="text-sm leading-6 text-slate-600">{copy}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-xs font-bold">
                      Explore <ArrowRight size={13} className="text-[#e30613] transition duration-200 group-hover:translate-x-1" />
                    </span>
                  </span>
                </AppLink>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => slide(-1)}
                className="grid size-10 cursor-pointer place-items-center rounded-full border border-solid border-slate-300 bg-white text-[#0b1630] transition hover:border-[#e30613] hover:bg-[#e30613] hover:text-white"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => slide(1)}
                className="grid size-10 cursor-pointer place-items-center rounded-full border border-solid border-slate-300 bg-white text-[#0b1630] transition hover:border-[#e30613] hover:bg-[#e30613] hover:text-white"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5b. HOW IT WORKS — WHITE (4 STEPS) */}
      <section ref={how.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(how.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Getting Started Is <Accent>Simple</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">Four steps from the first call to your first delivery on AutoBook.</p>
          </div>

          <div className="relative mt-12">
            <span aria-hidden="true" className="absolute left-[12%] right-[12%] top-6 hidden border-0 border-t-2 border-dashed border-slate-300 lg:block">
              <i className="ob-run absolute -top-[7px] block size-3 rounded-full bg-[#e30613] ring-4 ring-red-100" />
            </span>
            <ol className="relative m-0 grid list-none grid-cols-2 gap-4 p-0 lg:grid-cols-4">
              {steps.map(([Icon, title, copy], i) => (
                <li
                  key={title}
                  style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
                  className={`group text-center ${rise(how.seen)}`}
                >
                  <span className="relative mx-auto grid size-12 place-items-center rounded-full bg-[#0b1630] text-white ring-8 ring-white transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#e30613]">
                    <Icon size={20} />
                    <i className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-[#e30613] text-[10px] font-bold not-italic text-white">
                      {i + 1}
                    </i>
                  </span>
                  <b className="mt-4 block font-hand text-lg font-bold sm:text-xl">{title}</b>
                  <span className="mt-1 block text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">{copy}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. DAY WITH CLARITY + GROWTH — GRAY (TWO ALTERNATING ROWS) */}
      <section ref={day.ref} className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className="mx-auto grid max-w-5xl gap-16">
          {/* row 1: chart left, text right */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className={`order-first ${rise(day.seen)}`}>
              <div className="rounded-2xl border border-solid border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
                <b className="block text-center text-xs font-bold text-slate-600">Today at a Glance</b>
                <div className="mt-5 flex h-40 items-end justify-between gap-3">
                  {glance.map(([label, value, height], i) => (
                    <div key={label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
                      <span className="text-[11px] font-bold">{value}</span>
                      <span
                        className={`block w-full rounded-t-md bg-[#e30613] transition-all duration-1000 ease-out ${day.seen ? height : "h-0"
                          }`}
                        style={{ transitionDelay: `${0.3 + i * 0.12}s`, opacity: i % 2 ? 0.55 : 1 }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex justify-between gap-3">
                  {glance.map(([label]) => (
                    <span key={label} className="min-w-0 flex-1 text-center text-[9px] font-semibold leading-tight text-slate-500">
                      {label}
                    </span>
                  ))}
                </div>
                <p className="m-0! mt-3! text-center text-[10px] text-slate-400!">Sample data for illustration.</p>
              </div>
            </div>
            <div style={{ transitionDelay: "0.12s" }} className={rise(day.seen)}>
              <h2 className="m-0! font-hand text-3xl! font-bold! text-[#0b1630]! md:text-4xl!">
                Begin and End Your Day <Accent>With Clarity</Accent>
              </h2>
              <p className="m-0! mt-4! text-base leading-7 text-slate-600!">
                You always know what is happening across your dealership. New enquiries, booked deliveries and
                workshop jobs live in one place. Priorities are clear, follow-ups feel natural and decisions are based
                on real numbers.
              </p>
            </div>
          </div>

          {/* row 2: text left, tasks right */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className={`md:order-1 ${rise(day.seen)}`}>
              <h2 className="m-0! font-hand text-3xl! font-bold! text-[#0b1630]! md:text-4xl!">
                Built to Support Growth <Accent>Over Time</Accent>
              </h2>
              <p className="m-0! mt-4! text-base leading-7 text-slate-600!">
                What starts as clarity in daily work becomes shared understanding across showrooms, branches and
                brands. Add modules and locations without changing the way your team already works.
              </p>
            </div>
            <div style={{ transitionDelay: "0.12s" }} className={`order-first md:order-2 ${rise(day.seen)}`}>
              <div className="rounded-2xl border border-solid border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
                <b className="block text-sm font-extrabold">Tasks</b>
                <div className="mt-4 grid gap-3">
                  {tasks.map(([name, state, pct], i) => (
                    <div key={name} className="rounded-xl border border-solid border-slate-200 bg-[#f4f5f8] p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">{name}</span>
                        <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600">{state}</span>
                      </div>
                      <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-slate-200">
                        <i
                          className="block h-full rounded-full bg-[#e30613] transition-all duration-1000 ease-out"
                          style={{ width: day.seen ? `${pct}%` : "0%", transitionDelay: `${0.4 + i * 0.12}s` }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. A VIEW FROM ABOVE — WHITE (3 CARDS) */}
      <section ref={above.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(above.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              A View From <Accent>Above</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">
              Dealer-level engagement and intelligence built on the data you already own.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {/* act instantly */}
            <div style={{ transitionDelay: "0.08s" }} className={`rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] p-5 hover:-translate-y-1 hover:shadow-md ${rise(above.seen)}`}>
              <b className="block text-sm font-extrabold">Act Instantly</b>
              <p className="m-0! mt-1! text-xs leading-5 text-slate-600!">Spot stalled enquiries and follow up at the right moment.</p>
              <div className="mx-auto mt-5 w-40 overflow-hidden rounded-3xl border-4 border-solid border-[#0b1630] bg-white">
                <div className="bg-[#0b1630] px-3 py-1.5 text-center text-[10px] font-bold text-white">Leads</div>
                <div className="grid gap-1.5 p-2.5">
                  {["R. Mehta · SUV", "S. Verma · Scooter", "P. Joshi · EV"].map((l, i) => (
                    <div key={l} className="flex items-center justify-between rounded-lg bg-[#f4f5f8] px-2 py-1.5 text-[10px] font-semibold">
                      {l}
                      <span className="relative grid size-2 place-items-center">
                        {i === 0 && <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#e30613] opacity-60 motion-reduce:animate-none" />}
                        <i className={`relative block size-1.5 rounded-full ${i === 0 ? "bg-[#e30613]" : "bg-slate-400"}`} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* build freely */}
            <div style={{ transitionDelay: "0.16s" }} className={`flex flex-col rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] p-5 hover:-translate-y-1 hover:shadow-md ${rise(above.seen)}`}>
              <b className="block text-sm font-extrabold">Build Freely</b>
              <div className="grid flex-1 place-items-center py-6">
                <span className="grid size-24 animate-[spin_30s_linear_infinite] place-items-center rounded-full border-2 border-dashed border-slate-300 motion-reduce:animate-none">
                  <span className="grid size-14 animate-[spin_30s_linear_infinite_reverse] place-items-center rounded-full bg-white text-[#0b1630] shadow-md motion-reduce:animate-none">
                    <Blocks size={26} />
                  </span>
                </span>
              </div>
              <p className="m-0! text-xs leading-5 text-slate-600!">Connect banks, accounting and your DMS through open integrations.</p>
            </div>

            {/* see what's coming */}
            <div style={{ transitionDelay: "0.24s" }} className={`rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] p-5 ${rise(above.seen)}`}>
              <b className="block text-sm font-extrabold">See What&apos;s Coming</b>
              <p className="m-0! mt-1! text-xs leading-5 text-slate-600!">Track demand and plan ahead with confidence.</p>
              <div className="mt-5 rounded-xl border border-solid border-slate-200 bg-white p-3 text-xs">
                <div className="flex items-center gap-2 font-bold">
                  <Bell size={14} className="text-[#e30613]" /> New test drive request
                </div>
                <div className="mt-2.5 grid gap-1 text-slate-600">
                  <span className="font-bold text-[#0b1630]">Rahul Mehta</span>
                  <span>XUV · Tomorrow, 4:00 PM</span>
                  <span>Showroom: Main</span>
                </div>
                <span className="mt-3 inline-block rounded-full bg-[#f4f5f8] px-2 py-0.5 text-[10px] text-slate-500">Received 5 minutes ago</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7b. FAQ — GRAY */}
      <section ref={faq.ref} className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className={rise(faq.seen)}>
            <Tag>Questions</Tag>
            <h2 className="m-0! mt-4! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Good to <Accent>know.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base leading-7 text-slate-600!">
              Still have a question? Talk to us and we will walk you through AutoBook on your own workflow.
            </p>
            <AppLink
              route="contact"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0b1630]! no-underline hover:text-[#e30613]!"
            >
              Ask our team <ArrowRight size={15} className="transition duration-200 group-hover:translate-x-1" />
            </AppLink>
          </div>

          <div style={{ transitionDelay: "0.12s" }} className={`grid gap-3 ${rise(faq.seen)}`}>
            {faqs.map(([q, a], i) => {
              const open = openFaq === i;
              return (
                <div
                  key={q}
                  className={`overflow-hidden rounded-2xl border border-solid transition duration-200 ${open ? "border-[#0b1630] bg-white" : "border-slate-200 bg-white"
                    }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0b1630]">{q}</span>
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-lg transition duration-200 ${open ? "bg-[#e30613] text-white" : "bg-[#f4f5f8] text-[#0b1630]"
                        }`}
                    >
                      <ChevronDown size={15} className={`transition duration-200 ${open ? "rotate-180" : ""}`} />
                    </span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="m-0! px-5 pb-4 text-sm leading-6 text-slate-600!">{a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7c. BRAND LOGOS — WHITE (LIVE MARQUEE) */}
      <section ref={brands.ref} className="bg-white px-4 py-12 md:py-16">
        <div className={`mx-auto max-w-6xl ${rise(brands.seen)}`}>
          <p className="m-0! mb-6! text-center text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500!">
            Built for dealerships of India&apos;s leading brands
          </p>
          <div className="overflow-hidden">
            <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((logo, i) => (
                <div key={`${logo}-${i}`} className="shrink-0 pr-8 sm:pr-14 md:pr-20" aria-hidden={i >= brandLogos.length}>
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
      </section>

      {/* 8. CLOSING CTA — GRAY */}
      <section ref={end.ref} className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className={`mx-auto max-w-5xl rounded-3xl bg-[#0b1630] px-6 py-12 text-center text-white shadow-xl md:px-12 ${rise(end.seen)}`}>
          <h2 className="m-0! font-hand text-4xl! font-bold! text-white! md:text-5xl!">
            Ready to see AutoBook <span className="text-[#e30613]">on your showroom?</span>
          </h2>
          <p className="m-0! mx-auto! mt-3! max-w-lg text-sm leading-6 text-slate-300! sm:text-base!">
            A short walkthrough with your own workflow. No jargon, no pressure.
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
              route="pricing"
              className="inline-flex items-center gap-2 rounded-full border border-solid border-white/25 bg-transparent px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:border-white"
            >
              See pricing
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}