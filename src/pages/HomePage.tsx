import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Package,
  Users,
  Wrench,
  BarChart3,
  MessageCircle,
  CarFront,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  User,
  Phone,
  Building2,
  MapPin,
  LayoutGrid,
  MessageSquare,
  Send,
  MonitorPlay,
  GraduationCap,
  Headset,
  ShieldCheck,
  CalendarCheck,
  FileText,
} from "lucide-react";

import { brandLogos } from "../data/navigation";
import { AppLink } from "../components/Link";
import { CarIntro, introSkipped, type HeroPhase } from "../components/CarIntro";
import { HeroSection } from "../components/HeroSection";
import { BrandMarquee } from "../components/BrandMarquee";
import { IndiaReach } from "../components/IndiaReach";
import { ShowroomCalculator } from "../components/ShowroomCalculator";
import { ModuleShowcase } from "../components/ModuleShowcase";
import { AnywhereSection } from "../components/AnywhereSection";
import { AiRobotSection } from "../components/AiRobotSection";
import { apiCreate } from "../api";

const modules = [
  [
    Users,
    "CRM",
    "Capture enquiries from walk-ins, calls and digital channels. Keep customer history and follow-ups in one place.",
  ],
  [
    Package,
    "ERP",
    "Manage vehicle and spare inventory, billing, invoices and stock valuation with real-time control.",
  ],
  [
    Wrench,
    "Workshop",
    "Create digital job cards, allocate technicians, track parts and manage every service update.",
  ],
  [
    BarChart3,
    "HRMS",
    "Track attendance, incentives, salaries and role-based access across your team.",
  ],
] as const;
export function HomePage() {
  // "wait": hidden behind the intro, "rise": slides up, "still": no animation
  const [phase, setPhase] = useState<HeroPhase>(() =>
    introSkipped() ? "still" : "wait",
  );
  return (
    <>
      <CarIntro onReveal={setPhase}>
        <BrandMarquee />
      </CarIntro>
      <HeroSection phase={phase} />
      <BrandMarquee />
      <ResultsCounter />
      <IndiaReach />
      <ShowroomCalculator />
      <ModuleShowcase />
      <GlanceSection />
      <AnywhereSection />
      <AiRobotSection />
      <JourneySection />
      <ModulesSection />
      <Testimonials />
      <EnquirySection />
      <CtaSection />
    </>
  );
}
// becomes true when the section scrolls into view (used by all animated sections)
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
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return { ref, seen };
}

// classes for the "slide up" animation
const reveal = (seen: boolean) =>
  `transition duration-700 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`;

// small label + handwriting heading with a red line that draws itself
function SectionTitle({
  eyebrow,
  text,
  mark,
  seen,
  dark = false,
}: {
  eyebrow: string;
  text: string;
  mark: string;
  seen: boolean;
  dark?: boolean;
}) {
  return (
    <div className={reveal(seen)}>
      <p
        className={`m-0! text-xs font-bold tracking-[0.2em] ${dark ? "text-[#ffd65a]!" : "text-[#003399]!"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`m-0! mt-4! font-hand text-4xl! leading-tight! md:text-5xl! ${dark ? "text-white!" : "text-[#101d3d]!"}`}
      >
        {text}{" "}
        <span
          className={`relative inline-block ${dark ? "text-[#7ea6ff]" : "text-[#003399]"}`}
        >
          {mark}
          <svg
            viewBox="0 0 300 16"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute -bottom-2 left-0 h-3 w-full"
          >
            <path
              d="M4 11C80 3 210 2 296 9"
              pathLength="1"
              fill="none"
              stroke="#e30613"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="1"
              style={{
                strokeDashoffset: seen ? 0 : 1,
                transition: "stroke-dashoffset 1s ease 0.7s",
              }}
            />
          </svg>
        </span>
      </h2>
    </div>
  );
}

const glancePoints = [
  "Vehicle sales, service and inventory in one system",
  "GST-ready billing and real-time reporting",
  "Cloud access from the showroom, office or on the move",
];

function GlanceSection() {
  const { ref, seen } = useSeen();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#0b1630] px-4 py-16 md:py-24"
    >
      {/* soft glowing lights */}
      <div className="absolute -left-24 top-0 size-80 animate-pulse rounded-full bg-[#2563eb]/25 blur-3xl motion-reduce:animate-none" />
      <div className="absolute -right-24 bottom-0 size-80 animate-pulse rounded-full bg-[#e30613]/20 blur-3xl motion-reduce:animate-none" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <SectionTitle
          dark
          seen={seen}
          eyebrow="OUR PRODUCTS AT A GLANCE"
          text="Comprehensive solutions designed to simplify your"
          mark="business operations."
        />

        <div>
          <p className="m-0! text-base leading-7 text-slate-300!">
            From the first enquiry through delivery and service, AutoBook keeps
            every dealership operation connected, transparent and easy to
            manage.
          </p>

          <ul className="m-0 mt-6 grid list-none gap-3 p-0">
            {glancePoints.map((point, i) => (
              <li
                key={point}
                style={{ transitionDelay: `${0.3 + i * 0.2}s` }}
                className={reveal(seen)}
              >
                <div className="flex items-center gap-3 rounded-2xl border border-solid border-white/10 bg-white/5 p-4 text-sm text-white transition duration-300 hover:translate-x-2 hover:border-[#e30613] hover:bg-white/10">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e30613] font-bold">
                    ✓
                  </span>
                  {point}
                </div>
              </li>
            ))}
          </ul>

          <AppLink
            route="platform"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e30613] px-6 py-3 text-sm font-bold text-white! no-underline transition duration-300 hover:-translate-y-1"
          >
            Explore the platform <ArrowRight size={16} />
          </AppLink>
        </div>
      </div>
    </section>
  );
}

function ModulesSection() {
  const { ref, seen } = useSeen();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#0b1630] px-4 py-16 md:py-24"
    >
      <div className="absolute -right-24 top-0 size-80 animate-pulse rounded-full bg-[#2563eb]/25 blur-3xl motion-reduce:animate-none" />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionTitle
              dark
              seen={seen}
              eyebrow="4 POWERFUL MODULES"
              text="Everything your dealership needs to"
              mark="run better."
            />
          </div>
          <AppLink
            route="solutions"
            className="inline-flex items-center gap-2 rounded-full bg-[#e30613] px-6 py-3 text-sm font-bold text-white! no-underline transition duration-300 hover:-translate-y-1"
          >
            See all solutions <ArrowRight size={16} />
          </AppLink>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map(([Icon, title, text], i) => (
            <div
              key={title}
              style={{ transitionDelay: `${i * 0.15}s` }}
              className={reveal(seen)}
            >
              <article className="group box-border h-full rounded-2xl border border-solid border-white/10 bg-white/5 p-6 text-white transition duration-300 hover:-translate-y-2 hover:border-[#e30613] hover:bg-white/10">
                <span className="grid size-12 place-items-center rounded-xl bg-[#e30613] transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Icon size={23} />
                </span>
                <h3 className="m-0! mt-5! font-hand text-2xl! text-white!">
                  {title}
                </h3>
                <p className="m-0! mt-3! text-sm leading-6 text-slate-300!">
                  {text}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CountUp({
  value,
  suffix,
  start,
}: {
  value: number;
  suffix: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - started) / 1800, 0), 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, start]);

  return (
    <>
      {count.toLocaleString("en-IN")}
      {suffix}
    </>
  );
}

const stats = [
  { value: 73, suffix: "+", label: "registered businesses", barWidth: "w-14" },
  { value: 800, suffix: "+", label: "customer reviews", barWidth: "w-20" },
  {
    value: 30,
    suffix: " min",
    label: "support response time",
    barWidth: "w-12",
  },
  { value: 70, suffix: "%", label: "efficiency improvement", barWidth: "w-16" },
];

function ResultsCounter() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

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
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="results-counter relative overflow-hidden bg-[#090d16] py-20 text-white"
    >
      {/* Subtle dot matrix background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Interactive mouse spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(227, 6, 19, 0.16), transparent 65%)`,
        }}
      />

      {/* Top & bottom laser beams */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="counterBeam">
            <stop offset="0" stopColor="#e30613" stopOpacity="0" />
            <stop offset="0.5" stopColor="#e30613" />
            <stop offset="1" stopColor="#e30613" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="counterShine">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.07" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="28%" height="100%" fill="url(#counterShine)">
          <animate
            attributeName="x"
            values="-28%;100%"
            dur="6s"
            repeatCount="indefinite"
          />
        </rect>
        <rect width="36%" height="2.5" fill="url(#counterBeam)">
          <animate
            attributeName="x"
            values="-36%;100%"
            dur="3.2s"
            repeatCount="indefinite"
          />
        </rect>
        <rect
          y="100%"
          width="36%"
          height="2.5"
          transform="translate(0 -2.5)"
          fill="url(#counterBeam)"
        >
          <animate
            attributeName="x"
            values="100%;-36%"
            dur="3.2s"
            repeatCount="indefinite"
          />
        </rect>
      </svg>

      <div className="container relative z-10 mx-auto max-w-6xl px-4">
        {/* Badge / Eyebrow with Kalam Handwritten Font */}
        <div className="mb-10 flex justify-center">
          <p
            style={{ fontFamily: "'Kalam', cursive" }}
            className={`inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-6 py-2 text-lg font-bold text-slate-200 backdrop-blur-md transition-all duration-700 sm:text-2xl ${
              seen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
            }`}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e30613] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#e30613]" />
            </span>
            Numbers that reflect our success.
          </p>
        </div>

        {/* Glass cards grid */}
        <div className="counter-grid grid grid-cols-2! gap-3 sm:gap-6 lg:grid-cols-4!">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{ transitionDelay: `${i * 120}ms` }}
              className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8 text-center backdrop-blur-md transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#e30613]/60 hover:bg-white/[0.06] hover:shadow-[0_14px_40px_-12px_rgba(227,6,19,0.35)] ${
                seen
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-8 scale-95 opacity-0"
              }`}
            >
              {/* Top accent gradient line on hover */}
              <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] scale-x-0 bg-gradient-to-r from-transparent via-[#e30613] to-transparent transition-transform duration-500 group-hover:scale-x-100" />

              {/* Corner subtle glow */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#e30613]/0 blur-2xl transition-all duration-500 group-hover:bg-[#e30613]/20" />

              <b className="relative z-10 text-4xl font-extrabold tracking-tight text-white transition-transform duration-300 group-hover:scale-105 sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} start={seen} />
              </b>

              <span className="relative z-10 mt-2 text-sm font-medium text-slate-400 transition-colors duration-300 group-hover:text-slate-200">
                {stat.label}
              </span>

              {/* Animated indicator bar */}
              <div className="relative z-10 mt-5 h-1 w-20 overflow-hidden rounded-full bg-white/10">
                <i
                  style={{
                    transitionDelay: seen ? `${350 + i * 140}ms` : "0ms",
                  }}
                  className={`block h-full rounded-full bg-gradient-to-r from-[#e30613] to-[#ff4d58] transition-all duration-1000 ease-out group-hover:w-full ${
                    seen ? stat.barWidth : "w-0"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// put your WhatsApp number here: country code + number, without "+" or spaces
const ENQUIRY_WHATSAPP = "91XXXXXXXXXX";

const enquiryPoints = [
  [
    MonitorPlay,
    "Free product demo",
    "See AutoBook working for your own showroom",
  ],
  [
    LayoutGrid,
    "Right modules for you",
    "Guidance on CRM, ERP, Workshop and HRMS",
  ],
  [
    GraduationCap,
    "Setup and training",
    "Our team helps your staff get started",
  ],
] as const;

// label above, icon inside the box on the left
const labelFieldClass =
  "box-border w-full min-w-0 rounded-xl border border-solid border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-[#101d3d] outline-none transition focus:border-[#e30613] focus:bg-white";

function LabeledField({
  icon: Icon,
  label,
  wide = false,
  top = false,
  children,
}: {
  icon: typeof User;
  label: string;
  wide?: boolean;
  top?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={`grid gap-1.5 ${wide ? "sm:col-span-2" : ""}`}>
      <span className="text-xs font-bold text-slate-700">{label}</span>
      <span className="relative block">
        <Icon
          size={18}
          className={`pointer-events-none absolute left-4 text-[#e30613] ${top ? "top-3.5" : "top-1/2 -translate-y-1/2"}`}
        />
        {children}
      </span>
    </label>
  );
}

function EnquirySection() {
  const { ref, seen } = useSeen();

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;

    // Store form reference before async operation
    const form = e.currentTarget;
    const data = new FormData(form);

    const enquiryData = {
      name: String(data.get("name") || "").trim(),
      mobile: String(data.get("mobile") || "").trim(),
      dealership: String(data.get("dealership") || "").trim(),
      city: String(data.get("city") || "").trim(),
      module: String(data.get("module") || "All modules"),
      message: String(data.get("message") || "").trim(),
    };

    setSubmitting(true);
    setSent(false);
    setErrorMessage("");

    try {
      // Save enquiry in PostgreSQL
      await apiCreate("/api/enquiries", enquiryData);

      // Prepare WhatsApp message
      const whatsappMessage = [
        "New enquiry from the AutoBook website",
        `Name: ${enquiryData.name}`,
        `Mobile: ${enquiryData.mobile}`,
        `Dealership: ${enquiryData.dealership}`,
        `City: ${enquiryData.city}`,
        `Interested in: ${enquiryData.module}`,
        `Message: ${enquiryData.message || "-"}`,
      ].join("\n");

      window.open(
        `https://wa.me/${ENQUIRY_WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`,
        "_blank",
        "noopener",
      );

      setSent(true);
      form.reset();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Failed to submit enquiry. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#0b1630] px-4 py-16 md:py-24"
    >
      {/* soft glowing lights */}
      <div className="absolute -left-24 top-0 size-80 animate-pulse rounded-full bg-[#2563eb]/25 blur-3xl motion-reduce:animate-none" />
      <div className="absolute -right-24 bottom-0 size-80 animate-pulse rounded-full bg-[#e30613]/20 blur-3xl motion-reduce:animate-none" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionTitle
            dark
            seen={seen}
            eyebrow="ENQUIRY"
            text="Let’s talk about your"
            mark="dealership."
          />
          <p className="m-0! mt-8! text-base leading-7 text-slate-300!">
            Share a few details and our team will show you how AutoBook fits
            your showroom and workshop.
          </p>

          <ul className="m-0 mt-6 grid list-none gap-3 p-0">
            {enquiryPoints.map(([Icon, title, text], i) => (
              <li
                key={title}
                style={{ transitionDelay: `${0.3 + i * 0.2}s` }}
                className={reveal(seen)}
              >
                <div className="group flex items-center gap-4 rounded-2xl border border-solid border-white/10 bg-white/5 p-4 transition duration-300 hover:translate-x-2 hover:border-[#e30613] hover:bg-white/10">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e30613] text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={22} />
                  </span>
                  <div>
                    <b className="block text-sm text-white">{title}</b>
                    <span className="mt-1 block text-xs text-slate-300">
                      {text}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Headset size={16} className="text-[#ffd65a]" /> 30 min support
              response
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#ffd65a]" /> Your details
              stay private
            </span>
          </div>
        </div>

        <div className={reveal(seen)}>
          <form
            onSubmit={handleSubmit}
            onChange={() => setSent(false)}
            className="relative grid gap-4 rounded-3xl bg-white p-6 pt-12 shadow-2xl sm:grid-cols-2 md:p-8 md:pt-12"
          >
            {/* floating icon on top of the form */}
            <span className="absolute -top-7 left-1/2 grid size-14 -translate-x-1/2 animate-bounce place-items-center rounded-full bg-[#e30613] text-white shadow-lg motion-reduce:animate-none">
              <Send size={24} />
            </span>

            <LabeledField icon={User} label="Your name *">
              <input
                name="name"
                required
                autoComplete="name"
                placeholder="Your name"
                className={labelFieldClass}
              />
            </LabeledField>
            <LabeledField icon={Phone} label="Mobile number *">
              <input
                name="mobile"
                required
                type="tel"
                inputMode="numeric"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                title="Enter a 10-digit mobile number"
                autoComplete="tel-national"
                placeholder="10-digit mobile number"
                className={labelFieldClass}
              />
            </LabeledField>
            <LabeledField icon={Building2} label="Dealership name *">
              <input
                name="dealership"
                required
                autoComplete="organization"
                placeholder="Dealership name"
                className={labelFieldClass}
              />
            </LabeledField>
            <LabeledField icon={MapPin} label="City *">
              <input
                name="city"
                required
                autoComplete="address-level2"
                placeholder="City"
                className={labelFieldClass}
              />
            </LabeledField>
            <LabeledField icon={LayoutGrid} label="Interested module" wide>
              <select name="module" className={labelFieldClass}>
                <option>All modules</option>
                <option>CRM</option>
                <option>ERP</option>
                <option>Workshop</option>
                <option>HRMS</option>
              </select>
            </LabeledField>
            <LabeledField
              icon={MessageSquare}
              label="Your message (optional)"
              wide
              top
            >
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us what you need"
                className={`${labelFieldClass} resize-y font-[inherit]`}
              />
            </LabeledField>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#e30613] px-6 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
            >
              <MessageCircle size={18} />
              {submitting ? "Submitting..." : "Send enquiry on WhatsApp"}
            </button>
            <p
              role="status"
              className="m-0! text-center text-xs text-slate-500! sm:col-span-2"
            >
              {submitting
                ? "Saving your enquiry..."
                : sent
                  ? "Enquiry saved successfully! Please press Send in WhatsApp to complete your enquiry."
                  : errorMessage ||
                    "Your details will be shared with us through WhatsApp."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
function CtaSection() {
  const { ref, seen } = useSeen();
  const card =
    "group box-border flex h-full flex-col rounded-3xl border border-solid p-6 text-left no-underline transition duration-300 hover:-translate-y-2 hover:shadow-xl";

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-white px-4 py-16 text-center md:py-24"
    >
      <div className="relative mx-auto max-w-5xl">
        <SectionTitle
          seen={seen}
          eyebrow="READY WHEN YOU ARE"
          text="Let’s map AutoBook to"
          mark="your dealership."
        />
        <p className="m-0! mt-6! text-base text-slate-600!">
          Pick whatever is easiest for you.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div style={{ transitionDelay: "0.2s" }} className={reveal(seen)}>
            <AppLink
              route="contact"
              className={`${card} border-[#e30613] bg-[#e30613] text-white`}
            >
              <CalendarCheck size={28} />
              <b className="mt-4 block text-lg">Book a free demo</b>
              <span className="mt-2 block text-sm leading-6 text-white/90">
                See AutoBook working on a process like yours.
              </span>
            </AppLink>
          </div>

          <div style={{ transitionDelay: "0.4s" }} className={reveal(seen)}>
            <a
              href="https://wa.me/917069137473"
              target="_blank"
              rel="noopener noreferrer"
              className={`${card} border-slate-200 bg-white text-[#101d3d] hover:border-[#16a34a]`}
            >
              <MessageCircle size={28} className="text-[#16a34a]" />
              <b className="mt-4 block text-lg">WhatsApp us</b>
              <span className="mt-2 block text-sm leading-6 text-slate-600">
                +91 70691 37473 · we reply there first.
              </span>
            </a>
          </div>

          <div style={{ transitionDelay: "0.6s" }} className={reveal(seen)}>
            <AppLink
              route="pricing"
              className={`${card} border-slate-200 bg-white text-[#101d3d] hover:border-[#e30613]`}
            >
              <FileText size={28} className="text-[#e30613]" />
              <b className="mt-4 block text-lg">Get the price list</b>
              <span className="mt-2 block text-sm leading-6 text-slate-600">
                Clear pricing for your modules and branches.
              </span>
            </AppLink>
          </div>
        </div>

        <p className="m-0! mt-8! text-sm text-slate-500!">
          Or call{" "}
          <a
            href="tel:+919081540775"
            className="font-bold text-[#101d3d] no-underline"
          >
            +91 90815 40775
          </a>
        </p>
      </div>
    </section>
  );
}

function JourneySection() {
  const { ref, seen } = useSeen();
  const steps: [typeof MessageCircle, string, string, string][] = [
    [
      MessageCircle,
      "01",
      "Capture every conversation",
      "Bring calls, walk-ins, WhatsApp enquiries and website leads into one focused queue.",
    ],
    [
      CarFront,
      "02",
      "Guide the buying journey",
      "Give every advisor the history, next action and vehicle context they need.",
    ],
    [
      ClipboardCheck,
      "03",
      "Keep ownership connected",
      "Turn delivery into a longer relationship with timely service and care.",
    ],
  ];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-white px-4 py-16 text-center md:py-24"
    >
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle
          seen={seen}
          eyebrow="FROM FIRST HELLO TO LOYALTY"
          text="A better customer journey,"
          mark="at every turn."
        />
        <p className="m-0! mx-auto! mt-6! max-w-2xl text-base leading-7 text-slate-600!">
          Your teams see one connected story, while customers get the responsive
          experience they remember.
        </p>

        <div className="relative mt-12">
          {/* dotted line with a moving red dot (desktop only) */}
          <svg
            aria-hidden="true"
            className="mb-5 hidden h-4 w-full overflow-visible md:block"
          >
            <line
              x1="16%"
              y1="8"
              x2="84%"
              y2="8"
              stroke="#cbd5e1"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="0 12"
            />
            <circle cy="8" r="7" fill="#e30613">
              <animate
                attributeName="cx"
                values="16%;84%"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>

          <div className="relative grid gap-6 md:grid-cols-3">
            {steps.map(([StepIcon, number, title, text], i) => (
              <div
                key={number}
                style={{ transitionDelay: `${0.2 + i * 0.2}s` }}
                className={reveal(seen)}
              >
                <article className="group box-border h-full rounded-3xl border border-solid border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-2 hover:border-[#e30613] hover:shadow-xl">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#101d3d] text-white transition duration-300 group-hover:bg-[#e30613]">
                    <StepIcon size={24} />
                  </span>
                  <span className="mt-4 block text-xs font-bold tracking-[0.2em] text-[#e30613]">
                    STEP {number}
                  </span>
                  <h3 className="m-0! mt-3! font-hand text-2xl! text-[#101d3d]!">
                    {title}
                  </h3>
                  <p className="m-0! mt-3! text-sm leading-6 text-slate-600!">
                    {text}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* brand logos that keep moving */}
        <div className="mt-16">
          <p className="m-0! mb-8! text-xs font-bold tracking-[0.16em] text-slate-500!">
            BUILT FOR DEALERSHIPS OF INDIA'S LEADING BRANDS
          </p>
          <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[
                ...brandLogos,
                ...brandLogos,
                ...brandLogos,
                ...brandLogos,
                ...brandLogos,
                ...brandLogos,
              ].map((logo, i) => (
                <div
                  key={`${logo}-${i}`}
                  className="shrink-0 pr-12 md:pr-20"
                  aria-hidden={i >= brandLogos.length}
                >
                  <img
                    src={`/brands/${logo}.webp`}
                    alt={logo}
                    className="block h-14 w-24 object-contain md:h-20 md:w-32"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  [
    "We switched to AutoBook in 2022. Since it is cloud-based, financial dashboards update in real time and help us make faster decisions.",
    "Nainesh Acharya",
    "AutoBook customer",
  ],
  [
    "Wonderful software. We have been using their services and it is extremely professional and hassle-free.",
    "CA Rahul Mistry",
    "AutoBook customer",
  ],
  [
    "AutoBook has transformed our business operations. The GST filing feature is incredibly easy and saves us hours every month.",
    "Bhargav Navadiya",
    "AutoBook customer",
  ],
];

function Testimonials() {
  const { ref, seen } = useSeen();
  const [active, setActive] = useState(0);

  // next review every 5 seconds (timer restarts after a click)
  useEffect(() => {
    const timer = window.setTimeout(
      () => setActive((active + 1) % testimonials.length),
      5000,
    );
    return () => window.clearTimeout(timer);
  }, [active]);

  const [quote, name, role] = testimonials[active];
  const move = (step: number) =>
    setActive((active + step + testimonials.length) % testimonials.length);
  const arrow =
    "grid size-11 cursor-pointer place-items-center rounded-full border border-solid border-slate-300 bg-white p-0 text-[#101d3d] transition hover:border-[#e30613] hover:bg-[#e30613] hover:text-white";

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#f4f7fc] px-4 py-16 md:py-24"
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionTitle
              seen={seen}
              eyebrow="TESTIMONIALS"
              text="Trusted by businesses that want to"
              mark="work smarter."
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => move(-1)}
              className={arrow}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => move(1)}
              className={arrow}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          className={`mt-10 grid gap-5 lg:grid-cols-[1.6fr_1fr] ${reveal(seen)}`}
        >
          <div className="rounded-3xl bg-white p-7 shadow-lg md:p-10">
            <div key={name} className="animate-rise">
              <span className="block h-10 font-hand text-7xl leading-none text-[#e30613]">
                “
              </span>
              <p className="m-0! mt-4! text-lg leading-8 text-[#101d3d]! md:text-xl">
                {quote}
              </p>
              <b className="mt-6 block text-[#101d3d]">{name}</b>
              <small className="text-slate-500">{role}</small>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-3xl bg-[#101d3d] p-7 text-center">
            <div
              key={name}
              className="grid size-20 animate-rise place-items-center rounded-full bg-[#e30613] text-2xl font-bold text-white"
            >
              {name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
            <p className="m-0! mt-5! font-hand text-2xl text-white!">
              “Smart, simple and powerful software for every dealership day.”
            </p>
            <div className="mt-6 flex gap-2">
              {testimonials.map((item, index) => (
                <button
                  type="button"
                  key={item[1]}
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={index === active}
                  onClick={() => setActive(index)}
                  className={`h-2.5 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ${index === active ? "w-8 bg-[#e30613]" : "w-2.5 bg-white/40"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
