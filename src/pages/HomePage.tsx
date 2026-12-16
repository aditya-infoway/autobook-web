import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Package,
  Users,
  Wrench,
  BarChart3,
  Sparkles,
  CalendarCheck,
  MessageCircle,
  CarFront,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { brandLogos } from "../data/navigation";
import { AppLink } from "../components/Link";
import { ProductVisual, AbstractVisual } from "../components/ProductVisuals";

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
  return (
    <>
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">
              INDIA’S TRUSTED AUTOMOTIVE DEALERSHIP SOFTWARE
            </p>
            <h1>
              One complete software for your <em>automobile dealership.</em>
            </h1>
            <p>
              From vehicle stock tracking to invoicing and dealer
              operations—automate everything with a fast, secure and easy-to-use
              system.
            </p>
            <div className="actions">
              <AppLink route="contact" className="button">
                Get started <ArrowRight size={17} />
              </AppLink>
              <AppLink route="contact" className="text-action">
                Book a demo <ArrowRight size={16} />
              </AppLink>
            </div>
            <small className="hero-note">
              <Check size={14} /> 50+ businesses trust AutoBook <span /> 4.9/5
              from 800+ reviews
            </small>
          </div>
          <ProductVisual />
        </div>
      </section>
      <BrandRail />
      <ResultsCounter />
      <section className="section container two-column">
        <div>
          <p className="eyebrow">OUR PRODUCTS AT A GLANCE</p>
          <h2>
            Comprehensive solutions designed to simplify your{" "}
            <em>business operations.</em>
          </h2>
        </div>
        <div>
          <p className="lead">
            From the first enquiry through delivery and service, AutoBook keeps
            every dealership operation connected, transparent and easy to
            manage.
          </p>
          <ul className="check-list">
            <li>Vehicle sales, service and inventory in one system</li>
            <li>GST-ready billing and real-time reporting</li>
            <li>Cloud access from the showroom, office or on the move</li>
          </ul>
          <AppLink route="platform" className="text-action">
            Explore the platform <ArrowRight size={16} />
          </AppLink>
        </div>
      </section>
      <section className="feature-band">
        <div className="container feature-layout">
          <AbstractVisual mode="connected" />
          <div>
            <p className="eyebrow">AUTOMOBILE DEALER SHOWROOM</p>
            <h2>Complete sales and service control in one smart system.</h2>
            <p className="lead">
              Manage leads, quotations, bookings, test drives, job cards,
              technician work and invoicing without switching between tools.
            </p>
            <AppLink route="platform" className="button">
              Explore AutoBook <ArrowRight size={16} />
            </AppLink>
          </div>
        </div>
      </section>
      <JourneySection />
      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">4 POWERFUL MODULES</p>
            <h2>Everything your dealership needs to run better.</h2>
          </div>
          <AppLink route="solutions" className="text-action">
            See all solutions <ArrowRight size={16} />
          </AppLink>
        </div>
        <div className="module-grid">
          {modules.map(([Icon, title, text]) => (
            <article key={title}>
              <Icon size={23} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <SecuritySection />
      <AnalyticsSection />
      <AiSection />
      <Testimonials />
      <section className="cta-strip">
        <div className="container">
          <div>
            <p className="eyebrow">READY WHEN YOU ARE</p>
            <h2>Ready to run a smarter dealership?</h2>
          </div>
          <AppLink route="contact" className="button">
            Book your free demo <ArrowRight size={17} />
          </AppLink>
        </div>
      </section>
    </>
  );
}
function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - started) / 1300, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return (
    <>
      {count.toLocaleString()}
      {suffix}
    </>
  );
}
function ResultsCounter() {
  return (
    <section className="results-counter">
      <div className="container">
        <p>NUMBERS THAT REFLECT OUR SUCCESS</p>
        <div className="counter-grid">
          <div>
            <b>
              <CountUp value={50} suffix="+" />
            </b>
            <span>registered businesses</span>
          </div>
          <div>
            <b>
              <CountUp value={800} suffix="+" />
            </b>
            <span>customer reviews</span>
          </div>
          <div>
            <b>
              <CountUp value={30} suffix=" min" />
            </b>
            <span>support response time</span>
          </div>
          <div>
            <b>
              <CountUp value={70} suffix="%" />
            </b>
            <span>efficiency improvement</span>
          </div>
        </div>
      </div>
    </section>
  );
}
function JourneySection() {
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
    <section className="journey-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FROM FIRST HELLO TO LOYALTY</p>
            <h2>A better customer journey, at every turn.</h2>
          </div>
          <p className="lead journey-intro">
            Your teams see one connected story, while customers get the
            responsive experience they remember.
          </p>
        </div>
        <div className="journey-grid">
          {steps.map(([StepIcon, number, title, text]) => (
            <article key={number}>
              <span>{number}</span>
              <div className="journey-icon">
                <StepIcon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function SecuritySection() {
  return (
    <section className="security-section">
      <div className="container security-layout">
        <div>
          <p className="eyebrow">SECURE YOUR DEALERSHIP DATA</p>
          <h2>Secure your business with every login.</h2>
          <p className="lead">
            AutoBook protects vehicle inventory, customer records, workshop
            history and financial transactions with layered security controls.
          </p>
          <AppLink route="security" className="text-action">
            Explore security <ArrowRight size={16} />
          </AppLink>
        </div>
        <div className="security-points">
          <div>
            <b>OTP</b>
            <span>Secure login and access verification</span>
          </div>
          <div>
            <b>ENC</b>
            <span>Encryption in storage and transfer</span>
          </div>
          <div>
            <b>ROLE</b>
            <span>Clear control over user permissions</span>
          </div>
        </div>
      </div>
    </section>
  );
}
function BrandRail() {
  const logos = [...brandLogos, ...brandLogos];
  return (
    <section className="brand-rail">
      <div className="container">
        <p>BUILT FOR DEALERSHIPS ACROSS INDIA’S AUTOMOTIVE ECOSYSTEM</p>
        <div className="brand-viewport">
          <div className="brand-track">
            {logos.map((logo, index) => (
              <div className="brand-tile" key={`${logo}-${index}`}>
                <img
                  src={`/brands/${logo}.png`}
                  alt={index < brandLogos.length ? `${logo} brand logo` : ""}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function AnalyticsSection() {
  const bars = [36, 48, 42, 60, 54, 72, 68, 92, 77, 86, 96, 84];
  return (
    <section className="analytics-section">
      <div className="container analytics-layout">
        <div>
          <p className="eyebrow">A CLEARER WAY TO GROW</p>
          <h2>
            See the whole picture.
            <br />
            <em>Then make your move.</em>
          </h2>
          <p className="lead">
            Live performance intelligence gives every team the confidence to
            focus on what matters next.
          </p>
          <AppLink route="analytics-ai" className="button">
            Explore analytics <ArrowRight size={16} />
          </AppLink>
        </div>
        <div className="analytics-card">
          <div className="analytics-top">
            <div>
              <small>DEALERSHIP PERFORMANCE</small>
              <b>₹4.82 Cr</b>
              <span>↑ 18.6% vs last month</span>
            </div>
            <CalendarCheck size={20} />
          </div>
          <div className="bar-chart">
            {bars.map((bar, index) => (
              <i style={{ height: `${bar}%` }} key={index}></i>
            ))}
          </div>
          <div className="chart-months">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
          </div>
          <div className="analytics-stats">
            <span>
              <b>1,248</b>Leads
            </span>
            <span>
              <b>326</b>Vehicles
            </span>
            <span>
              <b>842</b>Services
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
function AiSection() {
  return (
    <section className="ai-section">
      <div className="container ai-layout">
        <div className="ai-mark">
          <Sparkles size={28} />
          <b>AI</b>
        </div>
        <div>
          <p className="eyebrow">WORK SMARTER, AUTOMATICALLY</p>
          <h2>
            Your dealership,
            <br />
            powered by intelligence.
          </h2>
        </div>
        <p>
          From intelligent lead prioritisation to timely service reminders,
          AutoBook helps your team stay one step ahead.
        </p>
        <AppLink route="analytics-ai" className="ai-link">
          Discover AutoBook AI <ArrowRight size={16} />
        </AppLink>
      </div>
    </section>
  );
}
function Testimonials() {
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
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % testimonials.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [testimonials.length]);
  const [quote, name, role] = testimonials[active];
  const previous = () =>
    setActive(
      (current) => (current - 1 + testimonials.length) % testimonials.length,
    );
  const next = () =>
    setActive((current) => (current + 1) % testimonials.length);
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TESTIMONIALS</p>
            <h2>Trusted by businesses that want to work smarter.</h2>
          </div>
          <div className="slider-controls">
            <button aria-label="Previous testimonial" onClick={previous}>
              <ChevronLeft size={18} />
            </button>
            <button aria-label="Next testimonial" onClick={next}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <div className="testimonial-slider">
          <div className="quote-card" key={name}>
            <span>“</span>
            <p>{quote}</p>
            <b>
              {name}
              <small>{role}</small>
            </b>
          </div>
          <div className="testimonial-aside">
            <div className="testimonial-avatar">
              {name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
            <p>
              “Smart, simple and powerful software for every dealership day.”
            </p>
            <div className="slider-dots">
              {testimonials.map((_, index) => (
                <button
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={index === active}
                  className={index === active ? "is-active" : ""}
                  onClick={() => setActive(index)}
                  key={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
