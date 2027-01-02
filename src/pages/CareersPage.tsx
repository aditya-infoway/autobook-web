import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  ArrowRight,
  CarFront,
  CheckCircle2,
  ChevronDown,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Upload,
  Users,
  X,
} from "lucide-react";
import { apiCreate } from "../api";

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

const ROLE_OPTIONS = [...roles.map((r) => r.title), "Other"] as const;

const EXPERIENCE_OPTIONS = [
  "Fresher",
  "0–1 years",
  "1–3 years",
  "3–5 years",
  "5+ years",
] as const;

function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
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
        seen
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      }`}
    >
      {children}
    </div>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="absolute inset-x-0 bottom-1 -z-0 block h-3 rounded-full bg-red-100 md:h-4" />
      <span className="relative text-[#e30613]">{children}</span>
    </span>
  );
}

interface SelectDropdownProps {
  label: string;
  required?: boolean;
  value: string;
  placeholder: string;
  options: readonly string[];
  onChange: (val: string) => void;
}

function SelectDropdown({
  label,
  required,
  value,
  placeholder,
  options,
  onChange,
}: SelectDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <label className="mb-1.5 block text-xs font-bold text-[#0b1630]">
        {label} {required && <span className="text-[#e30613]">*</span>}
      </label>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-solid bg-white px-3.5 text-left text-sm font-medium text-[#0b1630] outline-none transition ${
          open ? "border-[#e30613]" : "border-slate-300 hover:border-[#e30613]"
        }`}
      >
        <span className={`truncate ${!value ? "text-slate-400" : ""}`}>
          {value || placeholder}
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-slate-500 transition-transform duration-200 ${
            open ? "rotate-180 text-[#e30613]" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-[1200] mt-1.5 max-h-52 overflow-y-auto rounded-xl border border-solid border-slate-200 bg-white py-1 text-sm font-medium shadow-xl shadow-slate-900/15">
          {options.map((option) => {
            const active = value === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`flex h-9 w-full cursor-pointer items-center justify-between border-0 px-3.5 text-left tracking-wide transition-colors ${
                  active
                    ? "bg-[#f4f5f8] font-semibold text-[#0b1630]"
                    : "bg-white text-slate-700 hover:bg-red-50 hover:text-[#e30613]"
                }`}
              >
                <span className="truncate">{option}</span>
                {active && (
                  <span className="size-1.5 rounded-full bg-[#e30613]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface ApplyModalProps {
  role: string | null;
  onClose: () => void;
}

function ApplyModal({ role, onClose }: ApplyModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: role ?? "",
    experience: "",
    portfolio: "",
    message: "",
  });

  useEffect(() => {
    setSubmitted(false);
    setSubmitting(false);
    setError("");
    setResumeFile(null);
    setForm((prev) => ({ ...prev, role: role ?? "" }));
  }, [role]);

  useEffect(() => {
    if (!role) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [role, onClose]);

  if (!role) return null;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    if (!form.role) {
      setError("Please select a role.");
      return;
    }
    if (!resumeFile) {
      setError("Please attach your CV / Resume.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const payload = {
        name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        role: form.role.trim(),
        experience: form.experience.trim() || null,
        portfolio: form.portfolio.trim() || null,
        resume: resumeFile.name,
        message: form.message.trim() || null,
      };

      await apiCreate("/api/careers", payload);
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to submit application. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0b1630]/70 px-4 pb-6 pt-24 backdrop-blur-xs sm:px-6 sm:pt-28"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[calc(100vh-7.5rem)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border-2 border-solid border-slate-300/90 bg-white shadow-2xl ring-1 ring-black/5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top line + brand gradient */}
        <div className="h-1.5 w-full shrink-0 bg-[#e30613]" />

        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-solid border-slate-200 bg-slate-50/70 px-6 py-3.5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e30613]">
              <span className="size-1.5 rounded-full bg-[#e30613]" />
              Application Form
            </span>
            <h3 className="m-0! mt-0.5! font-hand text-2xl! font-bold! text-[#0b1630]! sm:text-3xl!">
              {form.role === "Other"
                ? "General Application"
                : form.role || "Apply at AutoBook"}
            </h3>
            <p className="m-0! text-xs text-slate-500">
              Share your details and CV. We read every application.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-solid border-slate-200 bg-white text-[#0b1630] transition hover:border-[#e30613] hover:bg-red-50 hover:text-[#e30613]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-4">
          {submitted ? (
            <div className="py-7 text-center">
              <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={30} />
              </div>
              <h4 className="m-0! mt-4! font-hand text-3xl! font-bold! text-[#0b1630]!">
                Application received
              </h4>
              <p className="m-0! mx-auto! mt-2! max-w-sm text-sm text-slate-600!">
                Thanks,{" "}
                <strong className="text-[#0b1630]">{form.fullName}</strong>.
                Your application for{" "}
                <strong className="text-[#0b1630]">{form.role}</strong> is in.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 cursor-pointer rounded-full border-0 bg-[#0b1630] px-7 py-2.5 text-sm font-bold text-white transition hover:bg-[#e30613]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-3.5">
              {error && (
                <div className="rounded-xl border border-solid border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-[#e30613]">
                  {error}
                </div>
              )}

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0b1630]">
                    Full name <span className="text-[#e30613]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="box-border h-10 w-full rounded-xl border border-solid border-slate-300 bg-white px-3.5 text-sm text-[#0b1630] outline-none transition placeholder:text-slate-400 focus:border-[#e30613]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0b1630]">
                    Email <span className="text-[#e30613]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="box-border h-10 w-full rounded-xl border border-solid border-slate-300 bg-white px-3.5 text-sm text-[#0b1630] outline-none transition placeholder:text-slate-400 focus:border-[#e30613]"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0b1630]">
                    Phone number <span className="text-[#e30613]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="box-border h-10 w-full rounded-xl border border-solid border-slate-300 bg-white px-3.5 text-sm text-[#0b1630] outline-none transition placeholder:text-slate-400 focus:border-[#e30613]"
                  />
                </div>

                <SelectDropdown
                  label="Role"
                  required
                  value={form.role}
                  placeholder="Select role"
                  options={ROLE_OPTIONS}
                  onChange={(val) => setForm({ ...form, role: val })}
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <SelectDropdown
                  label="Experience"
                  value={form.experience}
                  placeholder="Select experience"
                  options={EXPERIENCE_OPTIONS}
                  onChange={(val) => setForm({ ...form, experience: val })}
                />

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0b1630]">
                    Portfolio / LinkedIn / GitHub
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={form.portfolio}
                    onChange={(e) =>
                      setForm({ ...form, portfolio: e.target.value })
                    }
                    className="box-border h-10 w-full rounded-xl border border-solid border-slate-300 bg-white px-3.5 text-sm text-[#0b1630] outline-none transition placeholder:text-slate-400 focus:border-[#e30613]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#0b1630]">
                  Upload CV / Resume <span className="text-[#e30613]">*</span>
                </label>
                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-[#f4f5f8] px-4 py-2.5 text-xs transition hover:border-[#e30613] hover:bg-red-50/40">
                  <span className="flex min-w-0 items-center gap-2 font-medium text-slate-700">
                    <Upload size={15} className="shrink-0 text-[#e30613]" />
                    <span className="truncate">
                      {resumeFile
                        ? resumeFile.name
                        : "Choose PDF, DOC, or DOCX"}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full border border-solid border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-[#0b1630]">
                    Browse
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      setResumeFile(e.target.files?.[0] ?? null);
                      setError("");
                    }}
                  />
                </label>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#0b1630]">
                  Why do you want to join?
                </label>
                <textarea
                  rows={2}
                  placeholder="Tell us a bit about yourself..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="box-border w-full resize-none rounded-xl border border-solid border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0b1630] outline-none transition placeholder:text-slate-400 focus:border-[#e30613]"
                />
              </div>

              <div className="mt-1 flex items-center justify-end gap-2.5 border-t border-solid border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  className="cursor-pointer rounded-full border border-solid border-slate-200 bg-[#f4f5f8] px-5 py-2 text-sm font-bold text-[#0b1630] transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[#e30613] px-6 py-2 text-sm font-bold text-white transition hover:bg-[#c80510] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit application"}{" "}
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  return (
    <div className="bg-white text-[#0b1630]">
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
              Join the team behind AutoBook, the dealership operating system
              used by dealer groups across the country.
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

      <section className="bg-[#f4f5f8] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="m-0! text-center font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
              Why work <Mark>here.</Mark>
            </h2>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
            {reasons.map(({ icon: Icon, title, copy }, i) => (
              <div
                key={title}
                className="flex w-[calc(50%-0.375rem)] min-w-0 sm:w-[calc(33.333%-0.75rem)]"
              >
                <Reveal delay={i * 80}>
                  <div className="group h-full rounded-2xl border border-solid border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#e30613] hover:shadow-md sm:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="m-0! font-hand text-base! font-bold! leading-snug text-[#0b1630]! sm:text-lg!">
                        {title}
                      </h3>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-red-50 text-[#e30613] transition duration-300 group-hover:bg-[#e30613] group-hover:text-white sm:size-9">
                        <Icon size={16} />
                      </span>
                    </div>
                    <p className="m-0! mt-2.5! text-xs leading-6 text-slate-600!">
                      {copy}
                    </p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="open-roles" className="bg-white px-4 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="text-center">
              <h2 className="m-0! font-hand text-4xl! font-bold! text-[#0b1630]! md:text-5xl!">
                Open <Mark>roles.</Mark>
              </h2>
              <p className="m-0! mx-auto! mt-3! max-w-md text-sm leading-6 text-slate-600!">
                The teams we hire for. Send your CV and tell us which role you
                want.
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
                      <b className="block truncate text-sm font-bold text-[#0b1630]">
                        {role.title}
                      </b>
                      <span className="block text-xs text-slate-500">
                        {role.team} · {OFFICE_CITY}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedRole(role.title)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border-0 bg-[#f4f5f8] px-4 py-2 text-xs font-bold text-[#0b1630] transition duration-200 group-hover:bg-[#e30613] group-hover:text-white"
                  >
                    Apply <ArrowRight size={13} />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
              or fill out a general application and tell us what you would like
              to work on.
            </p>
            <button
              type="button"
              onClick={() => setSelectedRole("Other")}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[#e30613] px-6 py-3 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#c80510]"
            >
              Send general application <ArrowRight size={15} />
            </button>
            <p className="m-0! mt-5! font-hand text-lg! font-bold! text-[#e30613]!">
              We read every application.
            </p>
          </Reveal>
        </div>
      </section>

      <ApplyModal role={selectedRole} onClose={() => setSelectedRole(null)} />
    </div>
  );
}