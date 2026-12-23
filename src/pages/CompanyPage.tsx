import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  CarFront,
  ChevronRight,
  Headphones,
  House,
  Layers,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";
import { AppLink } from "../components/Link";

const showroomMilestones = [
  ["2018", "Started in a single showroom solving real daily bottlenecks."],
  ["2020", "Expanded across sales, workshop, accounts & gate modules."],
  ["2023", "Crossed 1,000+ dealership branches across India."],
  ["2026", "Powering 3,450+ branches on one connected platform."],
];

type TimelineItem = {
  year: string;
  added: string;
  dealers: string;
  branches: string;
  tags: string[];
  more?: string;
  tagLabel: string;
  title: string;
  copy: string;
  side: "left" | "right";
  highlight?: boolean;
};

const timeline: TimelineItem[] = [
  {
    year: "2018",
    added: "+2 NEW",
    dealers: "2",
    branches: "60",
    tags: ["Apex Auto", "City Motors"],
    tagLabel: "FOUNDATION",
    title: "Finance & Showroom ERP",
    copy: "Built inside an active showroom to replace manual registers, hand-written vouchers, and scattered Excel sheets.",
    side: "left",
  },
  {
    year: "2019",
    added: "+2 NEW",
    dealers: "4",
    branches: "130",
    tags: ["Prime Wheels", "Metro Motors"],
    tagLabel: "NEW MODULE",
    title: "Workshop & Stock Control",
    copy: "Connected job cards, spare parts issuance, and chassis-level yard inventory in real time across outlets.",
    side: "right",
  },
  {
    year: "2020",
    added: "+3 NEW",
    dealers: "7",
    branches: "228",
    tags: ["Royal Auto", "Western Motors"],
    more: "+1 more",
    tagLabel: "DMS INTEGRATION",
    title: "DMS & Mobile Sync",
    copy: "Data from the DMS started flowing straight into the ERP — less manual re-entry, fewer billing mistakes.",
    side: "left",
  },
  {
    year: "2021",
    added: "+5 NEW",
    dealers: "12",
    branches: "410",
    tags: ["Patel Motors", "Shubh Motors", "Kamthi Motors"],
    more: "+2 more",
    tagLabel: "NEW PRODUCT",
    title: "Payroll + HRMS (HR Setu)",
    copy: "Attendance, shift rules, incentives, and payroll integrated with the ERP so salary entries post cleanly.",
    side: "right",
  },
  {
    year: "2022",
    added: "+8 NEW",
    dealers: "20",
    branches: "650",
    tags: ["Bhatia Corporation", "Pegasus Motors"],
    more: "+6 more",
    tagLabel: "NEW MODULES",
    title: "Modules built from real dealer problems",
    copy: "Multi-level discount approvals, OTP handovers, gate passes, and audit trails for multi-branch groups.",
    side: "left",
  },
  {
    year: "2023",
    added: "+18 NEW",
    dealers: "38",
    branches: "980",
    tags: ["Horizon Fleet", "Surya Commercial"],
    more: "+16 more",
    tagLabel: "OEM TIE-UP",
    title: "Multi-Brand & Commercial Expansion",
    copy: "Dedicated workflows for cars, two-wheelers, EV showrooms, and commercial fleet dealerships.",
    side: "right",
  },
  {
    year: "2024",
    added: "+22 NEW",
    dealers: "60",
    branches: "1,700",
    tags: ["Vrundavan Auto", "Gujarat Motors"],
    more: "+20 more",
    tagLabel: "BANKING & ALERTS",
    title: "Loan Disbursement & WhatsApp Flow",
    copy: "Automated financier tracking, receipt reconciliation, and instant WhatsApp alerts for approvers and guards.",
    side: "left",
  },
  {
    year: "2025",
    added: "+30 NEW",
    dealers: "90",
    branches: "2,600",
    tags: ["Shreeji Group", "Navrang Auto"],
    more: "+28 more",
    tagLabel: "ANALYTICS",
    title: "Live Leadership Dashboards",
    copy: "Branch-wise bookings, workshop bay load, ageing stock, and cashflow visibility in one screen.",
    side: "right",
  },
  {
    year: "2026",
    added: "CURRENT",
    dealers: "115+",
    branches: "3,450",
    tags: ["Pan-India Network", "20+ OEM Brands"],
    tagLabel: "AI + AUTOMATION",
    title: "Smarter Dealerships Ahead",
    copy: "Predictive service reminders, automated follow-ups, and one unified operating layer for every branch.",
    side: "left",
    highlight: true,
  },
];

const standFor = [
  {
    icon: CarFront,
    title: "Built only for dealerships",
    copy: "Every module comes from a real dealer process, not a generic ERP bent to fit.",
  },
  {
    icon: Layers,
    title: "One platform, no re-entry",
    copy: "Modules share the same data, approvals and user rights, and everything posts to the books.",
  },
  {
    icon: ShieldCheck,
    title: "Control at every step",
    copy: "Multi-level approvals, customer-verified actions, OTP and audit trails stop leakage.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp and mobile first",
    copy: "Alerts arrive on WhatsApp, and approvers, guards and executives work from the app.",
  },
  {
    icon: SlidersHorizontal,
    title: "Configured, not custom-coded",
    copy: "Approval levels, rights and settings are set per dealer, so the system fits how you work.",
  },
  {
    icon: Headphones,
    title: "Support that stays",
    copy: "We handle onboarding and training, and our support line runs Monday to Saturday.",
  },
];

const whenCards = [
  {
    num: "01",
    title: "your accountant calls at month-end",
    copy: "Our support team picks up and sorts it out with them.",
  },
  {
    num: "02",
    title: "a new branch opens",
    copy: "We set up the branch, its users and its approvals.",
  },
  {
    num: "03",
    title: "your policy changes",
    copy: "We change the approval level or rule for you.",
  },
  {
    num: "04",
    title: "a new person joins",
    copy: "We train them on their role.",
  },
];

// Builds a smooth winding road that passes exactly through every year badge.
// ys = vertical centre of each badge, h = total height of the road area.
function buildRoadPath(ys: number[], h: number) {
  if (ys.length < 2 || h <= 0) return "";
  const bulge = 82;
  let d = `M 120 ${ys[0]}`;
  for (let i = 0; i < ys.length - 1; i++) {
    const y1 = ys[i];
    const y2 = ys[i + 1];
    const dy = y2 - y1;
    const side = i % 2 === 0 ? 1 : -1;
    const cx = 120 + side * bulge;
    d += ` C ${cx} ${y1 + dy * 0.3}, ${cx} ${y1 + dy * 0.7}, 120 ${y2}`;
  }
  return d;
}

// Slides a card in from the side when it scrolls into view.
function Reveal({ from, children }: { from: "left" | "right"; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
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
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hidden = from === "left" ? "translate-y-6 md:-translate-x-10 md:translate-y-0" : "translate-y-6 md:translate-x-10 md:translate-y-0";
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        seen ? "translate-x-0 translate-y-0 opacity-100" : `${hidden} opacity-0 motion-reduce:translate-x-0 motion-reduce:opacity-100`
      }`}
    >
      {children}
    </div>
  );
}

export function CompanyPage() {
  const roadWrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const [carPos, setCarPos] = useState({ x: 120, y: 0, angle: 90 });
  const [road, setRoad] = useState<{ h: number; ys: number[]; d: string }>({
    h: 0,
    ys: [],
    d: "",
  });
  const roadRef = useRef(road);
  roadRef.current = road;

  useEffect(() => {
    let rafId = 0;

    const updateCar = () => {
      const wrap = roadWrapRef.current;
      const path = pathRef.current;
      if (!wrap || !path) return;

      const rect = wrap.getBoundingClientRect();
      const trigger = window.innerHeight * 0.5;
      const r = roadRef.current;
      const y0 = r.ys[0] ?? 0;
      const y1 = r.ys[r.ys.length - 1] ?? rect.height;
      const raw = (trigger - rect.top - y0) / Math.max(1, y1 - y0);
      const p = Math.max(0, Math.min(1, raw));
      setProgress(p);

      try {
        const len = path.getTotalLength();
        const dist = p * len;
        const pt = path.getPointAtLength(dist);
        const ptNext = path.getPointAtLength(Math.min(len, dist + 6));
        const angle = (Math.atan2(ptNext.y - pt.y, ptNext.x - pt.x) * 180) / Math.PI;
        setCarPos({ x: pt.x, y: pt.y, angle });
      } catch {
        setCarPos((c) => ({ ...c, y: p * rect.height }));
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateCar);
    };

    updateCar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Measure the badges so the road always spans the full height and passes through each year.
  useEffect(() => {
    const measure = () => {
      const wrap = roadWrapRef.current;
      if (!wrap) return;
      const top = wrap.getBoundingClientRect().top;
      const h = wrap.getBoundingClientRect().height;
      const ys = Array.from(wrap.querySelectorAll<HTMLElement>("[data-badge]")).map((el) => {
        const r = el.getBoundingClientRect();
        return r.top - top + r.height / 2;
      });
      setRoad({ h, ys, d: buildRoadPath(ys, h) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (roadWrapRef.current) ro.observe(roadWrapRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Re-position the car whenever the road shape changes.
  useEffect(() => {
    window.dispatchEvent(new Event("scroll"));
  }, [road.d]);

  // current vertical position of the car (px), between the first and last year badge
  const roadStart = road.ys[0] ?? 0;
  const roadEnd = road.ys[road.ys.length - 1] ?? road.h;
  const curY = roadStart + progress * (roadEnd - roadStart);

  return (
    <div className="bg-white text-[#0b1630]">
      {/* Moving dots animation for the team connector */}
      <style>{`
        @keyframes teamDotSlide {
          0% { left: 6%; opacity: 0; transform: translate(-50%, -50%) scale(0.7); }
          15% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          85% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          100% { left: 94%; opacity: 0; transform: translate(-50%, -50%) scale(0.7); }
        }
        .team-dot-a {
          animation: teamDotSlide 2.4s ease-in-out infinite;
        }
        @keyframes teamDotBack {
          0% { left: 94%; opacity: 0; transform: translate(-50%, -50%) scale(0.7); }
          15% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          85% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          100% { left: 6%; opacity: 0; transform: translate(-50%, -50%) scale(0.7); }
        }
        .team-dot-b {
          animation: teamDotBack 2.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .team-dot-a, .team-dot-b { animation: none; opacity: 1; left: 50%; transform: translate(-50%, -50%); }
        }
      `}</style>

      {/* Breadcrumb */}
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
            <Sparkles size={16} />
            About
          </li>
        </ol>
      </nav>
      {/* 1. HERO */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div className="text-left">
            <h1 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Built for <span className="text-[#e30613]">dealerships.</span>
            </h1>
            <p className="m-0! mt-4! max-w-2xl text-sm leading-7 text-slate-600! sm:text-base!">
              AutoBook has been building connected software for automobile dealerships since 2018 — sales, workshop, accounts, HR and gate on one platform.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <AppLink
                route="contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#e30613] px-6 py-3 text-sm font-bold text-white! no-underline transition hover:bg-[#c80510]"
              >
                Book a free demo <ArrowRight size={16} />
              </AppLink>
              <a
                href="#journey"
                className="inline-flex items-center gap-2 rounded-full border border-solid border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#0b1630]! no-underline transition hover:border-[#0b1630]"
              >
                Explore journey
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#f4f5f8] shadow-sm">
            <img
              src="/brands/TwoWheeler.jpg"
              alt="Automobile dealership showroom floor"
              className="h-64 w-full object-cover sm:h-72"
            />
            <div className="flex items-center justify-between gap-3 border-0 border-t border-slate-200 bg-white px-5 py-3.5 text-xs">
              <span className="font-bold text-[#0b1630]">Pan-India Dealership Network</span>
              <span className="rounded-full bg-red-50 px-2.5 py-1 font-bold text-[#e30613]">Since 2018</span>
            </div>
          </div>
        </div>
      </section>
      {/* 2. STARTED IN A SHOWROOM */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Started in a <span className="text-[#e30613]">showroom.</span>
            </h2>
            <p className="m-0! mt-4! text-sm leading-7 text-slate-600!">
              Every screen in AutoBook started from a real dealership problem — delayed approvals, disconnected stock sheets, and scattered follow-ups across showroom and yard.
            </p>
            <p className="m-0! mt-3! text-sm leading-7 text-slate-600!">
              Today, dealerships across cars, two-wheelers, EVs, and commercial fleets run their daily operations on one simple system.
            </p>
          </div>

          <div className="relative grid gap-3.5 pl-6 before:absolute before:bottom-2 before:left-2 before:top-2 before:w-0.5 before:bg-slate-300">
            {showroomMilestones.map(([year, text]) => (
              <div key={year} className="relative rounded-2xl border border-slate-200 bg-white p-4">
                <span className="absolute -left-[21px] top-5 size-3 rounded-full bg-[#e30613] ring-4 ring-[#f4f5f8]" />
                <span className="inline-block rounded bg-[#f4f5f8] px-2 py-0.5 text-xs font-extrabold text-[#e30613]">
                  {year}
                </span>
                <p className="m-0! mt-1.5! text-xs leading-5 text-slate-700!">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CURVED ROAD TIMELINE WITH SCROLLING BLUE CAR (NO GRAPH) */}
      <section id="journey" className="overflow-x-clip bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#f4f5f8] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b1630]">
              The AutoBook Journey
            </span>
            <h2 className="m-0! mt-3! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              From 2 dealers to 115+, <span className="text-[#e30613]">upgrading every year.</span>
            </h2>
            <p className="m-0! mx-auto! mt-3! max-w-xl text-sm text-slate-600!">
              Scroll up or down to drive along our curved road from 2018 to 2026.
            </p>
          </div>

          <div ref={roadWrapRef} className="relative mx-auto mt-14 max-w-5xl py-4">
            {/* Curved SVG road track (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[260px] -translate-x-1/2 md:block"
            >
              {road.d && (
              <svg
                viewBox={`0 0 240 ${Math.max(road.h, 10)}`}
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
              >
                {/* Road border */}
                <path
                  d={road.d}
                  fill="none"
                  stroke="#d5dae3"
                  strokeWidth="38"
                  strokeLinecap="round"
                />
                {/* Road surface */}
                <path
                  d={road.d}
                  fill="none"
                  stroke="#eef1f6"
                  strokeWidth="32"
                  strokeLinecap="round"
                />
                {/* Center dashed lane */}
                <path
                  d={road.d}
                  fill="none"
                  stroke="#b8c0cf"
                  strokeWidth="2.5"
                  strokeDasharray="10 12"
                  strokeLinecap="round"
                />
                {/* Blue scroll progress */}
                <path
                  ref={pathRef}
                  d={road.d}
                  fill="none"
                  stroke="#e30613"
                  strokeWidth="6"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - progress}
                  opacity={progress > 0.002 ? 1 : 0}
                />

                {/* Smooth top-view car */}
                <g opacity={progress > 0.002 ? 1 : 0} transform={`translate(${carPos.x}, ${carPos.y}) rotate(${carPos.angle})`}>
                  <circle r="24" fill="#fee2e2" opacity="0.8">
                    <animate attributeName="r" values="21;28;21" dur="1.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.9;0.35;0.9" dur="1.6s" repeatCount="indefinite" />
                  </circle>
                  <rect
                    x="-16"
                    y="-9.5"
                    width="32"
                    height="19"
                    rx="7"
                    fill="#e30613"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  {/* Windshield & roof */}
                  <rect x="-7" y="-6.5" width="14" height="13" rx="3" fill="#ffffff" />
                  <rect x="-3" y="-5" width="6" height="10" rx="2" fill="#fecaca" />
                  {/* Headlights */}
                  <rect x="12" y="-7" width="3.5" height="4" rx="1" fill="#fde047" />
                  <rect x="12" y="3" width="3.5" height="4" rx="1" fill="#fde047" />
                </g>
              </svg>
              )}
            </div>

            {/* Mobile vertical road */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-5 top-0 w-3.5 -translate-x-1/2 rounded-full bg-slate-200 md:hidden"
            >
              <div
                style={{ height: `${curY}px` }}
                className="w-full rounded-full bg-[#e30613]"
              />
            </div>

            {/* Timeline cards */}
            <div className="relative z-10 grid gap-8 md:gap-10">
              {timeline.map((item, idx) => {
                const isLeft = item.side === "left";
                return (
                  <div
                    key={item.year}
                    className="relative grid items-center pl-12 md:grid-cols-[1fr_190px_1fr] md:pl-0"
                  >
                    {/* Milestone year badge */}
                    <div
                      aria-hidden="true"
                      data-badge
                      className={`absolute left-5 top-1/2 z-20 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#e30613] text-[10px] font-extrabold text-[#0b1630] shadow-sm md:static md:col-start-2 md:mx-auto md:size-12 md:translate-x-0 md:translate-y-0 md:text-xs transition-all duration-500 ${
                        progress > 0.002 && curY >= (road.ys[idx] ?? Infinity) - 4
                          ? "scale-110 bg-[#e30613] text-white"
                          : "bg-white"
                      }`}
                    >
                      {item.year}
                    </div>

                    <div
                      className={
                        isLeft
                          ? "md:col-start-1 md:row-start-1"
                          : "md:col-start-3 md:row-start-1"
                      }
                    >
                      <Reveal from={isLeft ? "left" : "right"}>
<article
                        className={`rounded-2xl border p-5 text-left shadow-sm ${
                          item.highlight
                            ? "border-[#e30613] bg-red-50"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-hand text-xl font-bold text-[#e30613]">
                            {item.year}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                              item.highlight
                                ? "bg-[#e30613] text-white"
                                : "bg-[#f4f5f8] text-[#0b1630]"
                            }`}
                          >
                            {item.added}
                          </span>
                        </div>

                        <div className="mt-2.5 flex items-baseline gap-6">
                          <div>
                            <b className="block text-2xl font-extrabold leading-none text-[#0b1630]">
                              {item.dealers}
                            </b>
                            <span className="mt-1 block text-[11px] font-medium text-slate-500">
                              dealer groups
                            </span>
                          </div>
                          <div>
                            <b className="block text-2xl font-extrabold leading-none text-[#e30613]">
                              {item.branches}
                            </b>
                            <span className="mt-1 block text-[11px] font-medium text-slate-500">
                              branches
                            </span>
                          </div>
                        </div>

                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-[#f4f5f8] px-2.5 py-1 text-[10px] font-semibold text-slate-700"
                            >
                              {tag}
                            </span>
                          ))}
                          {item.more && (
                            <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold text-[#e30613]">
                              {item.more}
                            </span>
                          )}
                        </div>

                        <div className="mt-4 rounded-xl border border-slate-200 bg-[#f4f5f8] p-3.5">
                          <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0b1630]">
                            {item.tagLabel}
                          </span>
                          <h3 className="m-0! mt-1.5! font-hand text-lg! text-[#0b1630]!">
                            {item.title}
                          </h3>
                          <p className="m-0! mt-1! text-xs leading-5 text-slate-600!">
                            {item.copy}
                          </p>
                        </div>
                      </article>
</Reveal>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE STAND FOR */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="m-0! text-center font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
            What we <span className="text-[#e30613]">stand for.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {standFor.map(({ icon: Icon, title, copy }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="m-0! font-hand text-xl! text-[#0b1630]!">{title}</h3>
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f5f8] text-[#0b1630]">
                    <Icon size={18} />
                  </span>
                </div>
                <p className="m-0! mt-3! text-xs leading-6 text-slate-600!">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR TEAM WORKS AS YOUR TEAM — MOVING BLUE DOT CONNECTOR */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f4f5f8] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b1630]">
              <Sparkles size={12} /> Your Team · Our Team
            </span>
            <h2 className="m-0! mt-3! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Our team works as <span className="text-[#e30613]">your team.</span>
            </h2>
            <p className="m-0! mx-auto! mt-3! max-w-2xl text-sm leading-6 text-slate-600!">
              You don&apos;t get a ticket number. You get people who know your dealership and coordinate with your people, department by department, every working day.
            </p>
          </div>

          <div className="mt-10 grid items-center gap-5 lg:grid-cols-[1fr_170px_1fr]">
            {/* Left Blue Card */}
            <div className="rounded-2xl border border-slate-200 bg-[#f4f5f8] p-6 text-[#0b1630]">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#e30613]">
                Your Dealership
              </span>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Owner / GM",
                  "Accounts",
                  "Sales team & DSEs",
                  "HR & payroll",
                  "Workshop",
                  "Gate & security",
                ].map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0b1630]"
                  >
                    <span className="mr-1.5 inline-block size-1.5 rounded-full bg-[#e30613]" />
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Two dashed lines with moving red dots */}
            <div className="relative h-16 lg:h-20">
              <span className="absolute left-0 right-0 top-[28%] block border-0 border-t-2 border-dashed border-slate-300" />
              <span className="absolute left-0 right-0 top-[72%] block border-0 border-t-2 border-dashed border-slate-300" />
              <span className="team-dot-a absolute top-[28%] block size-3 rounded-full bg-[#e30613] ring-4 ring-red-100" />
              <span className="team-dot-a absolute top-[28%] block size-3 rounded-full bg-[#e30613] ring-4 ring-red-100" style={{ animationDelay: "1.2s" }} />
              <span className="team-dot-b absolute top-[72%] block size-3 rounded-full bg-[#0b1630] ring-4 ring-slate-200" />
              <span className="team-dot-b absolute top-[72%] block size-3 rounded-full bg-[#0b1630] ring-4 ring-slate-200" style={{ animationDelay: "1.2s" }} />
              <span className="absolute left-1/2 top-1/2 z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-solid border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-[#0b1630] shadow-sm">
                <Users size={12} className="text-[#e30613]" /> One team
              </span>
            </div>

            {/* Right Blue-Tinted Card */}
            <div className="rounded-2xl bg-[#0b1630] p-6 text-white">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-300">
                AutoBook Team
              </span>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Implementation team", "Support desk", "Trainers", "Product & developers"].map(
                  (team) => (
                    <span
                      key={team}
                      className="rounded-full border border-solid border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white"
                    >
                      <span className="mr-1.5 inline-block size-1.5 rounded-full bg-[#e30613]" />
                      {team}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whenCards.map((card) => (
              <div key={card.title} className="rounded-2xl border border-slate-200 bg-[#f4f5f8] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#e30613]">
                    When
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-[#0b1630]">
                    {card.num}
                  </span>
                </div>
                <h3 className="m-0! mt-2! font-hand text-lg! text-[#0b1630]!">{card.title}</h3>
                <p className="m-0! mt-1.5! text-xs leading-5 text-slate-600!">{card.copy}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <AppLink
              route="contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition hover:bg-[#c80510]"
            >
              Book a free demo <ArrowRight size={16} />
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}