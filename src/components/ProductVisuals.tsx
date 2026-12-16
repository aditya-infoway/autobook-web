import {
  BarChart3,
  BellRing,
  CheckCircle2,
  Sparkles,
  CarFront,
  Wrench,
  ShieldCheck,
  MessageCircle,
  Workflow,
  Gauge,
} from "lucide-react";
export function ProductVisual() {
  return (
    <div className="product-visual">
      <div className="visual-grid"></div>
      <div className="floating-pill revenue">
        <BarChart3 size={15} />
        <span>
          <small>MONTHLY SALES</small>
          <b>₹42.5L</b>
        </span>
      </div>
      <div className="app-window">
        <div className="window-top">
          <i></i>
          <i></i>
          <i></i>
          <span>app.autobook.in / dashboard</span>
        </div>
        <img src="/autobook-dashboard.png" alt="AutoBook dashboard" />
      </div>
      <div className="floating-pill leads">
        <BellRing size={15} />
        <span>
          <small>NEW LEADS</small>
          <b>
            128 <em>+24%</em>
          </b>
        </span>
      </div>
      <div className="floating-pill service">
        <CheckCircle2 size={15} />
        <span>
          <small>SERVICE DELIVERY</small>
          <b>96%</b>
        </span>
      </div>
    </div>
  );
}
const visualData: Record<
  string,
  {
    icon: typeof Sparkles;
    label: string;
    metric: string;
    caption: string;
    tabs: [string, string, string];
  }
> = {
  platform: {
    icon: Workflow,
    label: "Unified operations",
    metric: "4 teams",
    caption: "working together",
    tabs: ["Sales", "Service", "Inventory"],
  },
  "customer-360": {
    icon: MessageCircle,
    label: "Customer timeline",
    metric: "18 touchpoints",
    caption: "one complete view",
    tabs: ["Profile", "Timeline", "Vehicles"],
  },
  "analytics-ai": {
    icon: Gauge,
    label: "Growth signal",
    metric: "+24.6%",
    caption: "conversion this month",
    tabs: ["Revenue", "Leads", "Forecast"],
  },
  solutions: {
    icon: CarFront,
    label: "Every department",
    metric: "1 platform",
    caption: "one daily rhythm",
    tabs: ["Sales", "Workshop", "Leaders"],
  },
  "sales-crm": {
    icon: MessageCircle,
    label: "Lead priority",
    metric: "128 leads",
    caption: "ready for follow-up",
    tabs: ["New leads", "Follow-ups", "Deals"],
  },
  workshop: {
    icon: Wrench,
    label: "Workshop pulse",
    metric: "12 bays",
    caption: "on schedule today",
    tabs: ["Job cards", "Bays", "Parts"],
  },
  leadership: {
    icon: Gauge,
    label: "Business health",
    metric: "94%",
    caption: "target attainment",
    tabs: ["Today", "This month", "Branches"],
  },
  integrations: {
    icon: Workflow,
    label: "Sync status",
    metric: "8 systems",
    caption: "connected securely",
    tabs: ["Channels", "Payments", "Finance"],
  },
  pricing: {
    icon: Sparkles,
    label: "Built to scale",
    metric: "3 plans",
    caption: "tailored to you",
    tabs: ["Essentials", "Growth", "Enterprise"],
  },
  company: {
    icon: CarFront,
    label: "Built for people",
    metric: "2018",
    caption: "our journey began",
    tabs: ["Product", "People", "Promise"],
  },
  contact: {
    icon: MessageCircle,
    label: "A real conversation",
    metric: "30 min",
    caption: "personal walkthrough",
    tabs: ["Your goals", "Walkthrough", "Next steps"],
  },
  careers: {
    icon: Sparkles,
    label: "Build the future",
    metric: "12 roles",
    caption: "open today",
    tabs: ["Design", "Engineering", "Success"],
  },
  security: {
    icon: ShieldCheck,
    label: "Always protected",
    metric: "99.9%",
    caption: "platform availability",
    tabs: ["Access", "Data", "Continuity"],
  },
  support: {
    icon: MessageCircle,
    label: "Here to help",
    metric: "< 10 min",
    caption: "average first reply",
    tabs: ["Start", "Learn", "Resolve"],
  },
};
export function AbstractVisual({
  mode = "connected",
  variant = mode,
}: {
  mode?: "connected" | "insight" | "workflow";
  variant?: string;
}) {
  const data = visualData[variant] || visualData.platform;
  const Icon = data.icon;
  return (
    <div className={`abstract-visual ${mode} visual-${variant}`}>
      <div className="visual-noise"></div>
      <div className="orb orb-one"></div>
      <div className="orb orb-two"></div>
      <div className="product-board">
        <div className="board-nav">
          <i></i>
          <i></i>
          <i></i>
          <span>AutoBook / workspace</span>
        </div>
        <div className="board-tabs">
          {data.tabs.map((tab, index) => (
            <b className={index === 0 ? "active" : ""} key={tab}>
              {tab}
            </b>
          ))}
        </div>
        <div className="board-body">
          <div className="board-stat">
            <Icon size={18} />
            <span>
              <small>{data.label}</small>
              <b>{data.metric}</b>
            </span>
          </div>
          <div className="board-chart">
            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
          <div className="board-list">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
      <div className="visual-card card-a">
        <Icon size={17} />
        <b>{data.label}</b>
        <small>Live AutoBook workspace</small>
      </div>
      <div className="visual-card card-b">
        <b>{data.metric}</b>
        <small>{data.caption}</small>
      </div>
      <div className="signal signal-one"></div>
      <div className="signal signal-two"></div>
    </div>
  );
}
