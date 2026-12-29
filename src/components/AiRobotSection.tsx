import { ArrowRight, BellRing, ChartColumn, PhoneCall, Star } from "lucide-react";
import { AppLink } from "./Link";

const features = ["Lead prioritisation", "Service reminders", "Follow-ups", "Live reports"];

const chips = [
  { Icon: Star, text: "High-priority lead", position: "left-0 top-[10%]" },
  { Icon: BellRing, text: "Service reminder due", position: "right-0 top-[20%]" },
  { Icon: PhoneCall, text: "Follow-up today", position: "left-0 bottom-[10%]" },
  { Icon: ChartColumn, text: "Report ready", position: "right-0 bottom-[6%]" },
];

// smooth ease-in-out for the SVG animations
const ease = "0.42 0 0.58 1";

function Eye({ cx }: { cx: number }) {
  return (
    <ellipse cx={cx} cy="128" rx="11" ry="14" fill="#7dd3fc">
      {/* blinks once every 3 seconds */}
      <animate attributeName="ry" values="14;14;1;14" keyTimes="0;0.92;0.96;1" dur="3s" repeatCount="indefinite" />
    </ellipse>
  );
}

function Robot() {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="AutoBook AI robot" className="block h-auto w-full">
      {/* slowly turning dotted rings */}
      {[
        { r: 170, color: "#64748b", time: "40s", to: "360 200 200" },
        { r: 130, color: "#ff4d57", time: "28s", to: "-360 200 200" },
      ].map((ring) => (
        <circle key={ring.r} cx="200" cy="200" r={ring.r} fill="none" stroke={ring.color} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 14" opacity=".7">
          <animateTransform attributeName="transform" type="rotate" from="0 200 200" to={ring.to} dur={ring.time} repeatCount="indefinite" />
        </circle>
      ))}

      {/* blurred glowing dots under the robot */}
      <g style={{ filter: "blur(5px)" }}>
        {[120, 160, 200, 240, 280].map((x, i) => (
          <circle key={x} cx={x} cy="352" r="8" fill={i % 2 ? "#ff4d57" : "#7dd3fc"}>
            <animate attributeName="opacity" values=".15;1;.15" dur="1.6s" begin={`${i * 0.25}s`} repeatCount="indefinite" />
            <animate attributeName="r" values="5;11;5" dur="1.6s" begin={`${i * 0.25}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>

      {/* the robot floats gently */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -10;0 0" dur="3s" calcMode="spline" keySplines={`${ease};${ease}`} repeatCount="indefinite" />

        {/* resting arm */}
        <path d="M145 232 Q108 250 112 290" fill="none" stroke="#cbd5e1" strokeWidth="16" strokeLinecap="round" />
        <circle cx="112" cy="294" r="13" fill="#e30613" />

        {/* waving arm */}
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-12 255 232;18 255 232;-12 255 232" dur="1.8s" calcMode="spline" keySplines={`${ease};${ease}`} repeatCount="indefinite" />
          <path d="M255 232 Q302 228 310 184" fill="none" stroke="#cbd5e1" strokeWidth="16" strokeLinecap="round" />
          <circle cx="311" cy="177" r="16" fill="#e30613" />
          <path d="M302 165l-5-10M312 161v-12M321 165l6-9" stroke="#e30613" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* body */}
        <path d="M142 214 H258 Q262 300 200 322 Q138 300 142 214Z" fill="#fff" />
        <circle cx="200" cy="255" r="26" fill="#e30613" />
        <text x="200" y="265" textAnchor="middle" fontSize="28" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif">A</text>

        {/* head */}
        <path d="M200 76V54" stroke="#cbd5e1" strokeWidth="6" />
        <circle cx="200" cy="50" r="10" fill="#e30613">
          <animate attributeName="opacity" values="1;.35;1" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <path d="M112 156 Q112 74 200 74 Q288 74 288 156 Q288 196 200 196 Q112 196 112 156Z" fill="#fff" />
        <rect x="134" y="100" width="132" height="58" rx="29" fill="#14244d" />
        <Eye cx={172} />
        <Eye cx={228} />
        <path d="M186 174 Q200 184 214 174" fill="none" stroke="#14244d" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function AiRobotSection() {
  return (
    <section className="bg-white">
      <div className="overflow-hidden rounded-tr-[80px] bg-[#0b1630] px-4 py-16 md:rounded-tr-[180px] md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          {/* Text */}
          <div className="order-2 lg:order-1">
            <p className="m-0 inline-block rounded-full border border-solid border-white/20 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-[#ffd65a]">
              ✦ AI + SMART TECHNOLOGY
            </p>
            <h2 className="m-0 mt-5 font-hand text-4xl leading-tight text-white md:text-5xl">
              Your dealership, now
              <span className="block">
                <span className="underline decoration-[#e30613] decoration-4 underline-offset-8">working with AI</span>.
              </span>
            </h2>
            <p className="m-0 mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              From intelligent lead prioritisation to timely service reminders,
              AutoBook helps your team stay one step ahead.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {features.map((feature) => (
                <span key={feature} className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white">
                  <span className="text-emerald-400">●</span> {feature}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-nowrap items-center gap-2.5 sm:gap-4">
              <AppLink
                route="analytics-ai"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#e30613] px-3.5 py-3 text-xs font-bold text-white no-underline hover:bg-[#c00510] sm:gap-2 sm:px-7 sm:py-4 sm:text-base"
              >
                Discover AutoBook AI <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </AppLink>
              <AppLink
                route="contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-white/10 px-3.5 py-3 text-xs font-bold text-white no-underline hover:bg-white/20 sm:px-7 sm:py-4 sm:text-base"
              >
                Book a demo
              </AppLink>
            </div>
          </div>

          {/* Robot */}
          <div className="relative order-1 mx-auto w-full max-w-lg lg:order-2">
            <p className="m-0 -rotate-3 text-right font-hand text-2xl leading-tight text-[#ffb08a]">
              Your team’s new
              <br />
              AI member!
            </p>
            <div className="relative">
              <div className="mx-auto w-[85%]">
                <Robot />
              </div>
              {chips.map(({ Icon, text, position }, i) => (
                <div key={text} className={`absolute ${position}`}>
                  <div className="flex animate-bob items-center gap-2 whitespace-nowrap rounded-xl bg-white px-2 py-1.5 text-[11px] font-bold text-[#101d3d] shadow-lg motion-reduce:animate-none sm:px-3 sm:py-2 sm:text-sm" style={{ animationDelay: `${i * 0.3}s` }}>
                    <Icon size={15} className="text-[#e30613]" />
                    {text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}