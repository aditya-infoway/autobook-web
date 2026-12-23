import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BookOpen,
  CarFront,
  ChevronDown,
  ChevronRight,
  Clock,
  Headphones,
  House,
  Landmark,
  Languages,
  LifeBuoy,
  Lock,
  Mail,
  MessageCircle,
  Package,
  Phone,
  Send,
  Settings,
  Users,
  Wrench,
} from "lucide-react";
import { AppLink } from "../components/Link";

// ---- Change these to your real details ----
const SUPPORT_PHONE = "1800 000 0000";
const SUPPORT_EMAIL = "support@autobook.in";
const WHATSAPP_NUMBER = "910000000000"; // country code + number, no + or spaces
const SUPPORT_HOURS = "Monday to Saturday, 10 am to 7 pm";

const ways: { icon: LucideIcon; title: string; line: string; note: string; href: string }[] = [
  { icon: Phone, title: "Call us", line: SUPPORT_PHONE, note: SUPPORT_HOURS, href: `tel:${SUPPORT_PHONE.replace(/\s/g, "")}` },
  { icon: MessageCircle, title: "WhatsApp", line: "Send a message and a screenshot", note: "Fastest for how-to questions", href: `https://wa.me/${WHATSAPP_NUMBER}` },
  { icon: Mail, title: "Email", line: SUPPORT_EMAIL, note: "For anything that needs files", href: `mailto:${SUPPORT_EMAIL}` },
  { icon: Lock, title: "Dealer login", line: "Open your AutoBook account", note: "Raise and track requests", href: "#" },
];

// sample response times: replace with your real promise
const priorities: [string, string, string, string, string][] = [
  ["Critical", "bg-[#e30613]", "A whole team cannot work: login down for everyone, payroll run or bank payment blocked.", "Within 2 hours", "Every 2 hours until fixed"],
  ["High", "bg-orange-400", "One module or branch is stuck: approvals not reaching the next level, a report not loading.", "Within 4 hours", "Same working day"],
  ["Normal", "bg-[#0b1630]", "A how-to question, a new user, a rights change or a small correction.", "Within 1 working day", "Until closed"],
  ["Change request", "bg-slate-400", "A new branch, a new approval level, a policy or slab change.", "Within 2 working days", "Date agreed with you"],
];

const promises: { icon: LucideIcon; title: string; copy: string }[] = [
  { icon: Users, title: "People who know your setup", copy: "The same team handles your account, so you do not explain everything again." },
  { icon: Languages, title: "English and Hindi", copy: "Talk to us in the language you are comfortable with." },
  { icon: Settings, title: "New branch or new person?", copy: "We set up the branch, its users and rights, and train them on their role." },
  { icon: LifeBuoy, title: "Policy changed?", copy: "Tell us the new rule and we change the approval level or setting for you." },
];

const modules: { icon: LucideIcon; title: string; items: string[] }[] = [
  { icon: Users, title: "Sales and CRM", items: ["Leads and follow-ups", "Bookings", "Discount approval", "Test drives", "Customer file"] },
  { icon: Package, title: "Inventory", items: ["Vehicle stock", "Spare parts", "Stock audit", "Purchase orders", "Documents"] },
  { icon: Landmark, title: "Finance and banking", items: ["Receipts and refunds", "Loan file status", "GST invoices", "Bank reconciliation"] },
  { icon: Wrench, title: "Workshop", items: ["Job cards", "Service reminders", "Parts requests", "Body shop claims", "Service offers"] },
  { icon: CarFront, title: "Vehicle and gate", items: ["Gate passes", "Demo vehicle pass", "Fuel management", "Pick and drop"] },
  { icon: Clock, title: "HR and payroll", items: ["Attendance", "Payroll", "Recruitment", "Loans and advances", "Travel claims"] },
];

const faqs: [string, string][] = [
  ["What are your support hours?", `${SUPPORT_HOURS}. Call ${SUPPORT_PHONE}, message us on WhatsApp or email ${SUPPORT_EMAIL}.`],
  ["How do I raise a request?", "Use the form on this page, WhatsApp us, or write to our email. Tell us what you tried and what you expected."],
  ["Do you help with training?", "Yes. We train your team when you start, and again when a new branch opens or a new person joins."],
  ["Can you change an approval rule for me?", "Yes. Send us the new rule, for example the approval level or slab, and we will set it up for you."],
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

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e30613]">
      <i className="block h-0.5 w-6 bg-[#e30613]" />
      {children}
    </span>
  );
}

const H2 = "m-0! mt-2! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!";
const INPUT =
  "box-border w-full min-w-0 rounded-xl border border-solid border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1630] outline-none transition focus:border-[#e30613]";

export function SupportPage() {
  const [open, setOpen] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", dealer: "", module: "Not sure / general", urgency: "Normal", message: "" });

  const set = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  // opens WhatsApp with the details already written
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.dealer.trim() || !form.message.trim()) return;
    const text = [
      "Support request",
      `Name: ${form.name}`,
      `Dealership and branch: ${form.dealer}`,
      `Module: ${form.module}`,
      `How urgent: ${form.urgency}`,
      `What is happening: ${form.message}`,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <div className="bg-white text-[#0b1630]">
      {/* breadcrumb: a gray bar under the header, with icons */}
      <nav aria-label="Breadcrumb" className="border-0 border-b border-solid border-slate-200 bg-[#f4f5f8]! px-4 py-2">
        <ol className="m-0 mx-auto flex max-w-6xl list-none flex-nowrap items-center gap-0 p-0 sm:gap-1">
          <li>
            <AppLink
              route="home"
              className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-1 py-1 text-xs font-bold text-[#0b1630] no-underline transition hover:bg-slate-200 sm:gap-2 sm:px-2 sm:text-sm"
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#0b1630] text-white sm:size-8">
                <House size={16} />
              </span>
              Home
            </AppLink>
          </li>
          <li aria-hidden="true" className="text-slate-300">
            <ChevronRight size={16} />
          </li>
          <li className="flex items-center gap-1 whitespace-nowrap px-1 py-1 text-xs font-bold text-[#0b1630] sm:gap-2 sm:px-2 sm:text-sm">
            <Headphones size={16} className="text-[#e30613]" />
            Help and support
          </li>
        </ol>
      </nav>

      {/* 1. HERO — white */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div>
              <Eyebrow>Help center</Eyebrow>
              <h1 className="m-0! mt-3! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-6xl!">
                A real person, <Mark>not a ticket number.</Mark>
              </h1>
              <p className="m-0! mx-auto! mt-4! max-w-xl text-sm leading-7 text-slate-600! sm:text-base!">
                Meet our support team ({SUPPORT_HOURS}), see how fast we respond, and find help for every module.
              </p>
              <a
                href={`tel:${SUPPORT_PHONE.replace(/\s/g, "")}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-solid border-slate-200 bg-[#f4f5f8] px-5 py-2.5 text-sm font-bold text-[#0b1630]! no-underline transition duration-200 hover:-translate-y-0.5 hover:border-[#e30613]"
              >
                <Phone size={15} className="text-[#e30613]" /> {SUPPORT_PHONE}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. FOUR WAYS — gray */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="text-center">
              <Eyebrow>Reach us</Eyebrow>
              <h2 className={H2}>
                Four ways to get <Mark>help.</Mark>
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {ways.map(({ icon: Icon, title, line, note, href }, i) => (
              <Reveal key={title} delay={i * 80}>
                <a
                  href={href}
                  className="group box-border flex-1 rounded-2xl border border-solid border-slate-200 bg-white p-4 text-left no-underline transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-md sm:p-5"
                >
                  <span className="grid size-10 place-items-center rounded-full bg-red-50 text-[#e30613] transition duration-300 group-hover:bg-[#e30613] group-hover:text-white">
                    <Icon size={18} />
                  </span>
                  <b className="mt-3 block font-hand text-lg font-bold text-[#0b1630]">{title}</b>
                  <span className="mt-1 block break-words text-xs leading-5 text-slate-600">{line}</span>
                  <span className="mt-2 block text-[11px] font-bold leading-4 text-[#e30613]">{note}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW FAST WE RESPOND — white */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="text-center">
              <Eyebrow>Our support promise</Eyebrow>
              <h2 className={H2}>
                How fast we <Mark>respond.</Mark>
              </h2>
              <p className="m-0! mx-auto! mt-3! max-w-lg text-sm leading-6 text-slate-600!">
                Tell us how urgent it is when you raise a request. Response times are counted during support hours.
              </p>
            </div>
          </Reveal>

          {/* desktop table */}
          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-solid border-slate-200 bg-white shadow-sm md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#f4f5f8] text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">For example</th>
                  <th className="px-4 py-3">First response</th>
                  <th className="px-4 py-3">Updates</th>
                </tr>
              </thead>
              <tbody>
                {priorities.map(([name, dot, example, first, updates]) => (
                  <tr key={name} className="border-0 border-t border-solid border-slate-200 align-top">
                    <td className="px-4 py-3.5 font-bold text-[#0b1630]">
                      <span className="flex items-center gap-2 whitespace-nowrap">
                        <i className={`block size-2.5 rounded-full ${dot}`} />
                        {name}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-6 text-slate-600">{example}</td>
                    <td className="px-4 py-3.5 text-xs font-bold text-[#0b1630]">{first}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">{updates}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* phone cards */}
          <div className="mt-8 grid gap-3 md:hidden">
            {priorities.map(([name, dot, example, first, updates]) => (
              <div key={name} className="rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] p-4">
                <span className="flex items-center gap-2 text-sm font-bold text-[#0b1630]">
                  <i className={`block size-2.5 rounded-full ${dot}`} />
                  {name}
                </span>
                <p className="m-0! mt-2! text-xs leading-5 text-slate-600!">{example}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                  <span className="rounded-lg bg-white px-2.5 py-2">
                    <b className="block uppercase tracking-wider text-slate-500">First response</b>
                    <span className="font-bold text-[#0b1630]">{first}</span>
                  </span>
                  <span className="rounded-lg bg-white px-2.5 py-2">
                    <b className="block uppercase tracking-wider text-slate-500">Updates</b>
                    <span className="font-bold text-[#0b1630]">{updates}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WE STAY — gray */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="text-center">
              <Eyebrow>After go-live</Eyebrow>
              <h2 className={H2}>
                We don&apos;t just sell software. <Mark>We stay.</Mark>
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {promises.map(({ icon: Icon, title, copy }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="group flex-1 rounded-2xl border border-solid border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-md sm:p-5">
                  <span className="grid size-10 place-items-center rounded-full bg-red-50 text-[#e30613] transition duration-300 group-hover:bg-[#e30613] group-hover:text-white">
                    <Icon size={18} />
                  </span>
                  <h3 className="m-0! mt-3! font-hand text-base! font-bold! text-[#0b1630]! sm:text-lg!">{title}</h3>
                  <p className="m-0! mt-2! text-xs leading-6 text-slate-600!">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FORM — white */}
      <section id="request" className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <div className="text-center">
              <Eyebrow>Raise a request</Eyebrow>
              <h2 className={H2}>
                Tell us what&apos;s <Mark>happening.</Mark>
              </h2>
              <p className="m-0! mx-auto! mt-3! max-w-md text-sm leading-6 text-slate-600!">
                Fill this in and it opens WhatsApp with everything our team needs to start.
              </p>
            </div>
          </Reveal>

          <form
            onSubmit={submit}
            className="mt-8 box-border grid gap-4 rounded-3xl border border-solid border-slate-200 bg-[#f4f5f8] p-5 sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid min-w-0 gap-1.5 text-xs font-bold text-[#0b1630]">
                Your name *
                <input className={INPUT} required value={form.name} onChange={(e) => set("name", e.target.value)} />
              </label>
              <label className="grid min-w-0 gap-1.5 text-xs font-bold text-[#0b1630]">
                Dealership and branch *
                <input
                  className={INPUT}
                  required
                  placeholder="e.g. Shree Motors, Main branch"
                  value={form.dealer}
                  onChange={(e) => set("dealer", e.target.value)}
                />
              </label>
              <label className="grid min-w-0 gap-1.5 text-xs font-bold text-[#0b1630]">
                Module
                <select className={INPUT} value={form.module} onChange={(e) => set("module", e.target.value)}>
                  <option>Not sure / general</option>
                  {modules.map((m) => (
                    <option key={m.title}>{m.title}</option>
                  ))}
                </select>
              </label>
              <label className="grid min-w-0 gap-1.5 text-xs font-bold text-[#0b1630]">
                How urgent?
                <select className={INPUT} value={form.urgency} onChange={(e) => set("urgency", e.target.value)}>
                  {priorities.map(([name]) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold text-[#0b1630]">
              What&apos;s happening? *
              <textarea
                className={`${INPUT} min-h-28 resize-y`}
                required
                placeholder="What you tried, what you expected, any error message. You can send a screenshot on WhatsApp after."
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] text-slate-500">Opens WhatsApp with these details filled in.</span>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[#e30613] px-6 py-3 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
              >
                <Send size={15} /> Send on WhatsApp
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 6. HELP FOR EVERY MODULE — gray */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="text-center">
              <Eyebrow>Module guides</Eyebrow>
              <h2 className={H2}>
                Help for every <Mark>module.</Mark>
              </h2>
              <p className="m-0! mx-auto! mt-3! max-w-lg text-sm leading-6 text-slate-600!">
                Every feature of every module, explained.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {modules.map(({ icon: Icon, title, items }, i) => (
              <Reveal key={title} delay={i * 70}>
                <div className="flex-1 rounded-2xl border border-solid border-slate-200 bg-white p-4 sm:p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-red-50 text-[#e30613]">
                      <Icon size={16} />
                    </span>
                    <h3 className="m-0! font-hand text-base! font-bold! text-[#0b1630]! sm:text-lg!">{title}</h3>
                  </div>
                  <ul className="m-0 mt-3 grid list-none gap-1.5 p-0">
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-slate-600">
                        <BookOpen size={12} className="shrink-0 text-[#e30613]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ — white */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-5xl items-start gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="text-center md:text-left">
              <Eyebrow>FAQ</Eyebrow>
              <h2 className={H2}>
                Support: <Mark>questions.</Mark>
              </h2>
              <p className="m-0! mt-3! text-sm leading-6 text-slate-600!">
                Something else? Call {SUPPORT_PHONE} or{" "}
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="font-bold text-[#e30613]!">
                  message us on WhatsApp
                </a>
                .
              </p>
              <AppLink
                route="contact"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#e30613] px-6 py-3 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
              >
                Book a free demo <ArrowRight size={16} />
              </AppLink>
            </div>
          </Reveal>
          <div className="grid gap-3">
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
    </div>
  );
}