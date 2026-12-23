import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CarFront,
  ChevronRight,
  House,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import { AppLink } from "../components/Link";

// Change these two values to your real hiring email and office city.
const CAREERS_EMAIL = "careers@autobook.in";
const OFFICE_CITY = "India";

const reasons = [
  {
    icon: CarFront,
    title: "Work on a real product",
    copy: "You build the dealership software that dealer groups use every day, not one-off client work.",
  },
  {
    icon: Users,
    title: "See your work used",
    copy: "Thousands of people across many branches use AutoBook daily, so what you ship gets used.",
  },
  {
    icon: MapPin,
    title: `Based in ${OFFICE_CITY}`,
    copy: "Our team sits close to the dealers we build for, so feedback reaches you fast.",
  },
  {
    icon: Layers,
    title: "Many problems, one platform",
    copy: "Sales, finance, HR, purchase, service and gate: there is always something new to learn.",
  },
  {
    icon: MessageCircle,
    title: "Close to the customer",
    copy: "Our team works with dealers directly, from demos to onboarding and support.",
  },
];

const roles = [
  { title: "Full-stack developer", team: "Engineering" },
  { title: "Frontend developer", team: "Engineering" },
  { title: "Android developer", team: "Engineering" },
  { title: "QA engineer", team: "Quality" },
  { title: "UI/UX designer", team: "Design" },
];

// reveals a block when it scrolls into view
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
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
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`h-full w-full transition-all duration-700 ease-out motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      }`}
    >
      {children}
    </div>
  );
}

// heading word with a soft red highlight behind it
function Mark({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="absolute inset-x-0 bottom-1 -z-0 block h-3 rounded-full bg-red-100 md:h-4" />
      <span className="relative text-[#e30613]">{children}</span>
    </span>
  );
}

export function CareersPage() {
  return (
    <div className="bg-white text-[#0b1630]">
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
            <Briefcase size={16} />
            Careers
          </li>
        </ol>
      </nav>
      {/* 1. HERO — white */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e30613]">
              <i className="block h-0.5 w-6 bg-[#e30613]" />
              Careers
              <i className="block h-0.5 w-6 bg-[#e30613]" />
            </span>
            <h1 className="m-0! mt-3! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-6xl!">
              Build what India&apos;s <Mark>dealerships</Mark> run on.
            </h1>
            <p className="m-0! mx-auto! mt-4! max-w-xl text-sm leading-7 text-slate-600! sm:text-base!">
              Join the team behind AutoBook, the dealership operating system used by dealer groups across the country.
            </p>
            <a
              href="#open-roles"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white! no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
            >
              See open roles <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* 2. WHY WORK HERE — gray */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="m-0! text-center font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Why work <Mark>here.</Mark>
            </h2>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
            {reasons.map(({ icon: Icon, title, copy }, i) => (
              <div key={title} className="flex w-[calc(50%-0.375rem)] min-w-0 sm:w-[calc(33.333%-0.75rem)]">
                <Reveal delay={i * 80}>
                  <div className="group h-full rounded-2xl border border-solid border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-md sm:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="m-0! font-hand text-base! font-bold! leading-snug text-[#0b1630]! sm:text-lg!">{title}</h3>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-red-50 text-[#e30613] transition duration-300 group-hover:bg-[#e30613] group-hover:text-white sm:size-9">
                        <Icon size={16} />
                      </span>
                    </div>
                    <p className="m-0! mt-2.5! text-xs leading-6 text-slate-600!">{copy}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OPEN ROLES — white */}
      <section id="open-roles" className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="text-center">
              <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
                Open <Mark>roles.</Mark>
              </h2>
              <p className="m-0! mx-auto! mt-3! max-w-md text-sm leading-6 text-slate-600!">
                The teams we hire for. Send your CV and tell us which role you want.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-3">
            {roles.map((role, i) => (
              <Reveal key={role.title} delay={i * 70}>
                <div className="group flex items-center justify-between gap-3 rounded-2xl border border-solid border-slate-200 bg-white px-4 py-3.5 shadow-sm transition duration-300 hover:border-[#e30613] hover:shadow-md sm:px-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <i className="block size-2.5 shrink-0 rounded-full bg-[#e30613]" />
                    <div className="min-w-0">
                      <b className="block truncate text-sm font-bold text-[#0b1630]">{role.title}</b>
                      <span className="block text-xs text-slate-500">
                        {role.team} · {OFFICE_CITY}
                      </span>
                    </div>
                  </div>
                  <a
                    href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#f4f5f8] px-4 py-2 text-xs font-bold text-[#0b1630]! no-underline transition duration-200 group-hover:bg-[#e30613] group-hover:text-white!"
                  >
                    Apply <ArrowRight size={13} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DON'T SEE YOUR ROLE — gray */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Don&apos;t see your <Mark>role?</Mark>
            </h2>
            <p className="m-0! mx-auto! mt-4! max-w-md text-sm leading-7 text-slate-600!">
              Send your CV to
            </p>
            <a
              href={`mailto:${CAREERS_EMAIL}`}
              className="mt-3 box-border inline-flex max-w-full items-center gap-2 rounded-full border border-solid border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#0b1630]! no-underline shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#e30613]"
            >
              <Mail size={15} className="shrink-0 text-[#e30613]" />
              <span className="truncate">{CAREERS_EMAIL}</span>
            </a>
            <p className="m-0! mx-auto! mt-4! max-w-md text-sm leading-7 text-slate-600!">
              and tell us what you would like to work on.
            </p>
            <p className="m-0! mt-5! font-hand text-lg! font-bold! text-[#e30613]!">We read every application.</p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}