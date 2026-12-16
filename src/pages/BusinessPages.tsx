import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Cloud,
  ShieldCheck,
  Zap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { AppLink } from "../components/Link";
import { Cta, PageHero } from "./PlatformPages";

export function IntegrationsPage() {
  const items = [
    "WhatsApp",
    "GST & e-Invoice",
    "Payment gateways",
    "Insurance partners",
    "Finance partners",
    "SMS & email",
    "Accounting",
    "Open API",
  ];
  return (
    <>
      <PageHero
        eyebrow="CONNECTED BY DESIGN"
        title="Works with the tools your business depends on."
        text="Bring your communication, payments, accounting and finance partners into one connected workflow."
        mode="connected"
        visual="integrations"
      />
      <section className="section container integration-grid">
        {items.map((item) => (
          <article key={item}>
            <Cloud size={22} />
            <h3>{item}</h3>
            <p>Connected with AutoBook</p>
          </article>
        ))}
      </section>
      <Cta />
    </>
  );
}
export function PricingPage() {
  const plans: [string, string, string[]][] = [
    [
      "Essentials",
      "For growing dealerships",
      ["CRM & lead management", "Sales pipeline", "Customer records"],
    ],
    [
      "Growth",
      "For connected teams",
      ["Everything in Essentials", "Inventory & workshop", "Live dashboards"],
    ],
    [
      "Enterprise",
      "For multi-branch businesses",
      ["Everything in Growth", "Custom workflows", "Dedicated support"],
    ],
  ];
  return (
    <>
      <PageHero
        eyebrow="FLEXIBLE BY DESIGN"
        title="Simple plans that grow with your dealership."
        text="Choose the AutoBook setup that is right for today, with room to grow tomorrow."
        mode="insight"
        visual="pricing"
      />
      <section className="section container pricing-grid">
        {plans.map(([name, tag, items], index) => (
          <article className={index === 1 ? "is-featured" : ""} key={name}>
            <h2>{name}</h2>
            <p>{tag}</p>
            <b>Let’s talk</b>
            <small>tailored to your operation</small>
            <ul>
              {items.map((item) => (
                <li key={item}>
                  <Check size={15} />
                  {item}
                </li>
              ))}
            </ul>
            <AppLink route="contact" className="button">
              Talk to sales <ArrowRight size={15} />
            </AppLink>
          </article>
        ))}
      </section>
      <section className="pricing-reassurance">
        <div className="container">
          <b>Not sure which setup fits?</b>
          <span>
            Every AutoBook plan includes guided onboarding and a conversation
            with an automotive specialist.
          </span>
          <AppLink route="contact" className="text-action">
            Help me choose <ArrowRight size={16} />
          </AppLink>
        </div>
      </section>
    </>
  );
}
export function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT AUTOBOOK"
        title="We believe dealership software should feel effortless."
        text="AutoBook was built to give automotive teams more clarity, momentum and time for customers."
        mode="workflow"
        visual="company"
      />
      <section className="section container value-grid">
        {[
          [
            Zap,
            "Momentum",
            "We build tools that help people make progress every day.",
          ],
          [
            ShieldCheck,
            "Trust",
            "We earn confidence through reliable, secure software.",
          ],
          [Cloud, "Connection", "We bring dealership data and teams together."],
        ].map(([Icon, title, text]) => {
          const Component = Icon as typeof Zap;
          return (
            <article key={title as string}>
              <Component size={24} />
              <h3>{title as string}</h3>
              <p>{text as string}</p>
            </article>
          );
        })}
      </section>
      <Cta />
    </>
  );
}
const resourceContent = {
  careers: {
    eyebrow: "CAREERS AT AUTOBOOK",
    title: "Build calmer days for automotive teams.",
    text: "We are designers, engineers and dealership experts making complex work feel refreshingly simple.",
    cards: [
      ["People first", "Work with thoughtful people who care about the craft."],
      [
        "Meaningful impact",
        "Shape the operating system used in busy dealership days.",
      ],
      [
        "Grow together",
        "Learn fast with ownership, trust and candid feedback.",
      ],
    ],
  },
  security: {
    eyebrow: "SECURITY & PRIVACY",
    title: "Your dealership data deserves serious care.",
    text: "Security is designed into the platform, our processes and the way we support your team.",
    cards: [
      [
        "Role-based access",
        "Give every person only the access their work requires.",
      ],
      [
        "Protected data",
        "Reliable safeguards help keep sensitive information secure.",
      ],
      [
        "Built for continuity",
        "Dependable infrastructure keeps your business moving.",
      ],
    ],
  },
  support: {
    eyebrow: "HELP & SUPPORT",
    title: "Answers when the dealership day gets busy.",
    text: "From onboarding to everyday questions, our automotive specialists are here to keep your team moving.",
    cards: [
      [
        "Guided onboarding",
        "Start with a rollout plan built around your people.",
      ],
      ["Product help", "Get clear answers from people who know the platform."],
      [
        "Ongoing success",
        "Use practical check-ins to keep improving every month.",
      ],
    ],
  },
} as const;
export function ResourcePage({
  route,
}: {
  route: "careers" | "security" | "support";
}) {
  const page = resourceContent[route];
  const icons =
    route === "security"
      ? [ShieldCheck, Cloud, Check]
      : route === "careers"
        ? [Zap, Cloud, ShieldCheck]
        : [Cloud, Check, Zap];
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        text={page.text}
        mode={route === "security" ? "insight" : "workflow"}
        visual={route}
      />
      <section className="section container value-grid">
        {page.cards.map(([title, text], index) => {
          const Icon = icons[index];
          return (
            <article key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          );
        })}
      </section>
      <Cta />
    </>
  );
}
export function ContactPage() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <>
      <PageHero
        eyebrow="LET’S TALK"
        title="We’d love to answer your questions."
        text="Get in touch and let’s discuss how AutoBook can help your automobile dealership."
        mode="connected"
        visual="contact"
      />
      <section className="section container contact-layout">
        <div>
          <p className="eyebrow">WHAT TO EXPECT</p>
          <h2>A demo built around your dealership.</h2>
          <ul className="check-list">
            <li>Personalised product walkthrough</li>
            <li>Answers from an automotive specialist</li>
            <li>Real-time support whenever you need it</li>
          </ul>
          <div className="contact-details">
            <p className="eyebrow">Contact AutoBook</p>
            <a href="mailto:support@autobook.co.in">
              <Mail size={16} />
              support@autobook.co.in
            </a>
            <a href="tel:+919081540775">
              <Phone size={16} />
              +91 90815 40775
            </a>
            <a
              href="https://wa.me/917069137473"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} />
              70691 37473 (WhatsApp)
            </a>
            <p>
              <MapPin size={16} />
              India
            </p>
          </div>
        </div>
        <form onSubmit={submit}>
          {sent ? (
            <div className="success">
              <Check size={30} />
              <h3>Thanks—we’ve got it.</h3>
              <p>Our team will get back to you shortly.</p>
            </div>
          ) : (
            <>
              <label>
                Name
                <input required placeholder="Your name" />
              </label>
              <label>
                Email
                <input
                  required
                  type="email"
                  placeholder="your.email@example.com"
                />
              </label>
              <label>
                Phone number
                <input required placeholder="+91 9876543210" />
              </label>
              <label>
                City
                <input required placeholder="Your city" />
              </label>
              <label>
                How can we help?
                <select defaultValue="demo">
                  <option value="demo">I want to get a demo</option>
                  <option>I want to know more about your products</option>
                  <option>I need support</option>
                  <option>I want to become a partner</option>
                  <option>Other</option>
                </select>
              </label>
              <button className="button">
                Submit inquiry <ArrowRight size={16} />
              </button>
            </>
          )}
        </form>
      </section>
    </>
  );
}
