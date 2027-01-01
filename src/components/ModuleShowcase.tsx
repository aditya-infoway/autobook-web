import { useState } from "react";
import {
  ArrowRight, Award, BarChart3, BellRing, Boxes, CalendarCheck, CarFront, ClipboardCheck,
  Clock, Cloud, Database, FileText, IndianRupee, Package, ReceiptText, Search, ShieldCheck,
  Sparkles, UserPlus, Users, Wallet, Wrench,
} from "lucide-react";
import { AppLink } from "./Link";

const tones = [
  "bg-indigo-50 text-indigo-600",
  "bg-red-50 text-red-600",
  "bg-amber-50 text-amber-600",
  "bg-teal-50 text-teal-600",
  "bg-sky-50 text-sky-600",
];

const modules = [
  { Icon: Users, name: "CRM" },
  { Icon: UserPlus, name: "Lead Capture" },
  { Icon: FileText, name: "Quotations" },
  { Icon: CalendarCheck, name: "Bookings" },
  { Icon: CarFront, name: "Test Drives" },
  { Icon: ClipboardCheck, name: "Job Cards" },
  { Icon: Wrench, name: "Workshop" },
  { Icon: Package, name: "Vehicle Inventory" },
  { Icon: Boxes, name: "Spare Parts" },
  { Icon: ReceiptText, name: "GST Billing" },
  { Icon: IndianRupee, name: "Invoicing" },
  { Icon: Clock, name: "Attendance" },
  { Icon: Wallet, name: "Salaries" },
  { Icon: Award, name: "Incentives" },
  { Icon: ShieldCheck, name: "User Roles" },
  { Icon: BellRing, name: "Service Reminders" },
  { Icon: BarChart3, name: "Reports" },
  { Icon: Sparkles, name: "AutoBook AI" },
];

const departments = ["Sales & CRM", "Workshop", "Inventory", "Billing", "HR & Payroll", "Reports"];

const benefits = [
  { Icon: Database, title: "No double entry", text: "Enter details once and your teams work from the same record." },
  { Icon: ShieldCheck, title: "Controlled access", text: "Role-based permissions decide who can see and change what." },
  { Icon: Cloud, title: "Work from anywhere", text: "Cloud access from the showroom, office or on the move." },
];

// grey dots with red dots moving along them
function FlowLine() {
  const dot = { strokeWidth: 5, strokeLinecap: "round" as const };
  return (
    <>
      {/* desktop: left to right */}
      <svg viewBox="0 0 60 6" width="60" height="6" aria-hidden="true" className="hidden shrink-0 md:block">
        <path d="M5 3H55" stroke="#d1d5db" strokeDasharray="0 10" {...dot} />
        <path d="M5 3H55" stroke="#e30613" strokeDasharray="0 60" {...dot}>
          <animate attributeName="stroke-dashoffset" from="60" to="10" dur="1.2s" repeatCount="indefinite" />
        </path>
      </svg>
      {/* mobile: top to bottom */}
      <svg viewBox="0 0 6 40" width="6" height="40" aria-hidden="true" className="shrink-0 md:hidden">
        <path d="M3 5V35" stroke="#d1d5db" strokeDasharray="0 10" {...dot} />
        <path d="M3 5V35" stroke="#e30613" strokeDasharray="0 40" {...dot}>
          <animate attributeName="stroke-dashoffset" from="40" to="10" dur="1s" repeatCount="indefinite" />
        </path>
      </svg>
    </>
  );
}

export function ModuleShowcase() {
  const [query, setQuery] = useState("");
  const [without, setWithout] = useState(false);
  const shown = modules.filter((m) => m.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <section className="bg-white pt-0">
      {/* curved top */}
      <div className="rounded-t-[50%_120px] bg-[#f4f5f9] px-4 pb-16 pt-24 text-center">
        <div className="mx-auto max-w-4xl">
          <p className="m-0 inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-[#101d3d] shadow-md">
            <b className="rounded bg-red-50 px-2 py-0.5 text-xs text-[#e30613]">NEW</b>
            Lead prioritisation and service reminders
            <AppLink route="analytics-ai" className="font-bold text-[#e30613] no-underline">See how →</AppLink>
          </p>

          {/* Search */}
          <div className="relative mx-auto mt-6 max-w-md">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search modules"
              placeholder={`Search ${modules.length} features: CRM, billing, job card...`}
              className="m-0 box-border w-full rounded-full border border-solid border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-[#101d3d] shadow-md outline-none focus:border-[#e30613]"
            />
          </div>

          {/* Module grid */}
          <div className="mt-8 grid grid-cols-4 gap-x-2 gap-y-5 sm:gap-x-3 sm:gap-y-6 md:grid-cols-6">
            {shown.map(({ Icon, name }) => (
              <div key={name} className={`group flex flex-col items-center gap-2 transition duration-500 ${without ? "rotate-6 opacity-40 grayscale even:-rotate-6" : ""}`}>
                <span className="grid size-14 place-items-center rounded-2xl bg-white shadow-md transition group-hover:-translate-y-1 sm:size-16">
                  <span className={`grid size-11 place-items-center rounded-xl ${tones[modules.findIndex((m) => m.name === name) % tones.length]}`}>
                    <Icon size={22} />
                  </span>
                </span>
                <span className="text-center text-[11px] font-bold leading-tight text-[#101d3d] sm:text-xs">{name}</span>
              </div>
            ))}
          </div>
          {shown.length === 0 && <p className="m-0 mt-6 text-slate-500">No feature found for “{query}”.</p>}

          {/* Toggle and links */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={without}
              onClick={() => setWithout(!without)}
              className="flex cursor-pointer items-center gap-3 border-0 bg-transparent p-0 font-hand text-xl text-[#101d3d]"
            >
              <span className={`relative h-6 w-11 rounded-full transition ${without ? "bg-[#e30613]" : "bg-slate-300"}`}>
                <span className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-white transition ${without ? "translate-x-5" : ""}`} />
              </span>
              Imagine without AutoBook
            </button>
            <div className="flex flex-wrap items-center gap-6">
              <AppLink route="contact" className="text-sm font-bold text-[#e30613] no-underline">Book a free demo</AppLink>
              <AppLink route="solutions" className="inline-flex items-center gap-2 font-hand text-xl text-[#b93a0c] no-underline">
                See all solutions <ArrowRight size={18} />
              </AppLink>
            </div>
          </div>

          {/* Same data card */}
          <div className="mt-10 rounded-3xl border border-solid border-slate-200 bg-white p-5 shadow-lg md:p-8">
            <h2 className="m-0 font-hand text-3xl text-[#101d3d] md:text-4xl">
              Every module shares{" "}
              <span className="relative inline-block">
                the same data
                <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full fill-none stroke-[#e30613] stroke-[4]">
                  <path d="M3 8 C 55 2, 120 11, 197 5" strokeLinecap="round" />
                </svg>
              </span>
              .
            </h2>
            <p className="m-0 mt-4 text-sm text-slate-500">Type it once. Every department sees it.</p>

            <div className="mt-6 flex flex-col items-center justify-center gap-2 md:flex-row">
              <div className="rounded-xl border border-solid border-slate-200 px-5 py-4 shadow-sm">
                <b className="block text-sm text-[#101d3d]">Your enquiries</b>
                <span className="text-xs text-slate-500">Walk-ins · calls · website</span>
              </div>
              <FlowLine />
              <div className="rounded-xl bg-[#0b1630] px-7 py-4 text-white">
                <b className="block text-lg">AutoBook</b>
                <span className="text-xs text-slate-300">One login · one system</span>
              </div>
              <FlowLine />
              <div className="grid grid-cols-2 gap-2">
                {departments.map((name, i) => (
                  <span key={name} className={`rounded-lg px-3 py-1.5 text-left text-xs font-bold ${tones[i % tones.length]}`}>● {name}</span>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-4 text-left md:grid-cols-3">
              {benefits.map(({ Icon, title, text }) => (
                <article key={title} className="rounded-2xl border border-solid border-slate-200 p-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-red-50 text-[#e30613]"><Icon size={20} /></span>
                  <b className="mt-3 block text-[#101d3d]">{title}</b>
                  <p className="m-0 mt-1 text-sm leading-relaxed text-slate-500">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}