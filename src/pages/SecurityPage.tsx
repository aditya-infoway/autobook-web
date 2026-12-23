import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  DatabaseBackup,
  FileSearch,
  House,
  KeyRound,
  Lock,
  Minus,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from "lucide-react";
import { AppLink } from "../components/Link";

// The security statements below are sample content. Please check every line
// with your technical team before you publish the page.

const pillars = [
  {
    icon: UserCheck,
    title: "Role-based access",
    copy: "Every user sees only the screens and numbers their role needs. Rights are set per branch and per person.",
  },
  {
    icon: ShieldCheck,
    title: "Multi-level approvals",
    copy: "Discounts, refunds and payouts move through approval levels you define, so no single person can push them through.",
  },
  {
    icon: KeyRound,
    title: "OTP on key actions",
    copy: "Sensitive steps such as vehicle handover can need a customer OTP, so the action is confirmed by the customer.",
  },
  {
    icon: FileSearch,
    title: "Full audit trail",
    copy: "Every change is recorded with who did it, what changed and when, so nothing happens without a trace.",
  },
  {
    icon: Lock,
    title: "Protected data",
    copy: "Data travels over secure connections and is stored on protected servers with restricted access.",
  },
  {
    icon: DatabaseBackup,
    title: "Regular backups",
    copy: "Your records are backed up on a schedule, so a mistake or an outage does not mean lost data.",
  },
];

const roleCols = ["Owner / GM", "Manager", "Accountant", "Executive"];
const matrix: [string, boolean[]][] = [
  ["See all branches", [true, false, false, false]],
  ["Approve discounts", [true, true, false, false]],
  ["Post accounts entries", [true, false, true, false]],
  ["Create bookings and leads", [true, true, false, true]],
  ["View audit trail", [true, true, true, false]],
  ["Change user rights", [true, false, false, false]],
];

const layers = [
  { n: "01", title: "Sign in", copy: "Each person has their own login. No shared passwords." },
  { n: "02", title: "Check the role", copy: "The system shows only what that role is allowed to see and do." },
  { n: "03", title: "Approve and confirm", copy: "Key actions need an approver, and some need a customer OTP." },
  { n: "04", title: "Record everything", copy: "Every step is logged in the audit trail, ready for review." },
];

const faqs = [
  ["Who can see my dealership's data?", "Only the users you create, and only what their role allows. AutoBook staff access is limited to support work you ask for."],
  ["Can I limit what each branch sees?", "Yes. Rights are set per branch and per user, so one branch cannot see another unless you allow it."],
  ["What happens if someone changes a record?", "The change is saved in the audit trail with the user's name, the old and new value, and the time."],
  ["Is my data backed up?", "Yes. Backups run on a schedule so your records can be restored if something goes wrong."],
];

function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, seen } = useSeen<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`flex w-full flex-col transition-all duration-700 ease-out motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      }`}
    >
      {children}
    </div>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="absolute inset-x-0 bottom-1 block h-3 rounded-full bg-red-100 md:h-4" />
      <span className="relative text-[#e30613]">{children}</span>
    </span>
  );
}

export function SecurityPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="bg-white text-[#0b1630]">
      <style>{`
        @keyframes shieldPulse {
          0% { transform: scale(0.6); opacity: 0.55; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .shield-ring { animation: shieldPulse 3s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .shield-ring { animation: none; opacity: 0.2; } }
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
          <li className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#101d3d] sm:gap-2 sm:px-2 sm:text-sm">
            <Building2 size={16} className="text-slate-400" />
            Company
          </li>
          <li aria-hidden="true" className="text-slate-300">
            <ChevronRight size={16} />
          </li>
          <li
            aria-current="page"
            className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#003399] sm:gap-2 sm:px-2 sm:text-sm"
          >
            <ShieldCheck size={16} />
            Security
          </li>
        </ol>
      </nav>

      {/* 1. HERO — white */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e30613]">
                <i className="block h-0.5 w-6 bg-[#e30613]" />
                Security
              </span>
              <h1 className="m-0! mt-3! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-6xl!">
                Your dealership data, <Mark>protected.</Mark>
              </h1>
              <p className="m-0! mt-4! max-w-xl text-sm leading-7 text-slate-600! sm:text-base!">
                AutoBook controls who can see what, who can approve what, and records every step, so your money, stock and customer data stay safe.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
                <AppLink
                  route="contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
                >
                  Talk to us <ArrowRight size={16} />
                </AppLink>
                <a
                  href="#how"
                  className="inline-flex items-center gap-2 rounded-full border border-solid border-[#0b1630] bg-white px-7 py-3.5 text-sm font-bold text-[#0b1630]! no-underline transition duration-200 hover:bg-[#0b1630] hover:text-white!"
                >
                  How it works
                </a>
              </div>
            </div>
          </Reveal>

          {/* shield with pulsing rings */}
          <div className="relative mx-auto grid size-56 place-items-center sm:size-64">
            <span className="shield-ring absolute inset-6 rounded-full border-2 border-solid border-[#e30613]" />
            <span className="shield-ring absolute inset-6 rounded-full border-2 border-solid border-[#e30613]" style={{ animationDelay: "1s" }} />
            <span className="shield-ring absolute inset-6 rounded-full border-2 border-solid border-[#e30613]" style={{ animationDelay: "2s" }} />
            <span className="relative grid size-28 place-items-center rounded-3xl bg-[#0b1630] text-white shadow-xl shadow-slate-900/20 sm:size-32">
              <ShieldCheck size={52} />
            </span>
            <span className="absolute left-0 top-6 grid size-11 place-items-center rounded-2xl border border-solid border-slate-200 bg-white text-[#e30613] shadow-sm">
              <Lock size={18} />
            </span>
            <span className="absolute bottom-6 right-0 grid size-11 place-items-center rounded-2xl border border-solid border-slate-200 bg-white text-[#e30613] shadow-sm">
              <Smartphone size={18} />
            </span>
            <span className="absolute right-2 top-2 grid size-10 place-items-center rounded-2xl border border-solid border-slate-200 bg-white text-[#0b1630] shadow-sm">
              <KeyRound size={16} />
            </span>
          </div>
        </div>
      </section>

      {/* 2. PILLARS — gray */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="m-0! text-center font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Security at <Mark>every step.</Mark>
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {pillars.map(({ icon: Icon, title, copy }, i) => (
              <Reveal key={title} delay={i * 70}>
                <div className="group flex-1 rounded-2xl border border-solid border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-md sm:p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-red-50 text-[#e30613] transition duration-300 group-hover:bg-[#e30613] group-hover:text-white">
                    <Icon size={18} />
                  </span>
                  <h3 className="m-0! mt-3! font-hand text-base! font-bold! text-[#0b1630]! sm:text-xl!">{title}</h3>
                  <p className="m-0! mt-2! text-xs leading-6 text-slate-600!">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHO CAN DO WHAT — white */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="text-center">
              <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
                Who can do <Mark>what.</Mark>
              </h2>
              <p className="m-0! mx-auto! mt-3! max-w-lg text-sm leading-6 text-slate-600!">
                A sample of how rights can be set. You decide the roles and the rights for each one.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-solid border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[34rem] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#f4f5f8]">
                  <th className="px-4 py-3 font-bold text-[#0b1630]">Action</th>
                  {roleCols.map((r) => (
                    <th key={r} className="px-3 py-3 text-center font-bold text-[#0b1630]">
                      {r}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map(([label, flags]) => (
                  <tr key={label} className="border-0 border-t border-solid border-slate-200">
                    <td className="px-4 py-3 font-semibold text-slate-700">{label}</td>
                    {flags.map((ok, i) => (
                      <td key={i} className="px-3 py-3 text-center">
                        {ok ? (
                          <span className="inline-grid size-6 place-items-center rounded-full bg-red-50 text-[#e30613]">
                            <Check size={14} />
                          </span>
                        ) : (
                          <span className="inline-grid size-6 place-items-center text-slate-300">
                            <Minus size={14} />
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS — gray */}
      <section id="how" className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="m-0! text-center font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              How every action is <Mark>checked.</Mark>
            </h2>
          </Reveal>
          <div className="relative mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <span className="absolute left-[12%] right-[12%] top-[1.6rem] hidden border-0 border-t-2 border-dashed border-slate-300 lg:block" />
            {layers.map((l, i) => (
              <Reveal key={l.n} delay={i * 100}>
                <div className="relative flex-1 rounded-2xl border border-solid border-slate-200 bg-white p-4 text-center sm:p-5">
                  <span className="mx-auto grid size-10 place-items-center rounded-full bg-[#e30613] text-sm font-bold text-white">
                    {l.n}
                  </span>
                  <h3 className="m-0! mt-3! font-hand text-base! font-bold! text-[#0b1630]! sm:text-lg!">{l.title}</h3>
                  <p className="m-0! mt-2! text-xs leading-6 text-slate-600!">{l.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ — white */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="m-0! text-center font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Security <Mark>questions.</Mark>
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-3">
            {faqs.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <div key={q} className="rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8]">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="box-border flex w-full cursor-pointer items-center justify-between gap-3 border-0 bg-transparent px-5 py-4 text-left text-sm font-bold text-[#0b1630]"
                  >
                    {q}
                    <ChevronDown size={18} className={`shrink-0 text-[#e30613] transition duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="m-0! px-5 pb-4 text-xs leading-6 text-slate-600!">{a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CTA — gray */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Want to know <Mark>more?</Mark>
            </h2>
            <p className="m-0! mx-auto! mt-4! max-w-md text-sm leading-7 text-slate-600!">
              Ask us anything about how AutoBook protects your data. We will walk you through it in a demo.
            </p>
            <AppLink
              route="contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
            >
              Book a free demo <ArrowRight size={16} />
            </AppLink>
          </Reveal>
        </div>
      </section>
    </div>
  );
}