import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  House,
  LayoutGrid,
  Users,
  UserPlus,
  Fingerprint,
  CalendarDays,
  Wallet,
  Award,
  FileText,
  Package,
  ReceiptText,
  Wrench,
  CarFront,
  ShieldCheck,
  X,
  Minus,
  Plus,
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
  "Employee records, attendance and leave in one place",
  "Salaries calculated from attendance, with incentives added",
  "Payslips ready on time, without spreadsheets",
];

const attendanceStats = [
  ["Present", "42", "border-t-emerald-500"],
  ["Late", "3", "border-t-amber-500"],
  ["On leave", "4", "border-t-[#003399]"],
  ["Absent", "1", "border-t-[#e30613]"],
] as const;

const attendanceRows = [
  ["Rahul Sharma", "Sales", "09:02", "18:10", "Present", "bg-emerald-50 text-emerald-700"],
  ["Neha Patel", "Accounts", "09:41", "18:05", "Late", "bg-amber-50 text-amber-700"],
  ["Ramesh Yadav", "Service", "08:55", "17:58", "Present", "bg-emerald-50 text-emerald-700"],
  ["Pooja Desai", "Front desk", "-", "-", "On leave", "bg-blue-50 text-blue-700"],
  ["Kiran Shah", "Sales", "-", "-", "Absent", "bg-red-50 text-red-700"],
] as const;

const journey = [
  [UserPlus, "Joining", "Add the employee once, with role, department and salary details."],
  [Fingerprint, "Daily attendance", "Attendance is marked every day and late marks are visible at a glance."],
  [CalendarDays, "Leave and approvals", "Employees ask for leave and managers approve it in one place."],
  [Wallet, "Payroll run", "Salary is calculated from attendance, with incentives and deductions."],
  [FileText, "Payslip", "Every employee gets a clear payslip at the end of the month."],
] as const;

const jobPoints = [
  [Fingerprint, "Attendance-based pay", "Days present flow straight into the salary calculation."],
  [Award, "Incentives included", "Add sales incentives to the salary without a separate sheet."],
  [CalendarDays, "Leave on record", "Approved leave is counted correctly in the month's payroll."],
  [FileText, "Payslips for all", "Each employee gets a payslip they can understand."],
] as const;

const features = [
  [Users, "Employee records", "Keep every employee's details and documents in one place."],
  [Fingerprint, "Attendance", "Mark and track daily attendance for the whole team."],
  [CalendarDays, "Leave management", "Apply, approve and track leave without paper forms."],
  [Wallet, "Payroll", "Calculate monthly salaries from attendance and rules you set."],
  [Award, "Incentives", "Add incentives for the sales and service teams to payroll."],
  [FileText, "Payslips", "Generate payslips for everyone at the end of the month."],
] as const;

const oldWay = [
  "Attendance in registers and salary in separate sheets",
  "Leave and incentives are worked out by hand every month",
  "Payslips are late and employees keep asking questions",
];

const newWay = [
  "Attendance, leave and salary stay connected in one system",
  "Incentives and deductions are added in the same payroll run",
  "Payslips are ready on time, with every number explained",
];

const relatedModules = [
  [Users, "Sales & CRM", "Enquiries, quotations and bookings.", "mod-sales-crm"],
  [Package, "Purchase & Inventory", "Stock, purchase requests and approvals.", "mod-purchase-inventory"],
  [ReceiptText, "Finance & Banking", "GST billing, invoices and live reports.", "mod-finance-banking"],
  [Wrench, "Service & Workshop", "Job cards, technicians and parts.", "mod-service-workshop"],
  [CarFront, "Vehicle & Gate", "Every vehicle visible, start to finish.", "mod-vehicle-gate"],
  [ShieldCheck, "Role-based access", "The right people see the right data.", "contact"],
] as const;

const rupee = (n: number) => "₹ " + n.toLocaleString("en-IN");

/* ---------- an employee ID card with a calendar that lights up, drawn with SVG ---------- */

function IdCardVisual() {
  const dots = Array.from({ length: 21 }, (_, i) => i);
  return (
    <svg viewBox="0 0 340 200" role="img" aria-label="An employee card with an attendance calendar" className="h-auto w-full">
      <g className="animate-bob motion-reduce:animate-none">
        <rect x="20" y="20" width="160" height="160" rx="16" fill="#ffffff" />
        <rect x="20" y="20" width="160" height="34" rx="16" fill="#e30613" />
        <rect x="20" y="40" width="160" height="14" fill="#e30613" />
        <text x="36" y="43" fontSize="12" fontWeight="700" fill="#ffffff">AutoBook</text>
        <circle cx="70" cy="95" r="24" fill="#dbeafe" />
        <circle cx="70" cy="88" r="9" fill="#003399" />
        <path d="M52 112 Q70 96 88 112 L88 118 L52 118 Z" fill="#003399" />
        <rect x="104" y="80" width="62" height="8" rx="4" fill="#101d3d" />
        <rect x="104" y="96" width="44" height="6" rx="3" fill="#94a3b8" />
        <rect x="36" y="140" width="128" height="6" rx="3" fill="#e2e8f0" />
        <rect x="36" y="154" width="90" height="6" rx="3" fill="#e2e8f0" />
      </g>

      {/* attendance calendar: dots light up one after another */}
      <rect x="196" y="36" width="130" height="118" rx="14" fill="#1e2b52" />
      <text x="210" y="58" fontSize="10" fontWeight="700" fill="#ffd65a">THIS MONTH</text>
      {dots.map((i) => (
        <circle key={i} cx={212 + (i % 7) * 16} cy={78 + Math.floor(i / 7) * 22} r="5" fill={i === 5 || i === 12 ? "#e30613" : "#34d399"}>
          <animate attributeName="opacity" values="0.15;1;1;0.15" keyTimes="0;0.2;0.8;1" dur="4s" begin={`${i * 0.15}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <text x="210" y="148" fontSize="9" fill="#cbd5e1">Present days counted for pay</text>
    </svg>
  );
}

/* ---------- the page ---------- */

export function HrPayrollModulePage() {
  const intro = useSeen();
  const board = useSeen();
  const steps = useSeen();
  const job = useSeen();
  const feat = useSeen();
  const compare = useSeen();
  const more = useSeen();

  // payroll mock: days present changes the salary
  const WORKING_DAYS = 26;
  const BASIC = 30000;
  const INCENTIVE = 4500;
  const DEDUCTIONS = 1200;
  const [days, setDays] = useState(24);
  const earned = Math.round((BASIC * days) / WORKING_DAYS);
  const net = earned + INCENTIVE - DEDUCTIONS;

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
            Hr &amp; Payroll
          </li>
        </ol>
      </nav>
      {/* 1. hero: image first, right under the header (white) */}
      <section ref={intro.ref} className="relative overflow-hidden bg-white px-4 py-16 text-center md:py-24">
        <div className={`mx-auto max-w-3xl ${reveal(intro.seen)}`}>
          <h1 className="m-0! font-hand text-4xl! leading-tight! text-[#101d3d]! md:text-6xl!">
            See HR &amp; Payroll <Mark seen={intro.seen}>in action</Mark>
          </h1>
          <p className="m-0! mx-auto! mt-5! max-w-xl text-base leading-7 text-slate-600!">
            Keep attendance, leave and salaries in order, without the monthly spreadsheet rush.
          </p>
        </div>

        <div style={{ transitionDelay: "0.3s" }} className={`relative mx-auto mt-12 grid max-w-5xl items-center gap-10 overflow-hidden rounded-3xl bg-[#0b1630] p-6 text-left md:grid-cols-2 md:p-12 ${reveal(intro.seen)}`}>
          <div className="absolute -right-16 -top-16 size-72 animate-pulse rounded-full bg-[#e30613]/30 blur-3xl motion-reduce:animate-none" />
          <div className="absolute -bottom-20 -left-16 size-72 animate-pulse rounded-full bg-[#2563eb]/30 blur-3xl motion-reduce:animate-none" />

          <div className="relative order-2 md:order-1">
            <span className="inline-block rounded-full bg-[#e30613] px-3 py-1 text-[11px] font-bold tracking-widest text-white">FOR DEALERSHIP TEAMS</span>
            <h2 className="m-0! mt-4! font-hand text-3xl! leading-tight! text-white! md:text-5xl!">Your people, from joining to payslip.</h2>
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
              <IdCardVisual />
            </div>
            <span className="absolute -top-1 left-0 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <Fingerprint size={13} className="text-[#e30613]" /> Attendance marked
            </span>
            <span style={{ animationDelay: "0.5s" }} className="absolute bottom-2 right-0 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <Wallet size={13} className="text-amber-600" /> Payroll ready
            </span>
            <span style={{ animationDelay: "1s" }} className="absolute bottom-0 left-4 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <FileText size={13} className="text-emerald-600" /> Payslip sent
            </span>
          </div>
        </div>
      </section>

      {/* 2. attendance board (navy, curved top) */}
      <section ref={board.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark center seen={board.seen} eyebrow="THE TEAM TODAY" text="Every employee," mark="one place." />

          <div className="mt-10 overflow-x-auto rounded-3xl bg-white p-4 shadow-2xl md:p-6">
            <div className="min-w-[720px]">
              <div className="flex items-center justify-between">
                <b className="flex items-center gap-2 text-sm text-[#101d3d]"><Users size={16} className="text-[#003399]" /> HR &amp; Payroll · Attendance</b>
                <span className="rounded-lg bg-[#e30613] px-3 py-1.5 text-[11px] font-bold text-white">+ Add employee</span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-3">
                {attendanceStats.map(([label, value, border], i) => (
                  <div key={label} style={{ transitionDelay: `${0.3 + i * 0.15}s` }} className={`rounded-xl border border-t-4 border-solid border-slate-200 bg-slate-50 p-3 transition duration-700 ${border} ${board.seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                    <span className="block text-[11px] text-slate-500">{label}</span>
                    <b className="text-xl text-[#101d3d]">{value}</b>
                  </div>
                ))}
              </div>

              <table className="mt-4 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="text-[10px] tracking-wider text-slate-400">
                    {["EMPLOYEE", "DEPARTMENT", "IN", "OUT", "STATUS"].map((head) => (
                      <th key={head} className="border-0 border-b border-solid border-slate-200 px-2 py-2 font-bold">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {attendanceRows.map(([name, dept, inT, outT, status, chip], i) => (
                    <tr key={name} style={{ transitionDelay: `${0.7 + i * 0.12}s` }} className={`text-[#101d3d] transition duration-700 ${board.seen ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5 font-bold">{name}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{dept}</td>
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
          <Title center seen={steps.seen} eyebrow="THE PEOPLE PATH" text="From joining to" mark="payslip." />
          <p className={`m-0! mx-auto! mt-5! max-w-2xl text-base leading-7 text-slate-600! ${reveal(steps.seen)}`}>
            Every employee follows the same path, and nothing is left to memory.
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

      {/* 4. payroll (navy, curved top) */}
      <section ref={job.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Title dark seen={job.seen} eyebrow="PAYROLL" text="Salary from attendance," mark="in seconds." />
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
                <b className="text-sm text-[#101d3d]">Payslip · Rahul Sharma</b>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">Sales</span>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3">
                <span className="text-xs text-slate-500">Days present<b className="mt-0.5 block text-lg text-[#101d3d]">{days} of {WORKING_DAYS}</b></span>
                <div className="flex gap-2">
                  <button type="button" aria-label="One day less" disabled={days <= 0} onClick={() => setDays((d: number) => Math.max(0, d - 1))} className="grid size-9 cursor-pointer place-items-center rounded-lg border border-solid border-slate-300 bg-white text-[#101d3d] disabled:cursor-not-allowed disabled:opacity-40"><Minus size={16} /></button>
                  <button type="button" aria-label="One day more" disabled={days >= WORKING_DAYS} onClick={() => setDays((d: number) => Math.min(WORKING_DAYS, d + 1))} className="grid size-9 cursor-pointer place-items-center rounded-lg border-0 bg-[#e30613] text-white disabled:cursor-not-allowed disabled:opacity-40"><Plus size={16} /></button>
                </div>
              </div>

              <div className="mt-4 grid gap-2 text-xs text-[#101d3d]">
                {[["Basic (for days present)", rupee(earned)], ["Sales incentive", rupee(INCENTIVE)], ["Deductions", "- " + rupee(DEDUCTIONS)]].map(([item, price]) => (
                  <div key={item} className="flex justify-between rounded-lg border border-solid border-slate-200 bg-slate-50 px-3 py-2.5"><span>{item}</span><b>{price}</b></div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#101d3d] px-4 py-3">
                <span className="text-xs text-slate-300">Net salary</span>
                <b className="text-xl text-[#ffd65a]">{rupee(net)}</b>
              </div>
            </div>
            <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data. Change the days present.</p>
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
            <b className="font-hand text-xl text-white">Less spreadsheet work. More time for your people.</b>
            <AppLink route="contact" className="text-sm font-bold text-[#ffd65a]! no-underline">Book a demo →</AppLink>
          </div>
        </div>
      </section>

      {/* 6. paper vs AutoBook (navy, curved top) */}
      <section ref={compare.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-5xl">
          <Title dark center seen={compare.seen} eyebrow="TODAY VS AUTOBOOK" text="Fewer sheets," mark="fewer errors." />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div style={{ transitionDelay: "0.2s" }} className={reveal(compare.seen)}>
              <div className="box-border h-full rounded-3xl border border-dashed border-white/30 bg-white/5 p-6">
                <span className="text-[11px] font-bold tracking-widest text-slate-400">TODAY</span>
                <h3 className="m-0! mt-2! font-hand text-2xl! text-white!">Registers and sheets</h3>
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
                <h3 className="m-0! mt-2! font-hand text-2xl! text-[#101d3d]!">One connected system</h3>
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

          
        </div>
      </section>
    </>
  );
}