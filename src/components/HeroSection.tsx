import { ArrowRight, Check } from "lucide-react";
import { AppLink } from "./Link";
import type { HeroPhase } from "./CarIntro";

export function HeroSection({ phase }: { phase: HeroPhase }) {
    // smooth rise after the intro, one line after another
    const rise = phase === "rise" ? "animate-rise" : phase === "wait" ? "opacity-0" : "";
    const delay = (s: number) => ({ animationDelay: `${s}s` });
    const draw = phase === "rise" ? "animate-draw" : "";

    return (
        <section data-hero className="relative overflow-hidden bg-white px-4 pb-14 pt-16 text-center md:pt-20">
            {/* Arrow note: top right */}
            <div className={`pointer-events-none absolute right-[6%] top-2 hidden items-start gap-1 xl:flex ${phase === "wait" ? "opacity-0" : ""}`}>
                <p className="m-0 mt-6 -rotate-3 font-hand text-2xl font-semibold leading-none text-[#b93a0c]">
                    Want a tour?
                    <br />
                    Book it here
                </p>
                <svg viewBox="0 0 70 60" className="w-14 fill-none stroke-[#b93a0c] stroke-[2.5]">
                    <path pathLength="1" className={`[stroke-dasharray:1] ${draw}`} d="M4 48 C 34 48, 54 34, 58 8" />
                    <path pathLength="1" className={`[stroke-dasharray:1] ${draw}`} d="M48 17 L 59 6 L 66 20" />
                </svg>
            </div>

            <div className="mx-auto max-w-4xl">
                <p className={`m-0 mb-4 text-xs font-bold tracking-[0.18em] text-[#003399] ${rise}`}>
                    INDIA’S TRUSTED AUTOMOTIVE DEALERSHIP SOFTWARE
                </p>

                <h1 className={`m-0 font-hand text-5xl font-bold leading-[1.05] tracking-normal text-[#101d3d] md:text-7xl ${rise}`} style={delay(0.1)}>
                    One complete software for your{" "}
                    <span className="red-mark">
                        automobile dealership
                    </span>
                    <span className="text-[#e30613]">.</span>
                </h1>

                <p className={`m-0 mt-3 font-hand text-3xl font-semibold text-[#101d3d] md:text-5xl ${rise}`} style={delay(0.2)}>
                    Built only for{" "}
                    <span className="relative inline-block">
                        dealerships
                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full fill-none stroke-[#e30613] stroke-[4]">
                            <path d="M3 8 C 55 2, 120 11, 197 5" strokeLinecap="round" />
                        </svg>
                    </span>
                </p>

                <p className={`mx-auto mb-0 mt-7 max-w-2xl text-lg leading-relaxed text-slate-600 ${rise}`} style={delay(0.3)}>
                    From vehicle stock tracking to invoicing and dealer operations—automate
                    everything with a fast, secure and easy-to-use system.
                </p>

                <div className={`relative mt-8 flex flex-nowrap items-center justify-center gap-2 sm:gap-4 ${rise}`} style={delay(0.4)}>
                    <AppLink
                        route="contact"
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#e30613] px-3 py-3 text-[11px] font-bold text-white no-underline hover:bg-[#c00510] min-[400px]:text-xs sm:gap-2 sm:px-8 sm:py-4 sm:text-base"
                    >
                        Book a free demo <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-[17px] sm:w-[17px]" />
                    </AppLink>
                    <AppLink
                        route="platform"
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-100 px-3 py-3 text-[11px] font-bold text-[#003399] no-underline hover:bg-slate-200 min-[400px]:text-xs sm:gap-2 sm:px-8 sm:py-4 sm:text-base"
                    >
                        Explore the platform <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    </AppLink>
                </div>

                <div className={`mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-slate-200 px-5 py-3 text-sm text-slate-600 shadow-lg ${rise}`} style={delay(0.5)}>
                    <Check size={16} className="text-emerald-600" />
                    <span>
                        <b className="text-[#101d3d]">50+</b> businesses trust AutoBook
                    </span>
                    <span className="text-slate-300">|</span>
                    <span>
                        <b className="text-[#101d3d]">4.9/5</b> from 800+ reviews
                    </span>
                </div>
            </div>

            {/* Arrow note: right side */}
            <div className={`pointer-events-none absolute bottom-24 right-[4%] hidden flex-col items-center lg:flex ${phase === "wait" ? "opacity-0" : ""}`}>
                <p className="m-0 -rotate-3 font-hand text-3xl font-semibold leading-none text-[#b93a0c]">
                    GST-ready billing
                    <br />
                    built right in
                </p>
                <svg viewBox="0 0 90 60" className="w-20 -translate-x-16 fill-none stroke-[#b93a0c] stroke-[2.5]">
                    <path pathLength="1" className={`[stroke-dasharray:1] ${draw}`} d="M80 4 C 76 36, 46 48, 10 40" />
                    <path pathLength="1" className={`[stroke-dasharray:1] ${draw}`} d="M22 31 L 9 40 L 20 52" />
                </svg>
            </div>
        </section>
    );
}