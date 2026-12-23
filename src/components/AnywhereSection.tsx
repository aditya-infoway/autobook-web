import type { ReactNode } from "react";
import { CarFront, MessageCircle, ReceiptText, ShieldCheck, type LucideIcon } from "lucide-react";

function Card({ Icon, title, tag, delay, children }: {
  Icon: LucideIcon; title: string; tag: string; delay: string; children: ReactNode;
}) {
  return (
    <div className="animate-bob motion-reduce:animate-none" style={{ animationDelay: delay }}>
      <div className="rounded-2xl border border-solid border-slate-200 bg-white p-4 text-left shadow-lg">
        <div className="flex items-center gap-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-red-50 text-[#e30613]">
            <Icon size={17} />
          </span>
          <b className="text-sm text-[#101d3d]">{title}</b>
          <span className="ml-auto rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">{tag}</span>
        </div>
        <div className="mt-3 grid gap-2">{children}</div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 text-xs">
      <span className="text-slate-500">{label}</span>
      <b className="text-right text-[#101d3d]">{value}</b>
    </div>
  );
}

export function AnywhereSection() {
  return (
    <section className="bg-white">
      <div className="rounded-bl-[80px] bg-[#f4f5f9] px-4 py-16 text-center md:rounded-bl-[180px] md:py-20">
        <h2 className="m-0 font-hand text-4xl text-[#101d3d] md:text-6xl">
          Manage from{" "}
          <span className="relative inline-block px-3">
            anywhere
            <svg viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -inset-x-1 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+8px)] fill-none stroke-[#e30613] stroke-[2.5]">
              <path d="M40 8 C 120 -2, 196 12, 196 34 C 196 60, 120 68, 80 66 C 30 64, 3 52, 4 35 C 6 14, 60 5, 150 7" strokeLinecap="round" />
            </svg>
          </span>
          .
        </h2>
        <p className="mx-auto mb-0 mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
          Job cards, invoices, leads and test drives stay with your team on the
          phone, with cloud access from the showroom, office or on the move.
        </p>

        <div className="mx-auto mt-10 grid max-w-5xl items-center gap-6 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          {/* Left cards */}
          <div className="grid gap-6">
            <p className="m-0 -rotate-3 font-hand text-2xl leading-tight text-[#b93a0c]">
              Your showroom,
              <br />
              now on your phone!
            </p>
            <Card Icon={ReceiptText} title="GST invoice" tag="READY" delay="0s">
              <Row label="Invoices today" value="3" />
              <Row label="Total value" value="₹2,85,000" />
            </Card>
            <Card Icon={ShieldCheck} title="Secure login" tag="OTP" delay="0.4s">
              <div className="flex gap-2">
                {["4", "8", "2", "7", "•", ""].map((digit, i) => (
                  <span key={i} className="grid h-9 flex-1 place-items-center rounded-lg border border-solid border-slate-200 text-sm font-bold text-[#101d3d]">
                    {digit}
                  </span>
                ))}
              </div>
            </Card>
          </div>

          {/* Phone */}
          <div className="mx-auto w-full max-w-[260px] rounded-[40px] bg-[#0b1630] p-2.5 shadow-2xl md:row-start-1 md:col-span-2 lg:col-span-1 lg:col-start-2">
            <div className="rounded-[32px] bg-white p-4 text-left">
              <span className="mx-auto block h-4 w-20 rounded-full bg-[#0b1630]" />
              <div className="mt-4 flex items-center justify-between">
                <b className="text-sm text-[#101d3d]">Job card</b>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">IN WORKSHOP</span>
              </div>
              <div className="mt-3 grid gap-2">
                <Row label="Customer" value="R. Mehta" />
                <Row label="Vehicle" value="Hatchback" />
                <Row label="Technician" value="Amit K." />
              </div>
              <p className="m-0 mt-4 text-3xl font-extrabold text-[#101d3d]">₹4,500</p>
              <p className="m-0 text-xs text-slate-500">estimated service bill</p>
              <div className="mt-4 grid gap-2 rounded-xl bg-slate-50 p-3">
                <Row label="Engine oil" value="₹2,200" />
                <Row label="Oil filter" value="₹450" />
                <Row label="Labour" value="₹1,850" />
              </div>
              <div className="mt-4 flex items-center justify-between text-[10px] font-bold">
                <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">✓ Received</span>
                <span className="rounded-full bg-red-50 px-2 py-1 text-[#e30613]">Service</span>
                <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-500">Delivery</span>
              </div>
              <div className="mt-6 rounded-xl bg-emerald-700 py-3 text-center text-sm font-bold text-white">Update status</div>
            </div>
          </div>

          {/* Right cards */}
          <div className="grid gap-6">
            <Card Icon={MessageCircle} title="WhatsApp enquiry" tag="NEW" delay="0.2s">
              <p className="m-0 rounded-xl bg-emerald-50 p-3 text-xs leading-relaxed text-[#101d3d]">
                “I want a quotation for a new car. Please call me today.”
              </p>
            </Card>
            <Card Icon={CarFront} title="Test drive" tag="BOOKED" delay="0.6s">
              <Row label="Time" value="11:00 am" />
              <Row label="Advisor" value="Priya S." />
              <Row label="Follow-up" value="Tomorrow" />
            </Card>
          </div>
        </div>

        <p className="m-0 mt-8 text-xs text-slate-400">Sample screens with example data</p>
      </div>
    </section>
  );
}