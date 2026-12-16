import {
  ArrowRight,
  Check,
  CircleGauge,
  Wrench,
  BarChart3,
} from "lucide-react";
import type { RouteKey } from "../types/routes";
import { AppLink } from "../components/Link";
import { AbstractVisual } from "../components/ProductVisuals";
import { Cta, PageHero } from "./PlatformPages";
const detail = {
  "sales-crm": [
    "Sales & CRM",
    "Make every enquiry count.",
    "Capture leads, prioritise follow-ups and build stronger customer relationships.",
    "connected",
  ],
  workshop: [
    "Workshop management",
    "Keep every bay—and every customer—moving.",
    "Coordinate job cards, technicians, parts and delivery from one simple workspace.",
    "workflow",
  ],
  leadership: [
    "Dealer leadership",
    "See the full business before the day is done.",
    "Live performance data gives every leader the confidence to act quickly.",
    "insight",
  ],
} as const;
export function SolutionsPage() {
  const items = [
    [
      "Sales & CRM",
      "Convert more leads with one focused sales workspace.",
      "sales-crm",
      CircleGauge,
    ],
    [
      "Workshop",
      "Coordinate every job, bay and part without handoffs.",
      "workshop",
      Wrench,
    ],
    [
      "Leadership",
      "Make faster decisions with live performance data.",
      "leadership",
      BarChart3,
    ],
  ] as const;
  return (
    <>
      <PageHero
        eyebrow="SOLUTIONS FOR EVERY TEAM"
        title="Built around the way dealerships really work."
        text="Give sales, service and leadership the tools they need to deliver exceptional customer experiences."
        mode="workflow"
        visual="solutions"
      />
      <section className="section container solution-list">
        {items.map(([name, text, route, Icon], index) => (
          <article key={route}>
            <span>0{index + 1}</span>
            <Icon size={25} />
            <div>
              <h2>{name}</h2>
              <p>{text}</p>
            </div>
            <AppLink route={route} className="text-action">
              Explore <ArrowRight size={16} />
            </AppLink>
          </article>
        ))}
      </section>
      <Cta />
    </>
  );
}
export function SolutionDetailPage({
  route,
}: {
  route: "sales-crm" | "workshop" | "leadership";
}) {
  const [eyebrow, title, text, mode] = detail[route];
  return (
    <>
      <PageHero
        eyebrow={eyebrow.toUpperCase()}
        title={title}
        text={text}
        mode={mode}
        visual={route}
      />
      <section className="section container two-column">
        <div>
          <p className="eyebrow">DESIGNED FOR MOMENTUM</p>
          <h2>A calmer, clearer way to run the day.</h2>
        </div>
        <div>
          <p className="lead">
            Give your people the information and workflow they need right at the
            moment of action.
          </p>
          <ul className="check-list">
            <li>Role-specific queues and tasks</li>
            <li>Automated reminders and updates</li>
            <li>Live status for every customer</li>
          </ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
