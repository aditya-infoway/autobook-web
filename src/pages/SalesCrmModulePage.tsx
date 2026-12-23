import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  UserPlus,
  BadgeCheck,
  BellRing,
  Package,
  ReceiptText,
  Wrench,
  FileText,
  CalendarCheck,
  CarFront,
  Users,
  TriangleAlert,
  House,
  LayoutGrid,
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

// label shown under every sample screen
const sampleNote = <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data</p>;

/* ---------- content ---------- */

// the funnel inside the phone: [name, count, width]
const phoneFunnel = [
  ["Enquiries", "120", "w-full", "from-[#e30613] to-[#ff4d58]"],
  ["Follow-ups", "84", "w-[82%]", "from-[#f97316] to-[#fb923c]"],
  ["Quotations", "52", "w-[64%]", "from-[#2563eb] to-[#60a5fa]"],
  ["Bookings", "31", "w-[46%]", "from-[#16a34a] to-[#4ade80]"],
] as const;

const introPoints = [
  "One queue for walk-ins, calls and website enquiries",
  "A clear next action for every customer",
  "Quotation, booking and delivery in one record",
];

const board = [
  ["New enquiry", "bg-blue-500", [["Rahul Sharma", "Hatchback · Red", "Walk-in"], ["Neha Patel", "SUV · White", "Website"]]],
  ["Follow-up", "bg-amber-500", [["Amit Verma", "Sedan · Blue", "Call today"], ["Kiran Shah", "SUV · Grey", "Test drive done"], ["Pooja Desai", "Hatchback · Silver", "Call tomorrow"]]],
  ["Quotation sent", "bg-purple-500", [["Sanjay Mehta", "Sedan · Black", "Waiting for reply"]]],
  ["Booked", "bg-emerald-500", [["Divya Nair", "SUV · White", "Token received"], ["Vikram Joshi", "Hatchback · Red", "Finance pending"]]],
  ["Delivered", "bg-slate-500", [["Anita Rao", "Sedan · Grey", "Delivered"]]],
] as const;

const leadSteps = [
  [UserPlus, "Capture every enquiry", "Customer name, model, colour, how hot the lead is, whether there is an exchange, and where the enquiry came from. Nothing important is skipped."],
  [BadgeCheck, "Verify the customer", "Confirm the contact details once, so your team never calls a wrong number and the customer is never entered twice."],
  [BellRing, "Follow up on time", "Every enquiry gets a next action and a date. Today’s follow-ups are always waiting for your team in one list."],
] as const;

// the follow-up flow: [icon, title, text, small label on the line after it]
const followSteps = [
  [UserPlus, "Lead assigned", "The enquiry goes to a salesperson right away.", "first contact"],
  [CalendarCheck, "Next date set", "Each follow-up notes what was done and when to call next.", "on the date"],
  [BellRing, "Reminder shown", "Today’s follow-ups appear in the salesperson’s list.", "after the call"],
] as const;

const temperatures = ["Hot", "Warm", "Cold"] as const;

const connected = [
  [Package, "Inventory"],
  [ReceiptText, "GST billing"],
  [Wrench, "Workshop"],
  [Users, "HR & payroll"],
] as const;

const journey = [
  [UserPlus, "Enquiry", "Captured once, with full details."],
  [FileText, "Quotation", "Prepared from the same record."],
  [CalendarCheck, "Booking", "Linked to the customer and vehicle."],
  [CarFront, "Delivery", "Everyone sees the final status."],
] as const;

/* ---------- the page ---------- */

export function SalesCrmModulePage() {
  const intro = useSeen();
  const pipe = useSeen();
  const lead = useSeen();
  const quote = useSeen();
  const flow = useSeen();
  const [active, setActive] = useState(0);
  const [temperature, setTemperature] = useState<(typeof temperatures)[number]>("Hot");
  const follow = useSeen();

  // the three lead steps change by themselves (every 4 seconds)
  useEffect(() => {
    const timer = window.setTimeout(() => setActive((active + 1) % leadSteps.length), 4000);
    return () => window.clearTimeout(timer);
  }, [active]);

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
            <Users size={16} />
            Sales &amp; CRM
          </li>
        </ol>
      </nav>

      {/* 1. see Sales CRM in action (white) */}
      <section ref={intro.ref} className="relative overflow-hidden bg-white px-4 py-16 text-center md:py-24">
        <div className={`mx-auto max-w-3xl ${reveal(intro.seen)}`}>
          <h1 className="m-0! font-hand text-4xl! leading-tight! text-[#101d3d]! md:text-6xl!">
            See Sales &amp; CRM <Mark seen={intro.seen}>in action</Mark>
          </h1>
          <p className="m-0! mx-auto! mt-5! max-w-xl text-base leading-7 text-slate-600!">
            Capture enquiries from walk-ins, calls and digital channels. Keep customer history and follow-ups in one place.
          </p>
        </div>

        <div style={{ transitionDelay: "0.3s" }} className={`relative mx-auto mt-12 grid max-w-5xl items-center gap-10 overflow-hidden rounded-3xl bg-[#0b1630] p-6 text-left md:grid-cols-2 md:p-12 ${reveal(intro.seen)}`}>
          <div className="absolute -right-16 -top-16 size-72 animate-pulse rounded-full bg-[#e30613]/30 blur-3xl motion-reduce:animate-none" />
          <div className="absolute -bottom-20 -left-16 size-72 animate-pulse rounded-full bg-[#2563eb]/30 blur-3xl motion-reduce:animate-none" />

          <div className="relative order-2 md:order-1">
            <span className="inline-block rounded-full bg-[#e30613] px-3 py-1 text-[11px] font-bold tracking-widest text-white">FOR DEALERSHIPS</span>
            <h2 className="m-0! mt-4! font-hand text-3xl! leading-tight! text-white! md:text-5xl!">Every enquiry gets a clear path to delivery.</h2>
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

          {/* phone with the lead funnel */}
          <div className="relative order-1 mx-auto w-full max-w-xs py-4 md:order-2">
            <div className="mx-auto w-56 rounded-[2.2rem] border-[6px] border-solid border-slate-200 bg-white p-4 shadow-2xl">
              <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-slate-200" />
              <b className="block text-xs text-[#101d3d]">Lead funnel</b>
              <span className="text-[10px] text-slate-500">This month</span>

              <div className="mt-4 grid gap-1.5">
                {phoneFunnel.map(([name, count, width, color], i) => (
                  <div key={name} className="flex justify-center">
                    <div
                      style={{ transitionDelay: `${0.6 + i * 0.2}s` }}
                      className={`flex items-center justify-between rounded-md bg-gradient-to-r px-2 py-1.5 text-[10px] font-bold text-white transition-all duration-1000 ease-out ${color} ${intro.seen ? `${width} opacity-100` : "w-0 opacity-0"}`}
                    >
                      <span className="truncate">{name}</span>
                      <span>{count}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-2">
                {[["Amit Verma", "Call today"], ["Kiran Shah", "Send quotation"]].map(([who, task]) => (
                  <div key={who} className="flex items-center gap-2 rounded-lg bg-slate-50 px-2 py-2">
                    <span className="grid size-6 place-items-center rounded-full bg-[#101d3d] text-[9px] font-bold text-white">{who[0]}</span>
                    <span className="text-[10px] text-[#101d3d]"><b>{who}</b><br />{task}</span>
                  </div>
                ))}
              </div>
              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-slate-300" />
            </div>

            {/* floating notes around the phone */}
            <span className="absolute left-0 -top-1 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none sm:-left-6">
              <BellRing size={13} className="text-[#e30613]" /> Follow-up due
            </span>
            <span style={{ animationDelay: "0.4s" }} className="absolute right-0 top-[62%] inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none sm:-right-6">
              <FileText size={13} className="text-[#e30613]" /> Quotation sent
            </span>
            <span style={{ animationDelay: "0.8s" }} className="absolute bottom-8 left-0 inline-flex animate-bob items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none sm:-left-6">
              <CalendarCheck size={13} className="text-[#e30613]" /> Booking confirmed
            </span>
          </div>
        </div>
      </section>

      {/* 2. the pipeline board (navy, curved top) */}
      <section ref={pipe.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark center seen={pipe.seen} eyebrow="ONE PIPELINE" text="Every enquiry," mark="one place." />

          <div className="mt-10 overflow-x-auto rounded-3xl bg-white p-4 shadow-2xl md:p-6">
            <div className="grid min-w-[860px] grid-cols-5 gap-3">
              {board.map(([name, dot, cards], col) => (
                <div key={name}>
                  <div className="mb-3 flex items-center gap-2 border-0 border-b-2 border-solid border-slate-100 pb-2 text-xs font-bold text-[#101d3d]">
                    <span className={`size-2 rounded-full ${dot}`} />
                    {name}
                    <span className="ml-auto text-slate-400">{cards.length}</span>
                  </div>
                  <div className="grid gap-2">
                    {cards.map(([who, car, note], row) => (
                      <div
                        key={who}
                        style={{ transitionDelay: `${0.3 + col * 0.15 + row * 0.1}s` }}
                        className={`rounded-xl border border-solid border-slate-200 bg-slate-50 p-3 transition duration-700 hover:-translate-y-1 hover:border-[#e30613] ${pipe.seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                      >
                        <b className="block text-xs text-[#101d3d]">{who}</b>
                        <span className="mt-1 block text-[11px] text-slate-500">{car}</span>
                        <span className="mt-2 inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#003399]">{note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="m-0! mt-3! text-right text-[11px] text-slate-400!">Sample screen with sample data</p>
        </div>
      </section>

      {/* 3. every lead captured and followed up (white) */}
      <section ref={lead.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Title center seen={lead.seen} eyebrow="LEADS" text="Every lead captured and" mark="followed up." />

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <ul className="m-0 grid list-none gap-3 p-0">
              {leadSteps.map(([Icon, name, copy], i) => (
                <li key={name} style={{ transitionDelay: `${0.2 + i * 0.15}s` }} className={reveal(lead.seen)}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`flex w-full cursor-pointer items-start gap-4 rounded-2xl border border-solid p-4 text-left transition duration-300 ${active === i ? "border-[#e30613] bg-red-50" : "border-slate-200 bg-slate-50 hover:border-[#e30613]"}`}
                  >
                    <span className={`grid size-11 shrink-0 place-items-center rounded-xl text-white transition duration-300 ${active === i ? "bg-[#e30613]" : "bg-[#101d3d]"}`}>
                      <Icon size={20} />
                    </span>
                    <span>
                      <b className="block text-base text-[#101d3d]">{name}</b>
                      {/* the text opens only for the selected step */}
                      <span className={`block overflow-hidden text-sm leading-6 text-slate-600 transition-all duration-500 ${active === i ? "mt-1 max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>{copy}</span>
                      {/* a thin line fills up while the step is open */}
                      <span className="mt-2 block h-0.5 overflow-hidden rounded-full bg-slate-200">
                        <span className={`block h-full bg-[#e30613] ${active === i ? "w-full transition-[width] duration-[4000ms] ease-linear" : "w-0"}`} />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {/* the sample screen changes with the selected step */}
            <div className={reveal(lead.seen)}>
              <div className="min-h-[26rem] rounded-3xl border border-solid border-slate-200 bg-white p-5 shadow-xl md:p-6">
                <div key={active} className="animate-rise">
                  {active === 0 && (
                    <>
                      <div className="flex items-center justify-between">
                        <b className="text-base text-[#101d3d]">New enquiry</b>
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-[#003399]">MAIN SHOWROOM</span>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {[["Customer name *", "Rahul Sharma"], ["Mobile *", "98XXXXXX10"], ["Source of enquiry *", "Walk-in"], ["Model", "Hatchback"], ["Variant", "Top"], ["Colour", "Red"]].map(([label, value]) => (
                          <div key={label}>
                            <span className="text-[11px] text-slate-500">{label}</span>
                            <div className="mt-1 rounded-lg border border-solid border-slate-200 bg-slate-50 px-3 py-2 text-xs text-[#101d3d]">{value}</div>
                          </div>
                        ))}
                        <div className="col-span-2 sm:col-span-1">
                          <span className="text-[11px] text-slate-500">Lead temperature</span>
                          <div className="mt-1 flex gap-1.5">
                            {temperatures.map((item) => (
                              <button
                                type="button"
                                key={item}
                                onClick={() => setTemperature(item)}
                                className={`flex-1 cursor-pointer rounded-lg border border-solid px-2 py-2 text-xs font-bold transition ${temperature === item ? "border-[#e30613] bg-red-50 text-[#e30613]" : "border-slate-200 bg-slate-50 text-slate-500"}`}
                              >
                                {item}
                              </button>
                            ))}
                          </div>
                        </div>
                        {[["Expected purchase", "This month"], ["Exchange", "Yes · old car"], ["Assigned to", "Amit K."]].map(([label, value]) => (
                          <div key={label}>
                            <span className="text-[11px] text-slate-500">{label}</span>
                            <div className="mt-1 rounded-lg border border-solid border-slate-200 bg-slate-50 px-3 py-2 text-xs text-[#101d3d]">{value}</div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center gap-2 rounded-lg border border-solid border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-700"><Check size={14} /> Enquiry saved and assigned to Amit K.</div>
                    </>
                  )}
                  {active === 1 && (
                    <>
                      <b className="text-base text-[#101d3d]">Customer check</b>
                      <div className="mt-4 grid gap-3">
                        {[["Mobile number confirmed", "98XXXXXX10"], ["Address saved", "Vadodara"], ["Earlier enquiries found", "None, new customer"], ["Duplicate check", "Passed"]].map(([item, note]) => (
                          <div key={item} className="flex items-center gap-3 rounded-lg border border-solid border-slate-200 bg-slate-50 px-3 py-3 text-xs text-[#101d3d]">
                            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"><Check size={13} /></span>
                            <b>{item}</b>
                            <span className="ml-auto text-slate-500">{note}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  {active === 2 && (
                    <>
                      <b className="text-base text-[#101d3d]">Today’s follow-ups</b>
                      <div className="mt-4 grid gap-3">
                        {[["Amit Verma", "Call at 11:00 am", "Hot"], ["Kiran Shah", "Send quotation", "Warm"], ["Pooja Desai", "Confirm test drive", "Warm"], ["Sanjay Mehta", "Ask for decision", "Cold"]].map(([who, task, temp]) => (
                          <div key={who} className="flex items-center gap-3 rounded-lg border border-solid border-slate-200 bg-slate-50 px-3 py-3">
                            <span className="relative flex size-3 shrink-0">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e30613] opacity-75" />
                              <span className="relative inline-flex size-3 rounded-full bg-[#e30613]" />
                            </span>
                            <span className="text-xs text-[#101d3d]"><b>{who}</b> · {task}</span>
                            <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#003399]">{temp}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
              {sampleNote}
            </div>
          </div>
        </div>
      </section>

      {/* 4. never miss a follow-up (navy, curved top) */}
      <section ref={follow.ref} className="relative overflow-hidden rounded-t-[50%_60px] bg-[#0b1630] px-4 pb-16 pt-20 text-center md:pb-24 md:pt-28">
        {glow}
        <div className="relative mx-auto max-w-6xl">
          <Title dark center seen={follow.seen} eyebrow="FOLLOW-UPS" text="Never miss a" mark="follow-up." />
          <p className={`m-0! mx-auto! mt-5! max-w-2xl text-base leading-7 text-slate-300! ${reveal(follow.seen)}`}>
            Every enquiry gets a next date. If a follow-up is not updated on time, your team leader can see it.
          </p>

          <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div className="grid gap-8 sm:grid-cols-3">
              {followSteps.map(([Icon, name, copy, label], i) => (
                <div key={name} style={{ transitionDelay: `${0.2 + i * 0.25}s` }} className={`relative ${reveal(follow.seen)}`}>
                  {/* dotted line to the next step (desktop only) */}
                  {i < followSteps.length - 1 && (
                    <div className="absolute left-[calc(50%+3rem)] right-[calc(-50%+3rem)] top-9 hidden items-center sm:block">
                      <span className="block text-[11px] text-slate-400">{label}</span>
                      <span className="mt-1 block border-0 border-t-2 border-dashed border-white/25" />
                    </div>
                  )}
                  <span className="relative mx-auto grid size-[4.5rem] place-items-center rounded-2xl bg-white text-[#e30613] shadow-lg">
                    <Icon size={28} />
                    <span className="absolute -right-1 -top-1 size-3 animate-pulse rounded-full bg-[#e30613]" />
                  </span>
                  <h3 className="m-0! mt-4! font-hand text-2xl! text-white!">{name}</h3>
                  <p className="m-0! mt-2! text-sm leading-6 text-slate-300!">{copy}</p>
                </div>
              ))}
            </div>

            {/* two possible results */}
            <div className="grid gap-4 text-left">
              <div style={{ transitionDelay: "0.9s" }} className={reveal(follow.seen)}>
                <div className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-lg">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Check size={20} /></span>
                  <div>
                    <b className="block text-sm text-[#101d3d]">Feedback logged</b>
                    <span className="mt-1 block text-xs leading-5 text-slate-600">The lead moves on to the next follow-up or a quotation.</span>
                  </div>
                </div>
              </div>
              <div style={{ transitionDelay: "1.1s" }} className={reveal(follow.seen)}>
                <div className="flex items-start gap-3 rounded-2xl border-2 border-solid border-[#e30613]/60 bg-white p-4 shadow-lg">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-red-50 text-[#e30613]"><TriangleAlert size={20} /></span>
                  <div>
                    <b className="block text-sm text-[#101d3d]">No feedback</b>
                    <span className="mt-1 block text-xs leading-5 text-slate-600">The lead stays in the overdue list, so nothing slips through.</span>
                  </div>
                </div>
              </div>
              <p className="m-0! font-hand text-xl text-[#ff8a92]!">Forgot to update? Your team leader will know.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. quotations (white) */}
      <section ref={quote.ref} className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Title seen={quote.seen} eyebrow="QUOTATIONS" text="Send a clear quotation," mark="faster." />
            <ul className="m-0 mt-8 grid list-none gap-3 p-0">
              {["Prices and discounts come from one record", "Every quotation stays linked to the customer", "Your team knows what was shared and when"].map((point, i) => (
                <li key={point} style={{ transitionDelay: `${0.3 + i * 0.2}s` }} className={reveal(quote.seen)}>
                  <div className="flex items-center gap-3 rounded-2xl border border-solid border-slate-200 bg-slate-50 p-4 text-sm text-[#101d3d] transition duration-300 hover:translate-x-2 hover:border-[#e30613]">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e30613] text-white"><Check size={16} /></span>
                    {point}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ transitionDelay: "0.4s" }} className={reveal(quote.seen)}>
            <div className="rounded-3xl border border-solid border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <b className="text-sm text-[#101d3d]">Quotation · Rahul Sharma</b>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">Shared</span>
              </div>
              <div className="mt-4 grid gap-2 text-xs text-slate-600">
                {[["Ex-showroom price", "₹ 7,00,000"], ["Discount", "− ₹ 15,000"], ["Insurance", "₹ 32,000"], ["Registration", "₹ 58,000"]].map(([label, value]) => (
                  <div key={label} className="flex justify-between border-0 border-b border-dashed border-slate-200 pb-2">
                    <span>{label}</span>
                    <span>{value}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-1 text-sm font-bold text-[#101d3d]">
                  <span>On-road price</span>
                  <span>₹ 7,75,000</span>
                </div>
              </div>
            </div>
            {sampleNote}
          </div>
        </div>
      </section>

      {/* 6. connected modules and the journey (light blue-white) */}
      <section ref={flow.ref} className="bg-[#f4f7fc] px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className={`flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-solid border-slate-200 bg-white px-5 py-4 ${reveal(flow.seen)}`}>
            <span className="font-hand text-xl text-[#101d3d]">Works with your other modules:</span>
            {connected.map(([Icon, name], i) => (
              <span key={name} style={{ animationDelay: `${i * 0.3}s` }} className="inline-flex animate-bob items-center gap-2 rounded-full bg-slate-50 px-4 py-2 text-sm font-bold text-[#101d3d] shadow-md motion-reduce:animate-none">
                <Icon size={16} className="text-[#e30613]" /> {name}
              </span>
            ))}
          </div>

          <div className="mt-16">
            <Title center seen={flow.seen} eyebrow="THE FULL JOURNEY" text="From enquiry to delivery," mark="entered once." />

            <div className="relative mt-12">
              {/* dotted line with a moving red dot (desktop only) */}
              <svg aria-hidden="true" className="absolute left-0 top-7 hidden h-4 w-full overflow-visible lg:block">
                <line x1="12%" y1="8" x2="88%" y2="8" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 12" />
                <circle cy="8" r="7" fill="#e30613">
                  <animate attributeName="cx" values="12%;88%" dur="4s" repeatCount="indefinite" />
                </circle>
              </svg>

              <div className="relative grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {journey.map(([Icon, name, copy], i) => (
                  <div key={name} style={{ transitionDelay: `${0.2 + i * 0.2}s` }} className={reveal(flow.seen)}>
                    <article className="group box-border h-full rounded-2xl border border-solid border-slate-200 bg-white p-4 text-center sm:rounded-3xl sm:p-6 transition duration-300 hover:-translate-y-2 hover:border-[#e30613] hover:shadow-xl">
                      <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#e30613] text-white transition duration-300 group-hover:scale-110">
                        <Icon size={24} />
                      </span>
                      <h3 className="m-0! mt-4! font-hand text-2xl! text-[#101d3d]!">{name}</h3>
                      <p className="m-0! mt-2! text-sm leading-6 text-slate-600!">{copy}</p>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 text-center">
              <AppLink route="contact" className="inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-4 text-sm font-bold text-white! no-underline transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                Book a demo <ArrowRight size={16} />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}