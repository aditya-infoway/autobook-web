import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Cloud,
  FileBarChart,
  GraduationCap,
  House,
  KeyRound,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Tag as TagIcon,
  Users,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { AppLink } from "../components/Link";
import { moduleLinks } from "../data/navigation";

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

function Tag({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0b1630] ${
        center ? "justify-center" : ""
      }`}
    >
      <i className="block h-0.5 w-6 bg-[#e30613]" />
      {children}
    </span>
  );
}

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/* ---------- content ---------- */

const steps = [
  {
    title: "Pick your modules",
    copy: "Start with Sales & CRM or the full ERP, and add stock, finance, service or gate as needed.",
    tags: ["Sales", "Stock", "Finance", "Gate"],
  },
  {
    title: "We size it to you",
    copy: "Pricing scales by active branches and team seats, with no forced add-ons.",
    tags: ["Branches", "Users", "Roles"],
  },
  {
    title: "Get a clear quote",
    copy: "Monthly, quarterly or annual billing with the GST breakdown ready for approval.",
    tags: ["GST ready", "Annual saving", "Support"],
  },
];

const includedItems: [LucideIcon, string, string][] = [
  [Layers, "Onboarding & data migration", "We move your master data across for you."],
  [KeyRound, "Role-based access", "Approval rules for every team and level."],
  [MessageCircle, "WhatsApp & SMS alerts", "Ready templates for customers and staff."],
  [FileBarChart, "Reports & audit logs", "Export reports and see who changed what."],
  [Cloud, "Cloud backups & SSL", "Your data is backed up and kept secure."],
  [GraduationCap, "Dealer success team", "Training and support after you go live."],
];

const manualChecks = [
  "Excel sheets for stock & chassis",
  "Manual WhatsApp follow-ups",
  "Paper gate passes at handover",
  "Separate Tally / loan tracking",
  "Delayed AMC & service reminders",
  "Manager discount approvals on call",
];

const compareRows: [string, string, string][] = [
  ["Modules", "All six modules together", "Only the modules you pick"],
  ["Best for", "Multi-branch dealerships", "Dealers starting lean"],
  ["Branches", "Priced per branch", "Priced per branch"],
  ["Team seats", "Priced per active seat", "Priced per active seat"],
  ["Add more later", "Everything already included", "Add modules at any time"],
  ["Support & training", "Included", "Included"],
];

const faqs: [string, string][] = [
  [
    "How is the pricing structured?",
    "It depends on whether you choose the full ERP or selected modules, plus your branch count and active user seats.",
  ],
  [
    "Do I have to buy all modules on day one?",
    "No. You can start with Sales & CRM and add Purchase, Finance, Workshop or Gate later.",
  ],
  [
    "Is GST included in the calculator?",
    "The estimate shows 18% GST clearly so your team can review the final payable amount.",
  ],
  [
    "Can we switch billing cycles?",
    "Yes. Compare Monthly, Quarterly and Annual options directly in the plan summary card.",
  ],
  [
    "Do you train our showroom and yard staff?",
    "Yes. Guided onboarding and short role-based walkthroughs are part of setup.",
  ],
];

/* ---------- main page ---------- */

export function PricingPage() {
  const hero = useSeen();
  const plan = useSeen();
  const cost = useSeen();
  const incl = useSeen();
  const cmp = useSeen();
  const mods = useSeen();
  const quote = useSeen();
  const faqSec = useSeen();

  const [mode, setMode] = useState<"erp" | "modules">("erp");
  const [selectedModules, setSelectedModules] = useState<string[]>(["mod-sales-crm", "mod-vehicle-gate"]);
  const [branches, setBranches] = useState(2);
  const [users, setUsers] = useState(15);
  const [cycle, setCycle] = useState<"monthly" | "quarterly" | "annual">("annual");
  const [copied, setCopied] = useState(false);

  const [activeChecks, setActiveChecks] = useState<string[]>([
    "Excel sheets for stock & chassis",
    "Manual WhatsApp follow-ups",
    "Paper gate passes at handover",
  ]);
  const [hoursPerWeek, setHoursPerWeek] = useState(18);

  const [dealerName, setDealerName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [openFaq, setOpenFaq] = useState(0);

  const toggleModule = (route: string) => {
    setCopied(false);
    setSelectedModules((prev) =>
      prev.includes(route) ? (prev.length > 1 ? prev.filter((item) => item !== route) : prev) : [...prev, route],
    );
  };

  const toggleCheck = (label: string) => {
    setActiveChecks((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]));
  };

  const baseMonthly =
    mode === "erp" ? branches * 6500 + users * 450 : selectedModules.length * 2400 + branches * 3000 + users * 300;

  const multiplier = cycle === "annual" ? 0.8 : cycle === "quarterly" ? 0.92 : 1;
  const subtotal = baseMonthly * multiplier;
  const gst = subtotal * 0.18;
  const grandTotal = subtotal + gst;
  const quarterlyTotal = baseMonthly * 0.92 * 3 * 1.18;
  const annualTotal = baseMonthly * 0.8 * 12 * 1.18;

  const estimatedManualLoss = activeChecks.length * 4500 + hoursPerWeek * 950;

  const handleQuoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const fieldClass =
    "box-border w-full min-w-0 rounded-xl border border-solid border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1630] outline-none transition focus:border-[#0b1630]";

  return (
    <div className="bg-white text-[#0b1630]">
      {/* Breadcrumb bar */}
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
            <TagIcon size={16} />
            Pricing
          </li>
        </ol>
      </nav>

      {/* 1. HERO — WHITE */}
      <section ref={hero.ref} className="bg-white px-4 py-12 md:py-20">
        <div className="mx-auto max-w-5xl text-center">
          <div className={rise(hero.seen)}>
            <Tag center>Pricing</Tag>
            <h1 className="m-0! mt-5! font-hand text-5xl! font-bold! leading-[1.1]! text-[#0b1630]! md:text-6xl!">
              Pricing that fits <Accent>your dealership.</Accent>
            </h1>
            <p className="m-0! mx-auto! mt-4! max-w-2xl text-base leading-7 text-slate-600!">
              Every dealership runs differently, so we size by the modules you pick and how many seats you need.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#plan-builder"
                className="group inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
              >
                Calculate your price
                <ArrowRight size={16} className="transition duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#dealer-quote"
                className="inline-flex items-center gap-2 rounded-full border border-solid border-[#0b1630] bg-white px-7 py-3.5 text-sm font-bold text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b1630] hover:text-white!"
              >
                Get a written quote
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 text-left md:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={step.title}
                style={{ transitionDelay: `${0.15 + i * 0.1}s` }}
                className={`rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] p-6 ${rise(hero.seen)}`}
              >
                <span className="grid size-9 place-items-center rounded-full bg-[#0b1630] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h2 className="m-0! mt-4! font-hand text-2xl! font-bold! text-[#0b1630]!">{step.title}</h2>
                <p className="m-0! mt-2! text-sm leading-6 text-slate-600!">{step.copy}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-solid border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BUILD YOUR PLAN — GRAY */}
      <section ref={plan.ref} id="plan-builder" className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(plan.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Build your plan, <Accent>see your price.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">
              Pick the full ERP or selected modules, adjust branches and seats, and preview your estimate live.
            </p>
          </div>

          <div
            style={{ transitionDelay: "0.12s" }}
            className={`mt-10 grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr] ${rise(plan.seen)}`}
          >
            <div className="grid min-w-0 gap-5">
              {/* plan type */}
              <div className="rounded-3xl border border-solid border-slate-200 bg-white p-6">
                <b className="block text-xs font-bold uppercase tracking-wider text-slate-500">What do you need?</b>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      ["erp", Layers, "AutoBook ERP", "Sales, stock, finance, workshop, HR & gate together."],
                      ["modules", SlidersHorizontal, "Selected Modules", "Start lean with specific workflows and expand later."],
                    ] as const
                  ).map(([key, Icon, title, copy]) => {
                    const active = mode === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setCopied(false);
                          setMode(key);
                        }}
                        className={`cursor-pointer rounded-2xl border border-solid p-4 text-left transition duration-200 ${
                          active
                            ? "border-[#e30613] bg-red-50"
                            : "border-slate-200 bg-[#f4f5f8] hover:border-slate-400"
                        }`}
                      >
                        <span
                          className={`inline-grid size-10 place-items-center rounded-xl ${
                            active ? "bg-[#e30613] text-white" : "bg-white text-[#0b1630]"
                          }`}
                        >
                          <Icon size={18} />
                        </span>
                        <b className="mt-3 block font-hand text-2xl font-bold text-[#0b1630]">{title}</b>
                        <span className="mt-1 block text-xs leading-5 text-slate-600">{copy}</span>
                      </button>
                    );
                  })}
                </div>

                {mode === "modules" && (
                  <div className="mt-4 flex flex-wrap gap-2 border-0 border-t border-solid border-slate-200 pt-4">
                    {moduleLinks.map((m) => {
                      const active = selectedModules.includes(m.route);
                      return (
                        <button
                          key={m.route}
                          type="button"
                          onClick={() => toggleModule(m.route)}
                          className={`cursor-pointer rounded-full border border-solid px-3.5 py-1.5 text-xs font-bold transition ${
                            active
                              ? "border-[#0b1630] bg-[#0b1630] text-white"
                              : "border-slate-300 bg-white text-slate-600 hover:border-[#0b1630]"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* branches + seats */}
              <div className="rounded-3xl border border-solid border-slate-200 bg-white p-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 size={14} className="text-[#e30613]" /> Showrooms / yards
                      </span>
                      <span className="rounded bg-[#f4f5f8] px-2.5 py-1">{branches}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Fewer branches"
                        onClick={() => setBranches((b) => Math.max(1, b - 1))}
                        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-solid border-slate-300 bg-white text-[#0b1630] transition hover:bg-[#0b1630] hover:text-white"
                      >
                        <Minus size={14} />
                      </button>
                      <input
                        type="range"
                        min={1}
                        max={15}
                        value={branches}
                        onChange={(e) => setBranches(Number(e.target.value))}
                        aria-label="Branches"
                        className="w-full min-w-0 accent-[#e30613]"
                      />
                      <button
                        type="button"
                        aria-label="More branches"
                        onClick={() => setBranches((b) => Math.min(15, b + 1))}
                        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-solid border-slate-300 bg-white text-[#0b1630] transition hover:bg-[#0b1630] hover:text-white"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={14} className="text-[#e30613]" /> Active staff seats
                      </span>
                      <span className="rounded bg-[#f4f5f8] px-2.5 py-1">{users}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Fewer seats"
                        onClick={() => setUsers((u) => Math.max(5, u - 5))}
                        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-solid border-slate-300 bg-white text-[#0b1630] transition hover:bg-[#0b1630] hover:text-white"
                      >
                        <Minus size={14} />
                      </button>
                      <input
                        type="range"
                        min={5}
                        max={120}
                        step={5}
                        value={users}
                        onChange={(e) => setUsers(Number(e.target.value))}
                        aria-label="Staff seats"
                        className="w-full min-w-0 accent-[#e30613]"
                      />
                      <button
                        type="button"
                        aria-label="More seats"
                        onClick={() => setUsers((u) => Math.min(120, u + 5))}
                        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-solid border-slate-300 bg-white text-[#0b1630] transition hover:bg-[#0b1630] hover:text-white"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* plan summary: white card, only a small navy top bar */}
            <div className="min-w-0 overflow-hidden rounded-3xl border border-solid border-slate-200 bg-white shadow-lg shadow-slate-900/5">
              <div className="flex items-center justify-between bg-[#0b1630] px-6 py-3 text-white">
                <b className="font-hand text-2xl font-bold">Your plan</b>
                <span className="rounded-full bg-[#e30613] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {mode === "erp" ? "Full ERP" : `${selectedModules.length} modules`}
                </span>
              </div>
              <div className="p-6">
                <p className="m-0! text-xs text-slate-600!">
                  {branches} {branches === 1 ? "branch" : "branches"} · {users} staff seats
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {(
                    [
                      ["monthly", "Monthly", inr(baseMonthly * 1.18)],
                      ["quarterly", "Quarterly", inr(quarterlyTotal / 3)],
                      ["annual", "Annual", inr(annualTotal / 12)],
                    ] as const
                  ).map(([key, label, val]) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={cycle === key}
                      onClick={() => setCycle(key)}
                      className={`cursor-pointer rounded-xl border border-solid px-1.5 py-2.5 text-xs transition duration-200 ${
                        cycle === key
                          ? "border-[#e30613] bg-red-50 text-[#0b1630]"
                          : "border-slate-200 bg-[#f4f5f8] text-slate-600 hover:border-slate-400"
                      }`}
                    >
                      <span className="block text-[10px] font-semibold">{label}</span>
                      <b className="mt-0.5 block text-[11px]">{val}/mo</b>
                    </button>
                  ))}
                </div>

                <dl className="m-0 mt-5 grid gap-2 border-0 border-y border-solid border-slate-200 py-4 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-slate-600">Subtotal</dt>
                    <dd className="m-0 font-bold">{inr(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">GST (18%)</dt>
                    <dd className="m-0 font-bold">{inr(gst)}</dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Est. / month</span>
                  <b className="font-hand text-4xl font-bold text-[#0b1630]">{inr(grandTotal)}</b>
                </div>

                <div className="mt-5 grid gap-2.5">
                  <AppLink
                    route="contact"
                    className="box-border inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e30613] px-4 py-3 text-xs font-bold text-white! no-underline transition hover:bg-[#c80510]"
                  >
                    Request official proposal <ArrowRight size={14} />
                  </AppLink>
                  <button
                    type="button"
                    onClick={() => setCopied(true)}
                    className="cursor-pointer rounded-xl border border-solid border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0b1630] transition hover:border-[#0b1630]"
                  >
                    {copied ? "✓ Estimate noted for demo" : "Save estimate"}
                  </button>
                </div>
                <p className="m-0! mt-3! text-right text-[10px] text-slate-400!">Sample estimate for illustration</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MANUAL WORK COSTING — WHITE */}
      <section ref={cost.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(cost.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              What is manual work <Accent>costing you?</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">
              Tick the handoffs your team still tracks by hand to see a rough monthly impact.
            </p>
          </div>

          <div
            style={{ transitionDelay: "0.12s" }}
            className={`mt-9 grid gap-6 rounded-3xl border border-solid border-slate-200 bg-[#f4f5f8] p-5 md:grid-cols-[1.2fr_0.8fr] md:p-8 ${rise(cost.seen)}`}
          >
            <div className="min-w-0">
              <b className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Step 1 · What is still manual today?
              </b>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {manualChecks.map((item) => {
                  const checked = activeChecks.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleCheck(item)}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border border-solid px-3.5 py-3 text-left text-xs font-semibold transition duration-200 ${
                        checked
                          ? "border-[#0b1630] bg-white text-[#0b1630]"
                          : "border-slate-200 bg-white/70 text-slate-500"
                      }`}
                    >
                      <span
                        className={`grid size-5 shrink-0 place-items-center rounded ${
                          checked ? "bg-[#e30613] text-white" : "bg-slate-200"
                        }`}
                      >
                        {checked && <Check size={12} />}
                      </span>
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-solid border-slate-200 bg-white p-6">
              <div>
                <b className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Step 2 · Weekly rework hours
                </b>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <input
                    type="range"
                    min={4}
                    max={60}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    aria-label="Weekly rework hours"
                    className="w-full min-w-0 accent-[#e30613]"
                  />
                  <span className="shrink-0 text-sm font-bold text-[#0b1630]">{hoursPerWeek}h/wk</span>
                </div>

                <div className="mt-6 rounded-xl bg-[#f4f5f8] p-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#e30613]">
                    <Clock size={12} /> Rough monthly leakage
                  </span>
                  <b className="mt-1 block font-hand text-4xl font-bold text-[#0b1630]">{inr(estimatedManualLoss)}</b>
                </div>
              </div>

              <a
                href="#dealer-quote"
                className="mt-5 box-border inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b1630] px-4 py-3 text-xs font-bold text-white! no-underline transition hover:bg-[#e30613]"
              >
                Get a quote for my team <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EVERY SETUP INCLUDES — GRAY */}
      <section ref={incl.ref} className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className="mx-auto max-w-5xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(incl.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Every setup <Accent>includes.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">No hidden extras. These come with every plan.</p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {includedItems.map(([Icon, title, copy], i) => (
              <div
                key={title}
                style={{ transitionDelay: `${0.08 + i * 0.07}s` }}
                className={`rounded-2xl border border-solid border-slate-200 bg-white p-4 sm:p-5 ${rise(incl.seen)}`}
              >
                <span className="grid size-10 place-items-center rounded-xl bg-[#f4f5f8] text-[#0b1630]">
                  <Icon size={19} />
                </span>
                <b className="mt-3 block font-hand text-lg font-bold sm:text-xl">{title}</b>
                <span className="mt-1 block text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">{copy}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPARE — WHITE */}
      <section ref={cmp.ref} className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(cmp.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Which plan is <Accent>right for you?</Accent>
            </h2>
          </div>

          <div
            style={{ transitionDelay: "0.12s" }}
            className={`mt-9 overflow-hidden rounded-3xl border border-solid border-slate-200 ${rise(cmp.seen)}`}
          >
            <div className="grid grid-cols-[1fr_1fr_1fr] bg-[#f4f5f8] text-xs font-bold sm:text-sm">
              <span className="px-3 py-4 text-slate-500 sm:px-5" />
              <span className="px-3 py-4 font-hand text-lg text-[#0b1630] sm:px-5 sm:text-xl">AutoBook ERP</span>
              <span className="px-3 py-4 font-hand text-lg text-[#0b1630] sm:px-5 sm:text-xl">Selected modules</span>
            </div>
            {compareRows.map(([label, a, b]) => (
              <div
                key={label}
                className="grid grid-cols-[1fr_1fr_1fr] items-center border-0 border-t border-solid border-slate-200 text-xs sm:text-sm"
              >
                <span className="px-3 py-3.5 font-bold text-slate-500 sm:px-5">{label}</span>
                <span className="px-3 py-3.5 font-semibold sm:px-5">{a}</span>
                <span className="px-3 py-3.5 font-semibold sm:px-5">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. START WITH ONE — GRAY */}
      <section ref={mods.ref} className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className="mx-auto max-w-6xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(mods.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Start with one, <Accent>add the rest later.</Accent>
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {moduleLinks.map((m, idx) => (
              <div key={m.route} style={{ transitionDelay: `${0.08 + idx * 0.06}s` }} className={rise(mods.seen)}>
                <AppLink
                  route={m.route}
                  className="group box-border flex h-full flex-col gap-2 rounded-2xl border border-solid border-slate-200 bg-white p-4 text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-lg sm:p-5"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid size-7 place-items-center rounded-full bg-[#0b1630] text-[11px] font-bold text-white transition duration-200 group-hover:bg-[#e30613]">
                      {idx + 1}
                    </span>
                    <ArrowRight
                      size={14}
                      className="text-slate-400 transition duration-200 group-hover:translate-x-1 group-hover:text-[#e30613]"
                    />
                  </span>
                  <b className="font-hand text-lg font-bold sm:text-2xl">{m.label}</b>
                  <span className="text-xs leading-5 text-slate-600">Modular rollout with a full audit trail.</span>
                </AppLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DEALER QUOTE — WHITE */}
      <section ref={quote.ref} id="dealer-quote" className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className={`mx-auto max-w-2xl text-center ${rise(quote.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Request a <Accent>written quote.</Accent>
            </h2>
            <p className="m-0! mt-3! text-base text-slate-600!">
              Share your branch count and contact details to get a GST-ready proposal.
            </p>
          </div>

          <form
            onSubmit={handleQuoteSubmit}
            style={{ transitionDelay: "0.12s" }}
            className={`mt-9 grid gap-4 rounded-3xl border border-solid border-slate-200 bg-[#f4f5f8] p-6 sm:grid-cols-2 md:p-8 ${rise(quote.seen)}`}
          >
            <div className="grid gap-1.5">
              <label htmlFor="quote-dealer-name" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1630]">
                <Building2 size={14} className="text-[#e30613]" />
                Dealership name
              </label>
              <input
                id="quote-dealer-name"
                type="text"
                required
                placeholder="Dealership name"
                value={dealerName}
                onChange={(e) => setDealerName(e.target.value)}
                className={fieldClass}
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="quote-city" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1630]">
                <MapPin size={14} className="text-[#e30613]" />
                City
              </label>
              <input
                id="quote-city"
                type="text"
                required
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={fieldClass}
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="quote-phone" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1630]">
                <Phone size={14} className="text-[#e30613]" />
                Phone number
              </label>
              <input
                id="quote-phone"
                type="tel"
                required
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={fieldClass}
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="quote-email" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1630]">
                <Mail size={14} className="text-[#e30613]" />
                Work email
              </label>
              <input
                id="quote-email"
                type="email"
                required
                placeholder="Work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={fieldClass}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <span className="inline-flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck size={16} className="text-[#e30613]" />
                Includes {branches} {branches === 1 ? "branch" : "branches"}, {users} seats &amp; {inr(grandTotal)}/mo est.
              </span>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#e30613] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#c80510]"
              >
                <Sparkles size={15} />
                {submitted ? "Quote request sent" : "Get quote"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 8. FAQ — GRAY */}
      <section ref={faqSec.ref} className={`${GRAY} px-4 py-14 md:py-20`}>
        <div className="mx-auto max-w-3xl">
          <div className={`text-center ${rise(faqSec.seen)}`}>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Common <Accent>questions.</Accent>
            </h2>
          </div>

          <div className="mt-9 grid gap-3">
            {faqs.map(([q, a], idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={q}
                  className="overflow-hidden rounded-2xl border border-solid border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent px-5 py-4 text-left text-sm font-bold text-[#0b1630]"
                  >
                    <span>{q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-0 border-t border-solid border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">
                      {a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}