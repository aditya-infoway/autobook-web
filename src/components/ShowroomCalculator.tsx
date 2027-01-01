import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { AppLink } from "./Link";

const rupees = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  display: string;
  onChange: (value: number) => void;
};

function Slider({ label, value, min, max, step = 1, display, onChange }: SliderProps) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="flex items-end justify-between gap-3 text-sm font-semibold text-[#101d3d]">
        {label}
        <b className="text-lg">{display}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ background: `linear-gradient(90deg,#e30613 ${fill}%,#dde1e9 ${fill}%)` }}
        className="m-0 mt-2 h-2 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-[#e30613] [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-[#e30613] [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md"
      />
    </label>
  );
}

export function ShowroomCalculator() {
  const [bookings, setBookings] = useState(40);
  const [branches, setBranches] = useState(3);
  const [percent, setPercent] = useState(10);
  const [extra, setExtra] = useState(5000);

  const totalBookings = bookings * branches;
  const deals = Math.round((totalBookings * percent) / 100);
  const monthly = deals * extra;
  const yearly = (monthly * 12) / 100000;

  return (
    <div className="bg-white">
      <section className="rounded-br-[80px] bg-[#0b1630] px-4 py-16 md:rounded-br-[180px] md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          {/* Text */}
          <div>
            <p className="m-0 text-xs font-bold tracking-[0.18em] text-[#ffffff]">
              AUTOMOBILE DEALER SHOWROOM
            </p>
            <h2 className="m-0 mt-4 font-hand text-4xl leading-tight text-white md:text-5xl">
              Complete sales and service control
              <span className="block text-[#ff4d57]">in one smart system.</span>
            </h2>
            <p className="m-0 mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
              Manage leads, quotations, bookings, test drives, job cards,
              technician work and invoicing without switching between tools.
              Move the sliders to see what extra discounts could cost you.
            </p>
            <AppLink route="platform" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#e30613] px-7 py-4 font-bold text-white no-underline hover:bg-[#c00510]">
              Explore AutoBook <ArrowRight size={16} />
            </AppLink>
          </div>

          {/* Calculator card */}
          <div className="grid gap-5 rounded-3xl bg-white p-5 shadow-2xl md:p-8">
            <Slider label="Bookings a month, per branch" value={bookings} min={5} max={200} step={5} display={String(bookings)} onChange={setBookings} />
            <Slider label="Branches" value={branches} min={1} max={20} display={String(branches)} onChange={setBranches} />
            <Slider label="Deals with more discount than approved" value={percent} min={0} max={50} display={`${percent}%`} onChange={setPercent} />
            <Slider label="Extra discount on each such deal" value={extra} min={500} max={25000} step={500} display={rupees(extra)} onChange={setExtra} />

            <div className="rounded-2xl bg-red-50 p-5" aria-live="polite">
              <p className="m-0 text-sm font-semibold text-[#b4050f]">Extra discount going out</p>
              <p className="m-0 mt-1 text-[#101d3d]">
                <b className="text-4xl font-extrabold">{rupees(monthly)}</b> a month
              </p>
              <p className="m-0 mt-1 text-sm font-bold text-[#101d3d]">
                ₹{yearly.toLocaleString("en-IN", { maximumFractionDigits: 1 })} lakh a year
              </p>
            </div>

            <p className="m-0 text-xs text-slate-500">
              {totalBookings} bookings × {percent}% = {deals} deals × {rupees(extra)}. An estimate based only on your numbers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}