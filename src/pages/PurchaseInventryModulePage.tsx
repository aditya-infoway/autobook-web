import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  House,
  LayoutGrid,
  Package,
  Boxes,
  IndianRupee,
  BarChart3,
  ClipboardList,
  BadgeCheck,
  ShoppingCart,
  Truck,
  Warehouse,
  BellRing,
  FileText,
  ShieldCheck,
  Users,
  ReceiptText,
  Wrench,
  Clock,
  CarFront,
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
  "Vehicle and spare parts stock in one place",
  "Purchases approved before money is spent",
  "Stock value always visible to leadership",
];

const stockBars = [
  ["Vehicles", "h-3/4"],
  ["Spares", "h-full"],
  ["Accessories", "h-2/5"],
  ["Lubricants", "h-3/5"],
] as const;

const requestStats = [
  ["Total requests", "64", "border-t-slate-400"],
  ["Pending approval", "7", "border-t-amber-500"],
  ["Approved", "51", "border-t-emerald-500"],
  ["Rejected", "4", "border-t-red-500"],
] as const;

const requestRows = [
  ["PR-1042", "02 Dec", "Sales", "Showroom furniture", "₹ 1,08,000", "Pending", "bg-amber-50 text-amber-700"],
  ["PR-1041", "02 Dec", "Service", "Workshop tools", "₹ 38,450", "Approved", "bg-emerald-50 text-emerald-700"],
  ["PR-1040", "01 Dec", "Spares", "Brake pads (bulk)", "₹ 62,300", "Approved", "bg-emerald-50 text-emerald-700"],
  ["PR-1039", "01 Dec", "Accounts", "Stationery", "₹ 4,200", "Approved", "bg-emerald-50 text-emerald-700"],
  ["PR-1038", "30 Nov", "Service", "Diagnostic scanner", "₹ 95,000", "Rejected", "bg-red-50 text-red-700"],
] as const;

const flow = [
  [ClipboardList, "Request raised", "A team member asks for what is needed, with the quantity and the reason."],
  [BadgeCheck, "Request approved", "The right approver checks the request and approves it with a remark."],
  [ShoppingCart, "Order placed", "The approved request becomes an order. Pick the vendor and place it."],
  [Truck, "Goods received", "Check what arrived against what was ordered, with nothing missed."],
  [Warehouse, "Stock updated", "Stock and its value update, so every team sees the same numbers."],
] as const;

const quotes = [
  ["Shree Traders", "₹ 1,08,000", "Preferred"],
  ["Mehta Supplies", "₹ 1,12,500", ""],
  ["Jain Office World", "₹ 1,15,900", ""],
] as const;

const approvalPoints = [
  [FileText, "Quotations together", "The approver sees every quotation attached to the request."],
  [BadgeCheck, "Preferred quote", "Mark one quotation as preferred before approving."],
  [IndianRupee, "Monthly limits", "Set a monthly limit for each category. Bigger requests need special approval."],
  [ClipboardList, "Remark on record", "The approver approves with a remark, or rejects the request."],
] as const;

const features = [
  [Package, "Vehicle inventory", "See every vehicle you hold, with its status and age, in one live list."],
  [Boxes, "Spare parts stock", "Keep spare parts stock accurate across counters and branches."],
  [IndianRupee, "Stock valuation", "Understand the value of your stock in real time, not at month end."],
  [ClipboardList, "Item master", "Define each item once, with its code and rate, and reuse it in every request."],
  [BadgeCheck, "Purchase approvals", "Approvers by department keep spending under control."],
  [BarChart3, "Stock reports", "Clear reports on stock, movement and purchases for faster decisions."],
] as const;

const relatedModules = [
  [Users, "Sales & CRM", "Enquiries, quotations and bookings.", "mod-sales-crm"],
  [ReceiptText, "Finance & Banking", "GST billing, invoices and live reports.", "mod-finance-banking"],
  [Wrench, "Service & Workshop", "Job cards, technicians and parts.", "mod-service-workshop"],
  [CarFront, "Vehicle & Gate", "Every vehicle visible, start to finish.", "mod-vehicle-gate"],
  [Clock, "HR & Payroll", "Attendance, salaries and incentives.", "mod-hr-payroll"],
  [ShieldCheck, "Role-based access", "The right people see the right data.", "contact"],
] as const;

/* ---------- the page ---------- */

export function PurchaseInventoryModulePage() {
  const intro = useSeen();
  const board = useSeen();
  const steps = useSeen();
  const quote = useSeen();
  const feat = useSeen();
  const more = useSeen();
  const [approved, setApproved] = useState(false);

  return (
    <>
      {/* breadcrumb: a gray bar under the header, with icons */}
      <nav aria-label="Breadcrumb" className="border-0 border-b border-solid border-slate-200 bg-slate-100 px-4 py-2">
        <ol className="m-0 mx-auto flex max-w-6xl list-none flex-nowrap items-center gap-0 p-0 sm:gap-1">
          <li>
            <AppLink route="home" className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-1 py-1 text-xs font-bold sm:gap-2 sm:px-2 sm:text-sm text-[#101d3d] no-underline transition hover:bg-slate-200">
              <span className="grid size-7 place-items-center rounded-full bg-[#003399] sm:size-8 text-white"><House size={16} /></span>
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
            <Package size={16} />
            Purchase &amp; Inventory
          </li>
        </ol>
      </nav>

      {/* 1. see it in action (white) */}
      <section ref={intro.ref} className="relative overflow-hidden bg-white px-4 py-16 text-center md:py-24">
        <div className={`mx-auto max-w-3xl ${reveal(intro.seen)}`}>
          <h1 className="m-0! font-hand text-4xl! leading-tight! text-[#101d3d]! md:text-6xl!">
            See Purchase &amp; Inventory <Mark seen={intro.seen}>in action</Mark>
          </h1>
          <p className="m-0! mx-auto! mt-5! max-w-xl text-base leading-7 text-slate-600!">
            Manage vehicle and spare inventory and stock valuation with real-time control.
          </p>
        </div>

        <div style={{ transitionDelay: "0.3s" }} className={`relative mx-auto mt-12 grid max-w-5xl items-center gap-10 overflow-hidden rounded-3xl bg-[#0b1630] p-6 text-left md:grid-cols-2 md:p-12 ${reveal(intro.seen)}`}>
          <div className="absolute -right-16 -top-16 size-72 animate-pulse rounded-full bg-[#e30613]/30 blur-3xl motion-reduce:animate-none" />
          <div className="absolute -bottom-20 -left-16 size-72 animate-pulse rounded-full bg-[#2563eb]/30 blur-3xl motion-reduce:animate-none" />

          <div className="relative">
            <span className="inline-block rounded-full bg-[#e30613] px-3 py-1 text-[11px] font-bold tracking-widest text-white">FOR DEALERSHIPS</span>
            <h2 className="m-0! mt-4! font-hand text-3xl! leading-tight! text-white! md:text-5xl!">Know what you hold. Buy only what you need.</h2>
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

          {/* laptop with a stock dashboard */}
          <div className="relative mx-auto w-full max-w-sm py-6">
            <div className="rounded-t-2xl border-[6px] border-b-0 border-solid border-slate-300 bg-white p-3 shadow-2xl">
              <div className="flex items-center justify-between">
                <b className="text-[11px] text-[#101d3d]">Stock overview</b>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700">Live</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[["Vehicles", "42"], ["Spare items", "1,860"], ["Stock value", "₹ 4.2 Cr"]].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-slate-50 p-2">
                    <span className="block text-[9px] text-slate-500">{label}</span>
                    <b className="text-[11px] text-[#101d3d]">{value}</b>
                  </div>
                ))}
              </div>
              {/* bars grow when the section is seen */}
              <div className="mt-3 flex h-24 items-end gap-3 rounded-lg bg-slate-50 px-3 pb-2">
                {stockBars.map(([name, height], i) => (
                  <div key={name} className="flex h-full flex-1 flex-col justify-end">
                    <div
                      style={{ transitionDelay: `${0.7 + i * 0.15}s` }}
                      className={`w-full origin-bottom rounded-t-md bg-gradient-to-t from-[#e30613] to-[#ff6a73] transition-transform duration-1000 ease-out ${height} ${intro.seen ? "scale-y-100" : "scale-y-0"}`}
                    />
                    <span className="mt-1 truncate text-center text-[8px] text-slate-500">{name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-2xl bg-slate-300" />

            {/* floating notes */}
            <span className="absolute -top-1 left-0 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <BellRing size={13} className="text-[#e30613]" /> Low stock alert
            </span>
            <span style={{ animationDelay: "0.4s" }} className="absolute right-0 top-1/2 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <BadgeCheck size={13} className="text-emerald-600" /> Purchase approved
            </span>
            <span style={{ animationDelay: "0.8s" }} className="absolute bottom-0 left-0 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <Warehouse size={13} className="text-[#e30613]" /> Stock updated
            </span>
          </div>
        </div>
      </section>

      {/* 2. purchase requests board (navy, curved top) */}
      <section ref={board.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark center seen={board.seen} eyebrow="ONE LIST" text="Every purchase request," mark="one place." />

          <div className="mt-10 overflow-x-auto rounded-3xl bg-white p-4 shadow-2xl md:p-6">
            <div className="min-w-[760px]">
              <div className="flex items-center justify-between">
                <b className="text-sm text-[#101d3d]">Purchase &amp; Inventory · Purchase requests</b>
                <span className="rounded-lg bg-[#e30613] px-3 py-1.5 text-[11px] font-bold text-white">+ New request</span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-3">
                {requestStats.map(([label, value, border], i) => (
                  <div
                    key={label}
                    style={{ transitionDelay: `${0.3 + i * 0.15}s` }}
                    className={`rounded-xl border border-t-4 border-solid border-slate-200 bg-slate-50 p-3 transition duration-700 ${border} ${board.seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                  >
                    <span className="block text-[11px] text-slate-500">{label}</span>
                    <b className="text-xl text-[#101d3d]">{value}</b>
                  </div>
                ))}
              </div>

              <table className="mt-4 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="text-[10px] tracking-wider text-slate-400">
                    {["REQUEST", "DATE", "DEPARTMENT", "ITEM", "AMOUNT", "STATUS"].map((head) => (
                      <th key={head} className="border-0 border-b border-solid border-slate-200 px-2 py-2 font-bold">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {requestRows.map(([no, date, dept, item, amount, status, chip], i) => (
                    <tr
                      key={no}
                      style={{ transitionDelay: `${0.7 + i * 0.12}s` }}
                      className={`text-[#101d3d] transition duration-700 ${board.seen ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}
                    >
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5 font-bold text-[#e30613]">{no}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{date}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{dept}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{item}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{amount}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${chip}`}>{status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data</p>
        </div>
      </section>

      {/* 3. from request to stock room (white) */}
      <section ref={steps.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl text-center">
          <Title center seen={steps.seen} eyebrow="THE PURCHASE PATH" text="From request to the" mark="stock room." />
          <p className={`m-0! mx-auto! mt-5! max-w-2xl text-base leading-7 text-slate-600! ${reveal(steps.seen)}`}>
            Every purchase follows the same path, with the right approver at each step.
          </p>

          <div className="relative mt-14">
            {/* dotted line with a moving red dot (desktop only) */}
            <svg aria-hidden="true" className="absolute left-0 top-8 hidden h-4 w-full overflow-visible lg:block">
              <line x1="10%" y1="8" x2="90%" y2="8" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 12" />
              <circle cy="8" r="7" fill="#e30613">
                <animate attributeName="cx" values="10%;90%" dur="5s" repeatCount="indefinite" />
              </circle>
            </svg>

            <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {flow.map(([Icon, name, copy], i) => (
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

      {/* 4. pick the best quote (navy, curved top) */}
      <section ref={quote.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Title dark seen={quote.seen} eyebrow="APPROVAL" text="Pick the" mark="best quote." />
            <ul className="m-0 mt-8 grid list-none gap-3 p-0">
              {approvalPoints.map(([Icon, name, copy], i) => (
                <li key={name} style={{ transitionDelay: `${0.3 + i * 0.15}s` }} className={reveal(quote.seen)}>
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

          <div style={{ transitionDelay: "0.4s" }} className={reveal(quote.seen)}>
            <div className="rounded-3xl bg-white p-5 shadow-2xl md:p-6">
              <div className="flex items-center justify-between gap-2">
                <b className="text-sm text-[#101d3d]">Purchase approval · PR-1042</b>
                <span className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors duration-500 ${approved ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{approved ? "Approved" : "Pending"}</span>
              </div>
              <div className="mt-4 grid gap-2">
                {quotes.map(([vendor, amount, tag]) => (
                  <div key={vendor} className={`flex items-center gap-3 rounded-xl border border-solid px-3 py-3 text-xs text-[#101d3d] ${tag ? "border-[#e30613] bg-red-50" : "border-slate-200 bg-slate-50"}`}>
                    <b>{vendor}</b>
                    {tag && <span className="rounded-full bg-[#e30613] px-2 py-0.5 text-[10px] font-bold text-white">{tag}</span>}
                    <span className="ml-auto font-bold">{amount}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-lg border border-solid border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">Remark: lowest price, go with Shree Traders.</div>
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => setApproved(false)} className="flex-1 cursor-pointer rounded-lg border border-solid border-slate-300 bg-white py-2.5 text-xs font-bold text-[#101d3d]">Reset</button>
                <button type="button" onClick={() => setApproved(true)} className="flex-1 cursor-pointer rounded-lg border-0 bg-[#e30613] py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5">Approve</button>
              </div>
              {approved && (
                <div className="mt-3 flex animate-rise items-center gap-2 rounded-lg border border-solid border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-700">
                  <Check size={14} /> Approved. The order can now be placed.
                </div>
              )}
            </div>
            <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data. Try the Approve button.</p>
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
            <b className="font-hand text-xl text-white">Everything you need to control stock and spending.</b>
            <AppLink route="contact" className="text-sm font-bold text-[#ffd65a]! no-underline">Book a demo →</AppLink>
          </div>
        </div>
      </section>

      {/* 6. one need, one module + brands (light blue-white) */}
      <section ref={more.ref} className="bg-[#f4f7fc] px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Title seen={more.seen} eyebrow="MORE MODULES" text="One need," mark="one module." />
              <p className={`m-0! mt-4! text-base text-slate-600! ${reveal(more.seen)}`}>Add more when you are ready. They all share the same data.</p>
            </div>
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
          
        </div>
      </section>
    </>
  );
}