
import { useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  ChevronRight,
  Clock,
  House,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import { AppLink } from "../components/Link";
import { apiCreate } from "../api";

// Change these to your real details.
const CONTACT_EMAIL = "autobook39@gmail.com";
const CONTACT_PHONE = "+919081540775";
const WHATSAPP_NUMBER = "919081540775 ";
const CONTACT_CITY = "TF 318-319 AppleWood prime,opp Moti Place Towenship,Junagadh,gujrat,India";
const CONTACT_HOURS = "Mon to Sat, 10:00 am to 7:00 pm";

const dealerTypes = [
  "Car dealership",
  "Two wheeler dealer",
  "EV dealer",
  "Commercial vehicle dealer",
  "Other",
];

const cards = [
  { icon: Phone, title: "Call us", value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/\s/g, "")}` },
  { icon: MessageCircle, title: "WhatsApp", value: "Chat with us", href: `https://wa.me/${WHATSAPP_NUMBER}` },
  { icon: Mail, title: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: MapPin, title: "Visit us", value: CONTACT_CITY, href: "" },
];

const inputClass =
  "box-border w-full min-w-0 rounded-xl border border-solid border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1630] outline-none transition focus:border-[#e30613]";

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    type: dealerTypes[0],
    message: "",
  });

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  // Submit Book Demo request to backend
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setSent(false);
    setErrorMessage("");

    try {
      const demoData = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        type: form.type,
        message: form.message.trim(),
      };

      // Save Book Demo request in PostgreSQL
      await apiCreate("/api/bookdemo", demoData);

      setSent(true);

      setForm({
        name: "",
        phone: "",
        email: "",
        type: dealerTypes[0],
        message: "",
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Failed to submit demo request. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#0b1630]">
      
      {/* hero */}
      <section className="bg-white px-4 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e30613]">
            <i className="block h-0.5 w-6 bg-[#e30613]" />
            Contact
          </span>
          <h1 className="m-0! mt-3! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-6xl!">
            Let's talk about <span className="text-[#e30613]">your dealership.</span>
          </h1>
          <p className="m-0! mx-auto! mt-4! max-w-xl text-sm leading-7 text-slate-600! sm:text-base!">
            Book a free demo or ask us anything. We reply within one working day.
          </p>
          <ul className="m-0 mt-6 flex list-none flex-wrap justify-center gap-2 p-0">
            {[
              { icon: CalendarCheck, text: "Free demo" },
              { icon: Clock, text: "Reply in 1 working day" },
              { icon: ShieldCheck, text: "No obligation" },
            ].map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="inline-flex items-center gap-2 rounded-full border border-solid border-slate-200 bg-[#f4f5f8] px-4 py-2 text-xs font-bold text-[#0b1630]"
              >
                <Icon size={15} className="text-[#e30613]" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* contact cards */}
      <section className="bg-[#f4f5f8] px-4 py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, value, href }) => {
            const inner = (
              <>
                <span className="grid size-11 place-items-center rounded-full bg-red-50 text-[#e30613] transition duration-300 group-hover:bg-[#e30613] group-hover:text-white">
                  <Icon size={20} />
                </span>
                <h3 className="m-0! mt-3! font-hand text-lg! font-bold! text-[#0b1630]!">{title}</h3>
                <p className="m-0! mt-1! break-words text-xs leading-6 text-slate-600!">{value}</p>
              </>
            );
            const cls =
              "group box-border block min-w-0 rounded-2xl border border-solid border-slate-200 bg-white p-4 text-left no-underline transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-md sm:p-6";
            return href ? (
              <a key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
                {inner}
              </a>
            ) : (
              <div key={title} className={cls}>
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      {/* form */}
      <section className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={submit} className="rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] p-5 sm:p-8">
            <h2 className="m-0! font-hand text-3xl! font-bold! text-[#0b1630]!">Send us a message</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <User size={14} className="text-[#e30613]" />
                  Your name
                </span>
                <input required value={form.name} onChange={set("name")} placeholder="Full name" className={inputClass} />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Phone size={14} className="text-[#e30613]" />
                  Phone
                </span>
                <input required type="tel" value={form.phone} onChange={set("phone")} placeholder="Mobile number" className={inputClass} />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Mail size={14} className="text-[#e30613]" />
                  Email
                </span>
                <input required type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputClass} />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Building2 size={14} className="text-[#e30613]" />
                  Your business
                </span>
                <select value={form.type} onChange={set("type")} className={inputClass}>
                  {dealerTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-slate-700 sm:col-span-2">
                <span className="flex items-center gap-1.5">
                  <MessageSquare size={14} className="text-[#e30613]" />
                  Message
                </span>
                <textarea rows={4} value={form.message} onChange={set("message")} placeholder="Tell us what you need" className={inputClass} />
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[#e30613] px-7 py-3.5 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={16} />
              {submitting ? "Submitting..." : "Send message"}
            </button>

            {sent && (
              <p className="m-0! mt-3! text-xs text-green-700!">
                Your demo request has been submitted successfully. We will contact you soon!
              </p>
            )}

            {errorMessage && (
              <p className="m-0! mt-3! text-xs text-red-600!">
                {errorMessage}
              </p>
            )}
          </form>

          <div className="grid content-start gap-4">
            <div className="rounded-2xl border border-solid border-slate-200 bg-white p-5 sm:p-6">
              <span className="grid size-11 place-items-center rounded-full bg-red-50 text-[#e30613]">
                <Clock size={20} />
              </span>
              <h3 className="m-0! mt-3! font-hand text-xl! font-bold! text-[#0b1630]!">Working hours</h3>
              <p className="m-0! mt-1! text-sm leading-6 text-slate-600!">{CONTACT_HOURS}</p>
            </div>
            <div className="rounded-2xl border border-solid border-slate-200 bg-[#f4f5f8] p-5 sm:p-6">
              <h3 className="m-0! font-hand text-xl! font-bold! text-[#0b1630]!">Already a customer?</h3>
              <p className="m-0! mt-1! text-sm leading-6 text-slate-600!">Our support team can help with your account.</p>
              <AppLink
                route="support"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#e30613]! no-underline hover:underline"
              >
                Go to Help & support <ArrowRight size={16} />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
