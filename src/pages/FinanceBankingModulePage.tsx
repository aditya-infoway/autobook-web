import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  House,
  LayoutGrid,
  Landmark,
  Smartphone,
  KeyRound,
  RefreshCw,
  MessageCircle,
  FileText,
  UserCheck,
  BadgeCheck,
  X,
  Package,
  Users,
  Wrench,
  Clock,
  CarFront,
  ShieldCheck,
  Link2,
  Wallet,
  Paperclip,
} from "lucide-react";
import { AppLink } from "../components/Link";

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
  "Pay vendors and customers straight from your ERP",
  "Approve payments on mobile, with the bills attached",
  "UTR comes back and the voucher is posted on its own",
];

const accountStats = [
  ["HD current a/c", "₹ 48,62,300", "border-t-[#003399]"],
  ["Collection a/c", "₹ 6,94,120", "border-t-emerald-500"],
  ["Paid today", "₹ 3,18,500", "border-t-amber-500"],
  ["Awaiting approval", "6", "border-t-[#e30613]"],
] as const;

const paymentRows = [
  ["PV-4012", "Vendor payment", "Jaipur Print House", "₹ 68,500", "Invoice", "3 of 3", "Paid", "bg-emerald-50 text-emerald-700"],
  ["PV-4015", "Customer refund", "S. Khan", "₹ 21,000", "Cancelled cheque", "2 of 3", "Pending", "bg-amber-50 text-amber-700"],
  ["PV-4017", "Self bank transfer", "Branch a/c", "₹ 5,00,000", "Memo", "1 of 3", "Pending", "bg-amber-50 text-amber-700"],
  ["PV-4018", "Insurer payment", "Insurance company", "₹ 12,40,000", "Invoice", "3 of 3", "Approved", "bg-blue-50 text-blue-700"],
  ["PV-4020", "Vendor payment", "Agarwal Decor", "₹ 38,000", "Invoice", "1 of 3", "Cancelled", "bg-red-50 text-red-700"],
] as const;

const flow = [
  [FileText, "Voucher created", "Accounts creates a payment voucher with the bank details and attaches the documents."],
  [UserCheck, "Three approvals", "Approvers 1, 2 and 3 check it on mobile. A rejection at any level cancels the voucher."],
  [KeyRound, "One OTP", "The final payment goes out with a single OTP, even for several payments at once."],
  [RefreshCw, "Auto reconciled", "The UTR is picked up, the voucher is posted and the bank is reconciled on its own."],
  [MessageCircle, "UTR shared", "The vendor or customer gets a message with the UTR once the payment is made."],
] as const;

const oldWay = [
  "Accounts prepares cheques or NEFT forms, then waits for the MD to sign",
  "Approvals go back and forth on mail or on paper",
  "The MD cannot check the bills while signing the payments",
];

const newWay = [
  "3-level approval on mobile, with the bills attached to every voucher",
  "No cheques, and the MD does not need to be there in person",
  "All payments made centrally from HQ, with one OTP",
];

const otpPoints = [
  ["Pay together.", "Pick the fully approved vouchers and release them with a single OTP."],
  ["UTR picked up.", "The UTR comes back on its own and the voucher is posted."],
  ["Reco done.", "Bank reconciliation happens automatically."],
  ["Payees informed.", "Vendors and customers get a WhatsApp or email alert once paid."],
] as const;

const otpVouchers = [
  ["PV-4018", "Insurance company", 1240000, "UTR 4521 8837"],
  ["PV-4021", "Jaipur Print House", 18200, "UTR 4521 8838"],
  ["PV-4022", "R. Mehta (refund)", 11000, "UTR 4521 8839"],
] as const;

const features = [
  [Link2, "Real-time bank link", "Payments go from AutoBook to your bank in real time. No adding beneficiaries by hand on the bank website."],
  [Wallet, "Every kind of payment", "Vendor payments, customer refunds, transfers between your own accounts, corporate credit card and insurer payments."],
  [UserCheck, "3-level mobile approval", "Approvers 1, 2 and 3 approve on mobile. A rejection at any level cancels the voucher with a remark."],
  [Paperclip, "Bills on every voucher", "Attach the invoice, documents or a cancelled cheque, so approvers see what they are paying for."],
] as const;

const relatedModules = [
  [Users, "Sales & CRM", "Enquiries, quotations and bookings.", "mod-sales-crm"],
  [Package, "Purchase & Inventory", "Stock, purchase requests and approvals.", "mod-purchase-inventory"],
  [Wrench, "Service & Workshop", "Job cards, technicians and parts.", "mod-service-workshop"],
  [CarFront, "Vehicle & Gate", "Every vehicle visible, start to finish.", "mod-vehicle-gate"],
  [Clock, "HR & Payroll", "Attendance, salaries and incentives.", "mod-hr-payroll"],
  [ShieldCheck, "Role-based access", "The right people see the right data.", "contact"],
] as const;

const rupee = (n: number) => "₹ " + n.toLocaleString("en-IN");

/* ---------- the page ---------- */

export function FinanceBankingModulePage() {
  const intro = useSeen();
  const board = useSeen();
  const steps = useSeen();
  const compare = useSeen();
  const otp = useSeen();
  const feat = useSeen();
  const more = useSeen();

  // "One OTP" mock: which vouchers are ticked and whether the payment is done
  const [picked, setPicked] = useState<number[]>([0, 1, 2]);
  const [paid, setPaid] = useState(false);
  const total = otpVouchers.reduce((sum, v, i) => (picked.includes(i) ? sum + v[2] : sum), 0);
  const toggle = (i: number) => {
    setPaid(false);
    setPicked((list) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i]));
  };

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
            <Landmark size={16} />
            Finance &amp; Banking
          </li>
        </ol>
      </nav>

      {/* 1. see it in action (white) */}
      <section ref={intro.ref} className="relative overflow-hidden bg-white px-4 py-16 text-center md:py-24">
        <div className={`mx-auto max-w-3xl ${reveal(intro.seen)}`}>
          <h1 className="m-0! font-hand text-4xl! leading-tight! text-[#101d3d]! md:text-6xl!">
            See Finance &amp; Banking <Mark seen={intro.seen}>in action</Mark>
          </h1>
          <p className="m-0! mx-auto! mt-5! max-w-xl text-base leading-7 text-slate-600!">
            Pay from your ERP, approve on mobile, and let the UTR post itself.
          </p>
        </div>

        <div style={{ transitionDelay: "0.3s" }} className={`relative mx-auto mt-12 grid max-w-5xl items-center gap-10 overflow-hidden rounded-3xl bg-[#0b1630] p-6 text-left md:grid-cols-2 md:p-12 ${reveal(intro.seen)}`}>
          <div className="absolute -right-16 -top-16 size-72 animate-pulse rounded-full bg-[#e30613]/30 blur-3xl motion-reduce:animate-none" />
          <div className="absolute -bottom-20 -left-16 size-72 animate-pulse rounded-full bg-[#2563eb]/30 blur-3xl motion-reduce:animate-none" />

          <div className="relative">
            <span className="inline-block rounded-full bg-[#e30613] px-3 py-1 text-[11px] font-bold tracking-widest text-white">BANK CONNECT</span>
            <h2 className="m-0! mt-4! font-hand text-3xl! leading-tight! text-white! md:text-5xl!">No cheque. No signature wait.</h2>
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

          {/* cheque marked "not needed" + payment successful card */}
          <div className="relative mx-auto w-full max-w-sm py-8">
            <div className="relative -rotate-6 rounded-xl border border-solid border-slate-300 bg-slate-100 p-4 shadow-xl">
              <div className="h-2 w-1/2 rounded bg-slate-300" />
              <div className="mt-3 h-2 w-3/4 rounded bg-slate-200" />
              <div className="mt-3 h-2 w-2/3 rounded bg-slate-200" />
              <div className="h-8" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border-2 border-solid border-[#e30613] px-3 py-1 text-lg font-extrabold tracking-wider text-[#e30613]">NOT NEEDED</span>
            </div>

            <div className="relative mt-4 ml-auto w-[88%] animate-bob rounded-2xl bg-white p-4 shadow-2xl motion-reduce:animate-none">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-emerald-500 text-white"><Check size={14} /></span>
                <div>
                  <b className="block text-[11px] text-[#101d3d]">Payment successful</b>
                  <span className="block text-[9px] text-slate-500">Sent from your bank account</span>
                </div>
              </div>
              <b className="mt-2 block text-2xl text-[#101d3d]">₹ 2,48,600</b>
              <span className="mt-1 inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700">UTR posted</span>
            </div>

            <span style={{ animationDelay: "0.5s" }} className="absolute -top-1 right-0 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <Smartphone size={13} className="text-[#e30613]" /> Approved on mobile
            </span>
            <span style={{ animationDelay: "1s" }} className="absolute bottom-0 left-0 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none">
              <MessageCircle size={13} className="text-emerald-600" /> Vendor informed
            </span>
          </div>
        </div>
      </section>

      {/* 2. payments board (navy, curved top) */}
      <section ref={board.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark center seen={board.seen} eyebrow="ONE SCREEN" text="Every payment," mark="one place." />

          <div className="mt-10 overflow-x-auto rounded-3xl bg-white p-4 shadow-2xl md:p-6">
            <div className="min-w-[820px]">
              <div className="flex items-center justify-between">
                <b className="flex items-center gap-2 text-sm text-[#101d3d]"><Landmark size={16} className="text-[#003399]" /> Finance &amp; Banking · Payments</b>
                <span className="rounded-lg bg-[#e30613] px-3 py-1.5 text-[11px] font-bold text-white">+ Payment voucher</span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-3">
                {accountStats.map(([label, value, border], i) => (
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
                    {["VOUCHER", "PAYMENT TYPE", "PAY TO", "AMOUNT", "DOCUMENTS", "APPROVAL", "STATUS"].map((head) => (
                      <th key={head} className="border-0 border-b border-solid border-slate-200 px-2 py-2 font-bold">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paymentRows.map(([no, type, to, amount, doc, approval, status, chip], i) => (
                    <tr
                      key={no}
                      style={{ transitionDelay: `${0.7 + i * 0.12}s` }}
                      className={`text-[#101d3d] transition duration-700 ${board.seen ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}
                    >
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5 font-bold text-[#e30613]">{no}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{type}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5 font-bold">{to}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{amount}</td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5"><span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px]">{doc}</span></td>
                      <td className="border-0 border-b border-solid border-slate-100 px-2 py-2.5">{approval}</td>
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

      {/* 3. voucher to UTR (white) */}
      <section ref={steps.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl text-center">
          <Title center seen={steps.seen} eyebrow="THE PAYMENT PATH" text="From voucher to UTR," mark="on record." />
          <p className={`m-0! mx-auto! mt-5! max-w-2xl text-base leading-7 text-slate-600! ${reveal(steps.seen)}`}>
            Every payment follows the same path, from the accounts desk and back into your books.
          </p>

          <div className="relative mt-14">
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

      {/* 4. old way vs new way (navy, curved top) */}
      <section ref={compare.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-5xl">
          <Title dark center seen={compare.seen} eyebrow="TODAY VS AUTOBOOK" text="The old way waits for" mark="a signature." />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div style={{ transitionDelay: "0.2s" }} className={reveal(compare.seen)}>
              <div className="box-border h-full rounded-3xl border border-dashed border-white/30 bg-white/5 p-6">
                <span className="text-[11px] font-bold tracking-widest text-slate-400">TODAY</span>
                <h3 className="m-0! mt-2! font-hand text-2xl! text-white!">Cheques and signatures</h3>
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
                <h3 className="m-0! mt-2! font-hand text-2xl! text-[#101d3d]!">Approved on mobile</h3>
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

      {/* 5. one OTP, many payments (white) */}
      <section ref={otp.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Title seen={otp.seen} eyebrow="FINAL PAYMENT" text="One OTP," mark="many payments." />
            <ul className="m-0 mt-8 grid list-none gap-4 p-0">
              {otpPoints.map(([lead, copy], i) => (
                <li key={lead} style={{ transitionDelay: `${0.3 + i * 0.15}s` }} className={`flex items-start gap-3 ${reveal(otp.seen)}`}>
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#e30613] text-white"><Check size={14} /></span>
                  <span className="text-sm leading-6 text-slate-600"><b className="text-[#101d3d]">{lead}</b> {copy}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ transitionDelay: "0.4s" }} className={reveal(otp.seen)}>
            <div className="rounded-3xl border border-solid border-slate-200 bg-white p-4 shadow-2xl md:p-6">
              <b className="block text-sm text-[#101d3d]">Final payment · HD current a/c</b>
              <div className="mt-4 grid gap-2">
                {otpVouchers.map(([no, to, amount, utr], i) => {
                  const on = picked.includes(i);
                  return (
                    <button
                      key={no}
                      type="button"
                      onClick={() => toggle(i)}
                      aria-pressed={on}
                      className={`box-border flex w-full cursor-pointer items-center gap-3 rounded-xl border border-solid px-3 py-3 text-left text-xs text-[#101d3d] transition ${on ? "border-[#e30613] bg-red-50" : "border-slate-200 bg-slate-50"}`}
                    >
                      <span className={`grid size-5 shrink-0 place-items-center rounded border border-solid ${on ? "border-[#e30613] bg-[#e30613] text-white" : "border-slate-300 bg-white text-transparent"}`}><Check size={12} /></span>
                      <span className="grid flex-1 gap-0.5">
                        <b>{no} · {to}</b>
                        <span className="text-[10px] text-slate-500">{paid && on ? `${utr} · posted` : "Fully approved"}</span>
                      </span>
                      <b>{rupee(amount)}</b>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-3">
                <span className="text-xs text-slate-500">{picked.length} payments selected<b className="mt-0.5 block text-lg text-[#101d3d]">{rupee(total)}</b></span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className="grid size-6 place-items-center rounded border border-solid border-slate-300 bg-white text-xs font-bold text-[#101d3d]">{paid ? "•" : ""}</span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={picked.length === 0}
                onClick={() => setPaid(true)}
                className="mt-4 w-full cursor-pointer rounded-lg border-0 bg-[#e30613] py-3 text-xs font-bold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Pay with one OTP
              </button>

              {paid && (
                <div className="mt-3 flex animate-rise items-center gap-2 rounded-lg border border-solid border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-700">
                  <BadgeCheck size={14} /> Paid with one OTP. UTRs picked up, vouchers posted and bank reconciled.
                </div>
              )}
            </div>
            <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data. Tick vouchers and try the button.</p>
          </div>
        </div>
      </section>

      {/* 6. top features (navy, curved top) */}
      <section ref={feat.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Title dark seen={feat.seen} eyebrow="FEATURES" text="Top features," mark="dealer-ready." />
            <AppLink route="contact" className={`inline-flex items-center gap-2 text-sm font-bold text-[#ffd65a]! no-underline ${reveal(feat.seen)}`}>
              See them in a demo <ArrowRight size={16} />
            </AppLink>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5">
            {features.map(([Icon, name, copy], i) => (
              <div key={name} style={{ transitionDelay: `${0.2 + i * 0.12}s` }} className={reveal(feat.seen)}>
                <article className="group box-border h-full rounded-2xl border border-solid border-white/10 bg-white/5 p-4 sm:rounded-3xl sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-[#e30613]">
                  <span className="grid size-12 place-items-center rounded-xl bg-[#e30613] text-white transition duration-300 group-hover:rotate-6">
                    <Icon size={22} />
                  </span>
                  <h3 className="m-0! mt-4! font-hand text-2xl! text-white!">{name}</h3>
                  <p className="m-0! mt-2! text-sm leading-6 text-slate-300!">{copy}</p>
                </article>
              </div>
            ))}
          </div>

          <div style={{ transitionDelay: "0.8s" }} className={`mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-6 py-4 ${reveal(feat.seen)}`}>
            <b className="font-hand text-xl text-[#101d3d]">Pay faster. Approve anywhere. Reconcile by itself.</b>
            <AppLink route="contact" className="text-sm font-bold text-[#e30613]! no-underline">Book a demo →</AppLink>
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