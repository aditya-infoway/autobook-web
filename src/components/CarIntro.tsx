import {
  useEffect,
  useLayoutEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  BarChart3,
  CalendarCheck,
  ClipboardCheck,
  Package,
  Users,
  Wrench,
} from "lucide-react";

export type HeroPhase = "wait" | "rise" | "still";

const REVEAL_MS = 3700; // homepage content starts rising
const INTRO_MS = 4300; // intro is removed

// Order: left, right, left, right...
const cards = [
  { Icon: Users, title: "CRM" },
  { Icon: Package, title: "ERP" },
  { Icon: Wrench, title: "Workshop" },
  { Icon: BarChart3, title: "HRMS" },
  { Icon: ClipboardCheck, title: "GST billing" },
  { Icon: CalendarCheck, title: "Service reminders" },
];
const rows = ["16px", "86px", "calc(100% - 134px)"];

// Plays once per page load. Refresh the page to see it again.
let alreadyPlayed = false;

export function introSkipped() {
  return (
    alreadyPlayed ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g className="animate-car-spin [transform-box:fill-box] origin-center">
      <circle cx={cx} cy="130" r="33" fill="#0b1220" />
      <circle cx={cx} cy="130" r="22" fill="#e5e7eb" />
      {[0, 36, 72, 108, 144].map((a) => (
        <rect key={a} x={cx - 21} y="128" width="42" height="4" fill="#475569" transform={`rotate(${a} ${cx} 130)`} />
      ))}
      <circle cx={cx} cy="130" r="6" fill="#e30613" />
    </g>
  );
}

function Car() {
  return (
    <svg viewBox="0 0 440 170" role="img" aria-label="Car" className="block w-full overflow-visible">
      <defs>
        <linearGradient id="introPaint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b5ba9" />
          <stop offset=".45" stopColor="#152a5e" />
          <stop offset="1" stopColor="#070f26" />
        </linearGradient>
        <linearGradient id="introGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dbeafe" />
          <stop offset=".5" stopColor="#5b7fbf" />
          <stop offset="1" stopColor="#1e2f55" />
        </linearGradient>
        <linearGradient id="introBeam" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#fde68a" stopOpacity=".8" />
          <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="220" cy="165" rx="212" ry="5" fill="#101d3d" opacity=".14" />
      <polygon points="18,97 -130,72 -130,140 18,106" fill="url(#introBeam)" />
      <rect x="420" y="117" width="20" height="8" rx="3" fill="#64748b" />
      <path fill="url(#introPaint)" d="M14 128V100Q16 86 34 82L104 69Q140 30 166 21Q172 19 184 19H368Q402 22 413 47L427 92L428 128H374A40 40 0 0 0 296 128H144A40 40 0 0 0 66 128Z" />
      <path fill="url(#introGlass)" d="M115 69Q146 33 168 28H232V69ZM241 28H312V69H241ZM321 28H367Q390 30 398 50L405 69H321Z" />
      <path d="M30 90Q200 76 420 86" fill="none" stroke="#93b4f5" strokeWidth="2" opacity=".65" />
      <path d="M236 74V124M316 74V124" stroke="#050b1c" strokeWidth="1.5" />
      <path d="M210 90h18M290 90h18" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      <rect x="14" y="95" width="18" height="10" rx="4" fill="#fde047" />
      <rect x="416" y="86" width="11" height="18" rx="3" fill="#e30613" />
      <Wheel cx={105} />
      <Wheel cx={335} />
    </svg>
  );
}

export function CarIntro({
  onReveal,
  children,
}: {
  onReveal: (phase: HeroPhase) => void;
  children?: ReactNode; // shown at the bottom (your logo strip)
}) {
  const [visible, setVisible] = useState(() => !introSkipped());
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(0);

  // Keep the navbar visible: start where the hero section starts
  useLayoutEffect(() => {
    if (!visible) return;
    window.scrollTo(0, 0);
    const measure = () => {
      const hero = document.querySelector("[data-hero]");
      setTop(Math.max(hero?.getBoundingClientRect().top ?? 0, 0));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [visible]);

  // Timeline
  
  useEffect(() => {
    if (!visible) return;
    const reveal = window.setTimeout(() => {
      setOpen(true);
      onReveal("rise");
    }, REVEAL_MS);
    const end = window.setTimeout(() => {
      alreadyPlayed = true;
      setVisible(false);
    }, INTRO_MS);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(end);
    };
  }, [visible, onReveal]);
  if (!visible) return null;

  const skip = () => {
    alreadyPlayed = true;
    onReveal("rise");
    setVisible(false);
  };
  const fade = open ? "animate-fade-out" : "";

  return createPortal(
    <div
      className={`fixed inset-x-0 bottom-0 z-[9999] flex flex-col overflow-hidden transition-colors duration-700 ${open ? "bg-transparent pointer-events-none" : "bg-white"}`}
      style={{ top }}
    >
      <div className="relative flex min-h-[400px] flex-[1_0_auto] items-center justify-center">
        {/* mist behind the car */}
        <div className={`pointer-events-none absolute h-[380px] w-[min(900px,130vw)] ${fade}`}>
          <div className="size-full animate-mist rounded-full bg-[radial-gradient(closest-side,rgba(232,220,204,0.7),rgba(245,240,232,0.4)_55%,transparent)] blur-2xl" />
        </div>

        {cards.map(({ Icon, title }, i) => (
          <div
            key={title}
            className={`absolute z-20 ${i % 2 ? "right-[2%]" : "left-[2%]"} ${fade}`}
            style={{ top: rows[Math.floor(i / 2)] }}
          >
            <div
              className="animate-slide-in"
              style={{ "--from": i % 2 ? "90px" : "-90px", animationDelay: `${0.5 + i * 0.3}s` } as CSSProperties}
            >
              <div className="flex animate-bob items-center gap-2 whitespace-nowrap rounded-2xl bg-white py-1.5 pl-1.5 pr-3 text-xs font-bold text-[#101d3d] shadow-[0_12px_30px_rgba(16,29,61,0.12)] md:gap-3 md:py-2.5 md:pl-2.5 md:pr-5 md:text-base">
                <span className="grid size-8 place-items-center rounded-xl bg-[#e30613] text-white md:size-10">
                  <Icon size={20} />
                </span>
                {title}
              </div>
            </div>
          </div>
        ))}

        <div className="relative w-[min(480px,74vw)] animate-car-drive">
          <div className="relative animate-appear">
            {[0, 0.25, 0.5, 0.75].map((d) => (
              <span
                key={d}
                className="absolute bottom-[20%] left-[96%] aspect-square w-[8%] animate-smoke rounded-full bg-slate-400 opacity-0 blur-md"
                style={{ animationDelay: `${d}s` }}
              />
            ))}
            <Car />
          </div>
          <div className="pointer-events-none absolute -top-1/4 left-[45%] h-[150%] w-3/4 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.85),rgba(240,232,220,0.5)_50%,transparent)] blur-xl" />
        </div>

        {/* heading: blurred to clear */}
        <div className={`absolute z-10 w-[min(700px,92%)] text-center ${fade}`}>
          <div className="animate-focus font-hand text-4xl font-bold leading-tight text-[#101d3d] md:text-6xl">
            One complete software for your <span className="text-[#e30613]">automobile dealership.</span>
          </div>
        </div>

        <button
          type="button"
          onClick={skip}
          className={`absolute bottom-5 right-5 z-30 cursor-pointer rounded-full border border-slate-200 bg-white px-5 py-2.5 font-bold text-[#101d3d] ${fade}`}
        >
          Skip intro ›
        </button>
      </div>

      <div className={`flex-none ${fade}`}>{children}</div>
    </div>,
    document.body,
  );
}