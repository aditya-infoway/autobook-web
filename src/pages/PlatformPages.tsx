import {
  ArrowRight,
  Check,
  Users,
  Sparkles,
  BarChart3,
  ClipboardCheck,
  BellRing,
  CircleCheck,
} from "lucide-react";
import type { RouteKey } from "../types/routes";
import { AppLink } from "../components/Link";
import { AbstractVisual } from "../components/ProductVisuals";
const info = {
  "customer-360": [
    "Customer 360°",
    "One customer. Every detail. One clear next move.",
    "Give sales, service and leadership a complete view of every customer, vehicle and conversation.",
    "connected",
  ],
  "analytics-ai": [
    "Analytics & AI",
    "Turn dealership activity into your next best move.",
    "AutoBook brings live data and intelligent prompts to the people who need them.",
    "insight",
  ],
} as const;
export function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="THE AUTOBOOK PLATFORM"
        title="Every dealership operation, connected."
        text="Bring your teams, data and workflows together in one effortless dealership operating system."
        mode="connected"
        visual="platform"
      />
      <section className="section container two-column">
        <div>
          <p className="eyebrow">SINGLE SOURCE OF TRUTH</p>
          <h2>Built around your day—not another data silo.</h2>
        </div>
        <div>
          <p className="lead">
            A shared operating layer gives every team reliable context, from the
            first lead through a lifetime of ownership.
          </p>
          <ul className="check-list">
            <li>Sales, service, inventory and finance aligned</li>
            <li>Live business visibility</li>
            <li>Secure role-based access</li>
          </ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
export function DetailPage({
  route,
}: {
  route: "customer-360" | "analytics-ai";
}) {
  const [name, title, text, mode] = info[route];
  return (
    <>
      <PageHero
        eyebrow={name.toUpperCase()}
        title={title}
        text={text}
        mode={mode}
        visual={route}
      />
      <section className="section container split-cards">
        {[
          [
            "Unified profile",
            "Every customer, vehicle and interaction in context.",
          ],
          [
            "Clear next action",
            "Follow-ups and alerts surface at the right moment.",
          ],
          [
            "Shared visibility",
            "Every department sees the same accurate story.",
          ],
        ].map(([heading, copy]) => (
          <article key={heading}>
            <Users size={22} />
            <h3>{heading}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </section>
      <Cta />
    </>
  );
}
export function PageHero({
  eyebrow,
  title,
  text,
  mode = "connected",
  visual,
}: {
  eyebrow: string;
  title: string;
  text: string;
  mode?: "connected" | "insight" | "workflow";
  visual?: string;
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{text}</p>
          <AppLink route="contact" className="button">
            Book a demo <ArrowRight size={16} />
          </AppLink>
        </div>
        <AbstractVisual mode={mode} variant={visual} />
      </div>
    </section>
  );
}
export function Cta() {
  const steps = [
    [
      ClipboardCheck,
      "Capture the signal",
      "A lead, job card or update enters one reliable workspace.",
      "All activity, one source of truth",
    ],
    [
      BellRing,
      "Make the next move",
      "The right person gets a clear, timely prompt to act.",
      "Smart, timely team prompts",
    ],
    [
      CircleCheck,
      "Keep everyone aligned",
      "Progress is visible without calls, sheets or status chasing.",
      "Every outcome stays visible",
    ],
  ] as const;
  return (
    <>
      <section className="operating-flow">
        <div className="container">
          <div className="flow-heading">
            <div>
              <p className="eyebrow">DESIGNED FOR THE REAL DAY</p>
              <h2>
                Clarity that keeps
                <br />
                the day moving.
              </h2>
            </div>
            <div className="flow-intro">
              <p className="lead">
                A simple operating rhythm gives every team the confidence to
                make the next customer moment better.
              </p>
              <span>ONE PLATFORM · EVERY TEAM · EVERY DAY</span>
            </div>
          </div>
          <div className="flow-steps">
            {steps.map(([Icon, title, copy, label], index) => (
              <article key={title}>
                <div className="flow-number">0{index + 1}</div>
                <div className="flow-icon">
                  <Icon size={22} />
                </div>
                <div>
                  <small>{label}</small>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <ArrowRight className="flow-arrow" size={18} />
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="proof-band">
        <div className="container proof-grid">
          <div>
            <b>ONE CLEAR WORKSPACE</b>
            <span>for every department</span>
          </div>
          <div>
            <b>FAST, GUIDED ROLLOUT</b>
            <span>built around your team</span>
          </div>
          <div>
            <b>REAL PEOPLE, REAL HELP</b>
            <span>whenever you need it</span>
          </div>
        </div>
      </section>
      <section className="cta-strip">
        <div className="container">
          <div>
            <p className="eyebrow">SEE THE DIFFERENCE</p>
            <h2>Bring your dealership into one view.</h2>
          </div>
          <AppLink route="contact" className="button">
            Talk to our team <ArrowRight size={16} />
          </AppLink>
        </div>
      </section>
    </>
  );
}
