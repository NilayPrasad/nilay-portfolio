/**
 * The case studies.
 *
 * Everything here is white-labelled by design: no employer, client,
 * product, competitor, or person is named anywhere in visible copy.
 * Confidential relationships are described by sector and scope only.
 *
 * Imagery is intentionally absent — each project declares labelled
 * placeholder slots instead, so nothing ships until real, cleared
 * artwork replaces it. Give a slot a `src` to swap it in.
 */

/** Body strings may wrap a phrase in **markers** to emphasise it in place.
 *  Used for the facts worth catching on a skim. */
export type ProjectBlock = {
  n: string;
  label: string;
  body?: string[];
  /** Rendered as a plus-marked list under the block copy. */
  items?: string[];
};

export type Metric = { value: string; label: string };

/** A band of evidence. Each project shows only the kind it can honestly
 *  support: KPIs where results are verified, outcomes where they are not.
 *  `context` describes the scale of the problem and is never an outcome. */
export type Evidence = {
  label: string;
  takeaway?: string;
  metrics?: Metric[];
  points?: string[];
  /** Source or scope line set under the band. */
  note?: string;
};

export type Slot = {
  label: string;
  /** Set this to a real path once cleared artwork exists. */
  src?: string;
  /** Tall artwork: the gallery sets portrait slots side by side at 4:5
   *  instead of cropping them into a landscape frame. */
  portrait?: boolean;
  /** Square artwork: grouped like portrait slots, shown at 1:1. */
  square?: boolean;
  /** CSS object-position, to keep the subject in frame when cropped. */
  position?: string;
  /** Sets the image into the page after this section, captioned, instead
   *  of in a closing Screens gallery. "cover" shows it only as the work
   *  card cover, for an image the page already draws. */
  at?: SlotAnchor;
};

export type SlotAnchor =
  | "details"
  | "context"
  | "groundwork"
  | "features"
  | "agents"
  | "solved"
  | "contribution"
  | "evidence"
  | "cover";

/** A named agent in a diagram. Generic role names only, never a product name. */
export type AgentNode = { name: string; role?: string };

/** One step of an agent pipeline. `asIs` is the manual step it replaces;
 *  `human` marks the steps that stop for a person to decide. */
export type PipelineStep = {
  name: string;
  agent?: string;
  asIs?: string;
  toBe?: string;
  human?: boolean;
};

/** Agent architecture, drawn on the case page by AgentDiagram. */
export type AgentDiagram =
  | {
      kind: "hierarchy";
      label: string;
      root: AgentNode;
      /** What a group box is, shown on each one. Defaults to "Lead agent". */
      groupLabel?: string;
      groups: (AgentNode & { children?: AgentNode[] })[];
      /** One line on where people step in. */
      humans?: string;
      note?: string;
    }
  | {
      kind: "pipeline";
      label: string;
      steps: PipelineStep[];
      note?: string;
    };

export type Project = {
  n: string;
  slug: string;
  title: string;
  tag: string;
  status: "full" | "soon";
  /** Home row: disciplines, shown as the card's tag. */
  roles: string[];
  /** Home row: one-line description. */
  blurb: string;
  /** Meta line: role, sector, confidentiality, year. */
  facts: string[];
  year: string;
  /** Drives the filter rail on the work index. */
  category: string;
  lede: string;
  /** Shown above the blocks when a project needs a white-labelling note. */
  note?: string;
  blocks: ProjectBlock[];
  features?: string[];
  featuresLabel?: string;
  personas?: string[];
  tokens?: { name: string; value: string }[];
  typeface?: string;
  /** Scale of the environment, shown ahead of the case study. */
  context?: Evidence;
  evidence?: Evidence;
  /** Agent hierarchy and pipeline diagrams, shown after the groundwork. */
  agents?: AgentDiagram[];
  /** Coming-soon stubs list what the page will cover. */
  willCover?: string[];
  slots: Slot[];
};

export const projects: Project[] = [
  /* ── 01 ─────────────────────────────────────────────────────────── */
  {
    n: "01",
    slug: "agentic-operations-platform",
    title: "Agentic Operations Platform",
    tag: "Case study — (01)",
    status: "full",
    roles: ["UX design", "Design systems", "Agentic flows"],
    blurb:
      "Agentic AI that senses, decides, and acts across enterprise operations — from research to a documented design system.",
    facts: [
      "Lead UX & Visual Design",
      "Enterprise finance operations",
      "Client confidential",
      "2025",
    ],
    year: "2025",
    category: "UX Design",
    lede:
      "An AI-powered platform that connects and optimizes enterprise process operations end-to-end. Autonomous agents sense, decide, and act across procure-to-pay, order-to-cash, and record-to-report — collaborating with each other and with people to turn operations from a transactional, rules-driven function into a strategic, adaptive engine.",
    blocks: [
      {
        n: "01",
        label: "Research",
        body: [
          "The previous generation was **point solutions**: largely RPA and workflow, with bespoke AI assets, loose data capture, and **no common process taxonomy**. **Every exception bounced back to a human**.",
          "**Stakeholder interviews, workflow mapping, and data-flow analysis** surfaced the bottlenecks. **Personas were defined per process area** and a shared success matrix agreed.",
        ],
      },
      {
        n: "02",
        label: "Ideation",
        body: [
          "Problem statement: how might we evolve the platform into an **agentic AI engine** that **proactively orchestrates end-to-end processes** with **transparency, control, and trust**?",
          "Explored agent behaviours, cross-process collaboration, and **a single interface language** across Discover, Define, Design, Develop, and Deliver.",
        ],
      },
      {
        n: "03",
        label: "Feature system",
        body: [
          "**Seven capabilities**, each addressing a different layer of the orchestration problem.",
        ],
      },
      {
        n: "04",
        label: "How it was solved",
        body: [
          "Unified **30+ apps into one ecosystem**. Agents **handle routine decisions** and **escalate exceptions** to a human companion.",
          "A **glassmorphic design system** (violet-led palette, full component library) **documented for handoff**, with a structured review-and-feedback loop.",
        ],
      },
      {
        n: "05",
        label: "My Contribution",
        body: [
          "I owned **UX and UI end to end**, starting from the problem rather than the screens: **most of the delay sat in the handoffs, not the work**. I wrote the problem statements, mapped **as-is and to-be flows** for each process area, and built personas for the coordinator, analyst, and manager.",
          "I defined the **information architecture** and the **agentic review loop**, so a person can always see what an agent did and why. Then the interface: flows, component states, a documented design system, **accessibility specified with the components**, and motion that tells agent states apart, refined through build.",
        ],
        items: [
          "Problem statements, as-is and to-be flows",
          "Persona research across coordinator, analyst, and manager",
          "Information architecture and the agentic review loop",
          "Interface design, component states, and the design system",
          "Accessibility specified with the components",
          "Motion and microinteraction for agent states and escalation",
        ],
      },
    ],
    featuresLabel: "Feature system (7)",
    features: [
      "Master Blueprint",
      "Digital Core Integration",
      "Knowledge Brain",
      "AI & Common Services",
      "Observance",
      "Orchestration",
      "Companion",
    ],
    personas: ["Team Lead", "Analyst"],
    tokens: [
      { name: "Primary", value: "#710CCF" },
      { name: "Error", value: "#FB3B52" },
      { name: "Alert", value: "#FFAE00" },
      { name: "Heading", value: "#222222" },
      { name: "Body", value: "#696F8C" },
    ],
    typeface: "Graphik",
    evidence: {
      label: "KPIs & Business Impact",
      metrics: [
        { value: "95%+", label: "First-time-right process accuracy" },
        { value: "80%", label: "Cycle-time reduction" },
        { value: "$70M", label: "Business value from touchless transactional processes" },
        { value: "30+", label: "Applications unified into one ecosystem" },
      ],
      note: "Platform-level impact figures supplied by the business/program team; outcomes reflect the wider transformation and are not attributed solely to UX design.",
    },
    slots: [
      { label: "Welcome screen — faster decisions, enhanced insights", src: "/projects/agentic-operations-platform/01.jpg", at: "details" },
      { label: "Landscape view — workforce distribution map", src: "/projects/agentic-operations-platform/02.jpg", at: "groundwork" },
      { label: "Document processing — live and digitized view", src: "/projects/agentic-operations-platform/03.jpg", at: "groundwork" },
      { label: "Agentic huddle — agents resolving an exception", src: "/projects/agentic-operations-platform/04.jpg", at: "solved" },
      { label: "Activity log — agent correspondence", src: "/projects/agentic-operations-platform/05.jpg", at: "solved" },
      { label: "Reconciliation dashboard", src: "/projects/agentic-operations-platform/06.jpg", at: "features" },
    ],
  },

  /* ── 02 ─────────────────────────────────────────────────────────── */
  {
    n: "02",
    slug: "talent-intelligence-platform",
    title: "Talent Intelligence Platform",
    tag: "Case study — (02)",
    status: "full",
    roles: ["UX design", "Data visualization", "Agentic AI"],
    blurb:
      "Real-time workforce demand–supply forecasting with predictive alerts and an agentic assistant.",
    facts: [
      "Lead UX & Visual Design",
      "Workforce demand–supply intelligence",
      "Client confidential",
      "2025",
    ],
    year: "2025",
    category: "UX Design",
    lede:
      "A real-time platform that helps HR and delivery leaders manage workforce demand and supply — forecasting where skills and roles will be needed, surfacing internal and external talent, and using predictive alerts and an agentic assistant to keep the workforce proactively aligned with business demand.",
    blocks: [
      {
        n: "01",
        label: "Research",
        body: [
          "Organizations struggle to **align the workforce with fast-changing needs**. Forecasting demand and matching internal and external talent is slow, causing **skill gaps and costly recruitment**.",
          "Stakeholder interviews, a **design hackathon**, workflow mapping, and demand–supply data-flow analysis. **Four personas** were defined, with **end-to-end journeys** mapped for each.",
        ],
      },
      {
        n: "02",
        label: "Ideation",
        body: [
          "An **agentic AI layer** that assesses **demand and supply in real time**.",
          "Brainstormed features, wireframes, and journeys; prioritized **surge alerts, overdue tracking, and gap forecasting**; defined **a clear module navigation**.",
        ],
      },
      {
        n: "03",
        label: "Feature system",
        body: ["**Four capabilities** spanning planning, execution, foresight, and transparency."],
      },
      {
        n: "04",
        label: "How it was solved",
        body: [
          "A **four-hub information architecture**: Cognitive Command Centre, Manage Demand, Manage Supply, and a summary dashboard, with **GenAI across modules**.",
          "**Predictive alerts** and an assistant shift planning **from reactive to proactive**. The glassmorphic design language was **documented for handoff**.",
        ],
      },
      {
        n: "05",
        label: "My Contribution",
        body: [
          "The brief asked for dashboards, but the thinking pointed elsewhere: **the real problem was demand and supply data living in separate systems**, so gaps only surfaced after they had cost a quarter. I reframed it into problem statements, identified the personas, and put **the gap, its cause, and the action on one surface**.",
          "I defined the **information architecture** and **an alert model that separates what to watch from what to act on**, then designed the dashboards and the agentic assistant for readability in dense data. I owned motion too: chart updates, alerts, and the assistant's thinking, streaming, and resolved states each read differently.",
        ],
        items: [
          "Problem statements reframed from the original brief",
          "Persona identification and as-is to to-be journeys",
          "Module information architecture and the alert model",
          "High-fidelity dashboards and the agentic assistant",
          "Readability and accessibility across dense data",
          "Motion for alerts, surge states, and assistant feedback",
        ],
      },
    ],
    featuresLabel: "Feature system (4)",
    features: [
      "Workforce planning & demand–supply forecasting",
      "Agentic task execution & insight generation",
      "Focus Hub — future alerts & watchouts",
      "Agentic Huddle — watch the agents collaborate",
    ],
    personas: [
      "Talent Supply Chain Lead",
      "Recruitment Manager",
      "Demand Analyst",
      "Business Lead",
    ],
    tokens: [
      { name: "Primary", value: "#7500C0" },
      { name: "Error", value: "#FB3B52" },
      { name: "Alert", value: "#FFAE00" },
      { name: "Success", value: "#66A352" },
      { name: "Body", value: "#696F8C" },
    ],
    typeface: "Graphik",
    evidence: {
      label: "Key Outcomes",
      takeaway: "Reactive workforce planning → Predictive workforce intelligence",
      points: [
        "Established the product's four-hub information architecture",
        "Delivered demand and supply forecasting workflows",
        "Introduced predictive alerts for surge, overdue demand and talent gaps",
        "Designed agent-assisted workforce planning experiences",
        "Defined high-fidelity flows and a roadmap into implementation",
      ],
    },
    slots: [
      { label: "Command centre — revenue, supply and profitability", src: "/projects/talent-intelligence-platform/01.jpg", at: "details" },
      { label: "Agent — conversational demand intake", src: "/projects/talent-intelligence-platform/02.jpg", at: "groundwork" },
      { label: "Dashboard summary — deployment, learning and recruitment", src: "/projects/talent-intelligence-platform/03.jpg", at: "groundwork" },
      { label: "Filters over the command centre, in dark mode", src: "/projects/talent-intelligence-platform/04.jpg", at: "solved" },
      { label: "Command centre in dark mode", src: "/projects/talent-intelligence-platform/05.jpg", at: "solved" },
      { label: "Manage demand — forecast with AI insights", src: "/projects/talent-intelligence-platform/06.jpg", at: "features" },
    ],
  },

  /* ── 03 ─────────────────────────────────────────────────────────── */
  {
    n: "03",
    slug: "enquiry-management-system",
    title: "Enquiry Management System",
    tag: "Case study — (03)",
    status: "full",
    roles: ["UX research", "Product design", "Design systems"],
    blurb:
      "An enquiry platform for two-wheeler dealerships — research, a UX audit, and a dual-persona redesign. M.Des graduation project.",
    facts: [
      "UX Designer (solo)",
      "Automotive retail · 2-wheeler",
      "M.Des graduation · OEM confidential",
      "2024",
    ],
    year: "2024",
    category: "UX Research",
    lede:
      "An enquiry management system for two-wheeler dealerships that logs, tracks, and manages every walk-in enquiry — so no lead falls through the cracks and management gets a bird's-eye view to predict sales performance.",
    note:
      "Academic project. The manufacturer and the three benchmarked dealerships are genericized as Dealership A, B, and C.",
    blocks: [
      {
        n: "01",
        label: "Research",
        body: [
          "Most manufacturers run enquiry management through a **CRM website and app**, routing enquiries from dealer manager to sales rep to admin, and tagging them **hot, warm, or cold**.",
          "**Benchmarked the walk-in experience at three competitor dealerships** — tablet, paper, and desktop respectively. Interviewed sales executives: behaviour is **offline-first**, **follow-up is valued most**, and usage varies sharply by point in the journey.",
          "A **UX audit** covered onboarding, hierarchy, interaction, consistency, and navigation.",
        ],
      },
      {
        n: "02",
        label: "Ideation",
        items: [
          "Improve training with a **guided walkthrough**",
          "**Smart enquiry creation**, prioritized by customer type and temperature",
          "Reduce cognitive load with a **vehicle catalogue**",
          "**Compare vehicles** side by side",
          "Add value at touchpoints — **quotations and brochures**",
          "Create an initial enquiry with **minimal details**",
        ],
      },
      {
        n: "03",
        label: "Feature system",
        body: ["**Five capabilities** covering the lead from first walk-in to follow-up."],
      },
      {
        n: "04",
        label: "How it was solved",
        body: [
          "A **dual-persona app**. A **Sales Executive dashboard and CRM** to run the day (sales analysis, test drives, revenue, funnel, demographics), plus a **Customer Walk-In showcase mode**: compare vehicles, specs and colour, interactive feature identification, then capture the enquiry.",
          "A **dark, high-contrast system** tuned for a **dealership tablet**.",
        ],
      },
      {
        n: "05",
        label: "My Contribution",
        body: [
          "**Solo, end to end.** My research and UX audit showed the problem was **the process as much as the software**: enquiries captured twice, follow-ups that relied on memory, and showroom conversations interrupted by data entry. Mapping both personas' journeys, I **removed the steps that existed for the system rather than the person**.",
          "I split the product into a **CRM mode** and a **customer-facing showcase mode**, designed the full interface and style guide, treated **accessibility and one-handed reach** as constraints from the start, and kept motion light so feedback is immediate and never blocks the next tap.",
        ],
        items: [
          "Research and a UX audit of the existing process",
          "Problem statements, personas, and pain-point mapping",
          "As-is and to-be journeys for both personas",
          "Information architecture across CRM and showcase modes",
          "Full interface design with a style guide",
          "Accessibility and one-handed reach as constraints",
          "Motion and capture feedback tuned for live use",
        ],
      },
    ],
    featuresLabel: "Feature system (5)",
    features: [
      "Lead Tracking",
      "Automated Responses",
      "CRM Integration",
      "Analytics & Reporting",
      "Follow-Up Management",
    ],
    personas: ["Sales Executive", "Customer Walk-In"],
    tokens: [
      { name: "Primary", value: "#0030DC" },
      { name: "Critical", value: "#CC0000" },
      { name: "Base", value: "#000000" },
      { name: "Surface", value: "#FFFFFF" },
    ],
    typeface: "Montserrat",
    evidence: {
      label: "Research & Design Evidence",
      takeaway: "One dealership platform. Two distinct moments of use.",
      metrics: [
        { value: "3", label: "Dealerships benchmarked across different enquiry-capture models" },
        { value: "2", label: "Experience modes: Sales Executive and Customer Walk-In" },
        { value: "End to end", label: "Project ownership: research → UX audit → ideation → product design → high-fidelity output" },
      ],
      note: "Field KPIs are not applicable — this was an academic project.",
    },
    slots: [
      { label: "Sales executive dashboard", src: "/projects/enquiry-management-system/01.jpg", portrait: true, at: "groundwork" },
      { label: "Customer walk-in — electric series showcase", src: "/projects/enquiry-management-system/02.jpg", at: "details" },
      { label: "Motorcycle series showcase", src: "/projects/enquiry-management-system/03.jpg", at: "features" },
      { label: "Analytics — enquiries and conversions", src: "/projects/enquiry-management-system/04.jpg", portrait: true, at: "groundwork" },
      { label: "Model detail — specs, compare and book a test ride", src: "/projects/enquiry-management-system/05.jpg", at: "features" },
      { label: "Inventory — stock and sales trend", src: "/projects/enquiry-management-system/06.jpg", at: "solved" },
      { label: "Training and development library", src: "/projects/enquiry-management-system/07.jpg", portrait: true, at: "groundwork" },
    ],
  },

  /* ── 04 ─────────────────────────────────────────────────────────── */
  {
    n: "04",
    slug: "immersive-boardroom-experience",
    title: "Immersive Boardroom Experience",
    tag: "Case study — (04)",
    status: "full",
    roles: ["Experience design", "Motion", "Art direction"],
    blurb:
      "A presenter-led, motion-driven boardroom experience built for high-stakes CXO conversations.",
    facts: [
      "Lead Experience & Motion Design",
      "Concept → Motion → Build-to-intent",
      "Executive experience · sales enablement",
      "Client confidential · 2025",
    ],
    year: "2025",
    category: "Experience Design",
    lede:
      "A presenter-led, immersive boardroom experience built to pitch a global firm's India technology centers to visiting CXOs — compressing decades of scale, global reach, and reinvention into a single guided, cinematic conversation, with no slides in the room.",
    blocks: [
      {
        n: "01",
        label: "The brief",
        body: [
          "**650+ CXOs visit each year**, and **the pitch has to land in one session**. The story is huge: global headcount, a fifteen-city India footprint, twenty-plus years of delivery evolution, five pillars, and client proof.",
          "Turn it into **one guided experience a presenter drives live** — **no slides** — diving deep where a given executive cares, then **returning cleanly**.",
        ],
      },
      {
        n: "02",
        label: "Experience structure",
        body: [
          "Opens on a **personalized welcome** that **greets the executives by name**, branded to their company, with all systems active and agents ready.",
          "**Three modes**: **Overview** — a global globe, India map, differentiators, and the reinvention journey. **Journey** — five pillars, each a 3D world. **Case Studies** — a spin-to-explore function wheel leading to client proof.",
        ],
      },
      {
        n: "03",
        label: "The story it puts in the room",
        body: [
          "**Four figures carry the scale** of the argument, each rendered as a **live, navigable object** rather than a bullet.",
        ],
      },
      {
        n: "04",
        label: "Signature moments",
        body: ["**Eight moments** the presenter can reach for, in **any order the room needs**."],
      },
      {
        n: "05",
        label: "Motion & 3D craft",
        body: [
          "Every pillar carries **its own generative 3D render** — spheres, an orbital atom, a globe, a function wheel — and transitions run to **millisecond-level motion specs**.",
          "I authored **the motion specs and the agent master prompts** so **AI could build to intent**, holding the language consistent across **a dozen pivots**. Dark, cinematic canvas; violet and teal accents; glassmorphic cards.",
        ],
      },
      {
        n: "06",
        label: "My Contribution",
        body: [
          "The problem was format: **a 45-minute CXO conversation cannot be a deck**. I designed for two audiences, a presenter who must steer without appearing to operate software and CXOs who need it to be about their business, around **a spine any branch can leave and return to**.",
          "I set the information architecture with **guaranteed return paths**, designed the interface and signature moments to be **legible at boardroom distance**, and **specified motion to the millisecond**. I paired with the development team through build and ran QA by rehearsing the paths presenters actually take.",
        ],
        items: [
          "Framed the problem and the narrative architecture",
          "Audience identification across presenter and CXO",
          "As-is session mapping and the to-be branching structure",
          "Information architecture with guaranteed return paths",
          "Interface and signature moments, legible at distance",
          "Motion specified to millisecond timing",
          "Paired through build and ran QA on the live experience",
        ],
      },
    ],
    featuresLabel: "Signature moments (8)",
    features: [
      "Personalized welcome",
      "Global presence — dot-matrix globe",
      "India footprint — interactive map",
      "Key differentiators",
      "Reinvention journey arc",
      "Journey pillars carousel",
      "Gen AI orbital model",
      "Case-study function wheel",
    ],
    personas: [
      "Orchestrating the Ecosystem",
      "Talent Transformation",
      "Gen AI-Led Delivery",
      "Deep Industry & Functional Expertise",
      "Pervasive Innovation",
    ],
    context: {
      label: "Experience Context",
      metrics: [
        { value: "650+", label: "CXO visits annually" },
        { value: "1.14M+", label: "Global workforce represented in the story" },
        { value: "350K+", label: "India workforce represented" },
        { value: "15+", label: "India locations" },
        { value: "23+", label: "Years of evolution compressed into the experience narrative" },
      ],
    },
    evidence: {
      label: "Experience Outcomes",
      points: [
        "Replaced a conventional slide-based pitch with a presenter-controlled digital experience",
        "Created three navigable storytelling modes",
        "Structured five transformation pillars into immersive story worlds",
        "Enabled presenters to move non-linearly based on executive interest",
        "Delivered motion specifications and build-to-intent QA for implementation consistency",
      ],
    },
    slots: [
      { label: "Personalized welcome", src: "/projects/immersive-boardroom-experience/01.jpg", at: "details" },
      { label: "Journey pillars — compressing the journey", src: "/projects/immersive-boardroom-experience/02.jpg", at: "details" },
      { label: "New model of delivery, on the touch kiosk", src: "/projects/immersive-boardroom-experience/03.jpg", at: "contribution" },
      { label: "Function deep-dive, on the touch kiosk", src: "/projects/immersive-boardroom-experience/04.jpg", portrait: true, at: "groundwork" },
      { label: "Our presence — global headcount", src: "/projects/immersive-boardroom-experience/05.jpg", at: "features" },
      { label: "Country view — headcount by city", src: "/projects/immersive-boardroom-experience/06.jpg", at: "features" },
      { label: "Reinvention journey — two decades of delivery", src: "/projects/immersive-boardroom-experience/07.jpg", at: "contribution" },
      { label: "Impact in numbers — executive visits", src: "/projects/immersive-boardroom-experience/08.jpg", portrait: true, at: "groundwork" },
    ],
  },

  /* ── 05 ─────────────────────────────────────────────────────────── */
  {
    n: "05",
    slug: "customer-service-resolution-workspace",
    title: "Customer Service Resolution Workspace",
    tag: "Case study — (05)",
    status: "full",
    roles: ["UX design", "Agentic flows", "Design engineering"],
    blurb:
      "An agentic customer-service workspace where agents prepare every request and people decide only the exceptions.",
    facts: [
      "AI Architect & Envisioner",
      "Foodservice distribution · customer service",
      "Client confidential",
      "2026",
    ],
    year: "2026",
    category: "UX Design",
    lede:
      "An agentic workspace for a foodservice distributor's customer-service desk. Every request, whether it arrives by email, call, SMS or the ordering portal, becomes one clean case. Agents read it, validate it and complete clean requests touchless. The service representative handles only the exceptions, and approvers keep the decisions on credit, price and vendor.",
    blocks: [
      {
        n: "01",
        label: "Research",
        body: [
          "Representatives picked up **every request by hand**, worked out the reason code, then looked up the same details across **four to six systems and two ERPs**. They chased missing information and approvals for **24–48 hours**, then wrote back and closed by hand.",
          "Working from **26 process maps and job aids**, the as-is was mapped as **six stages and 24 steps**, with **twelve pain points**. Most reason codes were **unmapped**, and the rules varied by market and **lived in people's heads**.",
        ],
      },
      {
        n: "02",
        label: "Ideation",
        body: [
          "North Star: **every request becomes one clean case**. Agents do the routine work, and **people step in only for unusual cases**.",
          "**Fix the work first, agents last.** Simplify, standardize and automate come before any agent. Agents then act on **risk-based autonomy**: low risk runs alone, medium risk is prepared by an agent and confirmed by a person, and high risk is decided by a person.",
        ],
      },
      {
        n: "03",
        label: "Feature system",
        body: ["**Two workspaces on one system**: the representative's desk and the team lead's floor."],
        items: [
          "Dashboard with a live **orchestrator view** and where every request sits by stage",
          "**Incoming request pipeline**: agents work the queue step by step",
          "Case view with the **agent trail**, the rules applied and **one decision panel**",
          "**Communication hub** across email, SMS, calls, portal and chat, tied to each request",
          "Customer 360 with rules, contracts and order history",
          "**Agent hub**: hierarchy, learned patterns, responsible AI and guardrails",
          "Scorecard with **QA evidence per request**",
          "Team lead: command centre, **smart allocation to validate**, team floor and deferred requests",
        ],
      },
      {
        n: "04",
        label: "Agent architecture",
        body: [
          "**One orchestrator** holds every request: its state, the SLA clocks, the human-in-the-loop gates and **the audit trail**. It routes work and **never decides an approval**.",
          "**Six super agents** each own a process group and **lead their own sub-agents**. **Twenty-three utility agents** each do one job: intent, triage, PO extraction, product mapping, account lookup, reason codes, fraud checks, smart allocation and quality checks. All reads and writes run through **deterministic services and RPA bots**, and **every write passes a risk gate** and is read back.",
          "People step in by design. Anything **above the autonomy limit**, or anything that trips a **stop-and-ask trigger**, lands in front of the representative. Some actions are **never done without a person**: messaging a customer, changing price or customer rules, promising delivery past cut-off, and approving credits.",
        ],
        items: [
          "Pipeline: validation and triage → product mapping → communication and exceptions → order-entry bot → closure service",
          "Stop-and-ask triggers: low confidence, risk above the limit, unusual quantity, no approved substitute, missing PO",
          "Learned patterns change nothing until a person promotes them",
        ],
      },
      {
        n: "05",
        label: "How it was solved",
        body: [
          "On the **representative's desk**, agents prepare each request and **stop only where a person is needed**. In the **team lead view**, an agent allocates work with recorded reasons, and the lead **validates or moves** it.",
          "An **agent hub** makes the hierarchy, its guardrails and what it has learned **visible and pausable**. Green leads the palette, and **violet marks anything an agent did**. It became a **standalone clickable prototype**, with AI turning the design thinking into a working build.",
        ],
      },
      {
        n: "06",
        label: "My Contribution",
        body: [
          "The thinking came before any agent. Reading the process maps, I saw that **the effort sat in lookups, chasing and re-keying**, not in breached SLAs, so the answer was **one clean case per request**, not a faster queue. I set the North Star, the two personas and a to-be flow where **agents prepare and people decide**.",
          "As AI architect, I designed **the layered agent system**: what the orchestrator holds, which super agent owns which process, where **risk-based autonomy** stops for a person, and which actions are **never done without one**. AI then carried that thinking into **a working digital prototype**, built from master prompts I wrote and refined until the build matched the intent.",
        ],
        items: [
          "Reframed the problem: one clean case, not a faster queue",
          "Personas for the service representative and the team lead",
          "To-be flow with risk-based autonomy and human gates",
          "Information architecture across the representative's desk and the team lead view",
          "Agent hierarchy, live pipelines, agent trail and guardrails made legible",
          "Interface design, brought to a working prototype through AI",
        ],
      },
    ],
    agents: [
      {
        kind: "hierarchy",
        label: "Agent hierarchy",
        groupLabel: "Super agent",
        root: {
          name: "Case Orchestrator",
          role: "Holds state, SLA clocks, human gates and the audit trail",
        },
        groups: [
          {
            name: "Outreach",
            role: "Coordinates outbound messages and follow-up",
            children: [
              { name: "Communication Agent", role: "Drafts messages, reads replies, confirms" },
              { name: "Dunning Agent", role: "Decides what to chase, who, and when" },
            ],
          },
          {
            name: "Approval Coordinator",
            role: "Routes each request to the right approver; never approves",
          },
          {
            name: "Evidence Checker",
            role: "Checks approval proof and evidence are complete",
            children: [
              { name: "Evidence Validator Agent", role: "Reads approval proof and the signer's title" },
              { name: "Credit Analysis Agent", role: "Reads photos and labels; suggests code and qty" },
            ],
          },
          {
            name: "Exception",
            role: "Identifies exceptions and routes them to clearing",
            children: [
              { name: "Exception Identifier Agent", role: "Identifies and classifies exceptions" },
              { name: "Clear Exception Agent", role: "Chooses substitute, accept, cancel or wait" },
            ],
          },
          {
            name: "Risk-Based Autonomy",
            role: "Decides autonomous write or human review, by risk",
            children: [{ name: "Risk Assessment Agent", role: "Scores transaction risk at the write gate" }],
          },
          {
            name: "AI for BI",
            role: "Reporting and insight across the desk",
          },
        ],
        humans:
          "The representative decides anything above the autonomy limit or that trips a stop-and-ask trigger; the team lead validates allocation.",
        note: "One orchestrator, six super agents and 23 utility agents in all. Shared utility agents report to the orchestrator directly and are not drawn.",
      },
    ],
    personas: ["Customer Service Representative", "Team Lead"],
    tokens: [
      { name: "Primary", value: "#558618" },
      { name: "Agent", value: "#4A3BBE" },
      { name: "Error", value: "#DC2626" },
      { name: "Heading", value: "#1D2733" },
      { name: "Body", value: "#63707E" },
    ],
    typeface: "Plus Jakarta Sans",
    context: {
      label: "Problem Context",
      metrics: [
        { value: "~2,000", label: "Emails a day triaged by hand" },
        { value: "83", label: "Reason codes, only 22 mapped to a process" },
        { value: "4–6", label: "Systems looked up per request, across two ERPs" },
        { value: "24–48h", label: "Waits on missing information or approvals" },
        { value: "24", label: "As-is steps across six stages" },
      ],
      note: "Problem-scale figures from the process analysis. The to-be effort savings were hypotheses and are not shown.",
    },
    evidence: {
      label: "Key Outcomes",
      takeaway: "Manual, system-hopping case work → Agents prepare, people decide",
      points: [
        "Designed one workspace for two roles: the representative's desk and the team lead view",
        "Made a layered agent system legible: one orchestrator, six super agents, 23 utility agents",
        "Built live agent pipelines that show every step, bot call and hand-off",
        "Defined guardrails: an autonomy limit, stop-and-ask triggers and human-only actions",
        "Delivered a standalone clickable prototype built with AI from master prompts",
      ],
    },
    slots: [
      { label: "Dashboard — live orchestrator and requests by stage", src: "/projects/customer-service-resolution-workspace/01.jpg", at: "details" },
      { label: "Agent hub — orchestrator, super agents and sub-agents", src: "/projects/customer-service-resolution-workspace/02.jpg", at: "agents" },
      { label: "Request pipeline — agents working requests in parallel", src: "/projects/customer-service-resolution-workspace/03.jpg", at: "groundwork" },
      { label: "Case view — agent trail and the one decision left", src: "/projects/customer-service-resolution-workspace/04.jpg", at: "solved" },
      { label: "Agent detail — what a super agent leads, its tools and limits", src: "/projects/customer-service-resolution-workspace/05.jpg", at: "agents" },
      { label: "Guardrails — autonomy limit, stop-and-ask triggers, human-only actions", src: "/projects/customer-service-resolution-workspace/06.jpg", at: "solved" },
      { label: "Team lead command centre — allocation to validate", src: "/projects/customer-service-resolution-workspace/07.jpg", at: "contribution" },
      { label: "Communication hub — every channel tied to its request", src: "/projects/customer-service-resolution-workspace/08.jpg", at: "groundwork" },
    ],
  },

  /* ── 06 ─────────────────────────────────────────────────────────── */
  {
    n: "06",
    slug: "credit-onboarding-workspace",
    title: "Credit Onboarding Workspace",
    tag: "Case study — (06)",
    status: "full",
    roles: ["UX design", "Agentic flows", "Design engineering"],
    blurb:
      "An agentic credit-onboarding workspace where an orchestrator runs every new customer through agent stages and people step in only at defined gates.",
    facts: [
      "AI Architect & Envisioner",
      "Foodservice distribution · credit & collections",
      "Client confidential",
      "2026",
    ],
    year: "2026",
    category: "UX Design",
    lede:
      "A to-be prototype for the credit and collections team of a foodservice distributor. New customer applications arrive, an orchestrator agent runs each one through intake, validation, matching, eligibility and an approval pack, and the credit coordinator steps in only where a gate needs a person. Later versions bring sales-territory setup, route transfers and multi-unit locations into the same workspace.",
    note:
      "Conceived and architected by me, then built with AI from my master prompts. Every customer, person and figure in the prototype is fictional demo data. Thresholds are illustrative and labelled as such in the UI.",
    blocks: [
      {
        n: "01",
        label: "Research",
        body: [
          "Credit setup meant **re-keying one application across several disconnected systems**: a credit-application portal, a green-screen account system, customer master data and invoicing. **Missing documents were chased by email** and decisions sat in inboxes.",
          "Worked from the **as-is and to-be process model** and the transformation model. Seven roles were mapped: **credit coordinator, QA analyst, final approver, sales VP, ops manager, territory manager and AR deduct**.",
        ],
      },
      {
        n: "02",
        label: "Ideation",
        body: [
          "Problem statement: how might agents **do the reading, checking and drafting** while **credit decisions stay with people**, and every step stays **visible and auditable**?",
          "Set one boundary early: **agents may read, extract, compare, explain and recommend**. **Human QA and authorised approval** are mandatory before anything is written to a system.",
        ],
      },
      {
        n: "03",
        label: "Agent pipeline",
        body: [
          "**One case orchestrator** opens the case, keeps SLA timers and checkpoints, calls each agent in turn and **routes only exceptions to people**. Agents never call each other.",
          "Every extracted field carries **a confidence score and its source page**. A gap such as a missing form **stops at an exception**, where an agent **drafts the email to the customer** and reads the reply back in. **A person always presses Send.**",
        ],
      },
      {
        n: "04",
        label: "How it was solved",
        body: [
          "**Opening a case replays the automatic stages** it has been through, with the agent console narrating each one. The replay then **lands on the step that needs attention**. Live cases are followed stage by stage.",
          "The workspace grew over **ten numbered versions**. Sales-territory setup and **route transfer** came with their own six-agent pipeline and gates. **Multi-unit setup runs credit and ACH tracks in parallel**. Later versions added an **issue-led dashboard, an assistant and a notification centre**, then a **guided case flow** and new request KPIs.",
          "A **full audit trail** separates automated, agent, human and approval events, each with provenance.",
        ],
      },
      {
        n: "05",
        label: "My Contribution",
        body: [
          "I started from one question: **why would a coordinator trust an agent at all?** The answer was that **the problem was trust, not automation**, and it shaped everything: **every agent stage replayable**, every decision behind **a named gate**, and a hard line that **agents recommend, people approve**.",
          "I architected the **eight-stage pipeline and its gates**, then **one orchestrator over three workflows and 19 agents**, and the role views around them. **One filled button marks the next best action.** My master prompts let AI turn that model into a working build, and **each round of client feedback became a new version**.",
        ],
        items: [
          "Framed the problem as trust, not automation",
          "Role mapping across seven credit, sales and AR roles",
          "Agent pipeline, human gates and the agent boundary",
          "Stage replay, agent console and the audit trail",
          "Interface design, component states and the next-best-action rule",
          "Master prompts that took the model to ten AI-built versions",
        ],
      },
    ],
    agents: [
      {
        kind: "pipeline",
        label: "Agent pipeline",
        steps: [
          { name: "Intake", agent: "Intake & document agent", toBe: "Classifies each file and extracts every field with confidence and source page" },
          { name: "Validate", agent: "Validation agent + rules service", toBe: "Runs a 19-check checklist and explains each failure in plain language" },
          { name: "Match", agent: "Match & hierarchy agent", toBe: "Ranks existing-customer candidates with reasons and proposes a disposition" },
          { name: "Eligibility", agent: "Eligibility agent + credit rules", toBe: "Applies seven versioned credit rules to risk and bureau data; recommends only" },
          { name: "Approval pack", agent: "Summary agent", toBe: "Builds current-versus-proposed by system, with linked evidence" },
          { name: "QA", agent: "Credit QA analyst", toBe: "Independent nine-item checklist: pass, return or reject", human: true },
          { name: "Approval", agent: "Final approver", toBe: "Approves, returns or rejects with a reason; cannot edit data", human: true },
          { name: "Execute", agent: "Execution & reconciliation service", toBe: "Writes only approved values, reads each system back, flags any mismatch" },
        ],
        note: "Validate, Match and Eligibility also stop for the coordinator when there is a missing document, a possible duplicate, a policy exception or no risk score.",
      },
      {
        kind: "hierarchy",
        label: "Agentic hierarchy (19 agents)",
        groupLabel: "Workflow",
        root: { name: "Case orchestrator", role: "Holds every case, calls each agent in turn, keeps SLA timers and routes only exceptions to people" },
        groups: [
          {
            name: "Credit and collections setup",
            role: "New customer credit, from application to every system reconciled",
            children: [
              { name: "Intake & document agent", role: "Classify and extract" },
              { name: "Validation agent + rules service", role: "Checklist and explanations" },
              { name: "Customer communication agent", role: "Drafts customer emails, reads replies" },
              { name: "Match & hierarchy agent", role: "Candidates and disposition" },
              { name: "Eligibility agent + credit rules", role: "Rules and recommendation" },
              { name: "Summary agent", role: "Approval pack" },
              { name: "Execution & reconciliation service", role: "Write and read back" },
            ],
          },
          {
            name: "Multi-unit credit setup",
            role: "A new location under an existing parent; credit and ACH tracks run in parallel",
            children: [
              { name: "Multi-unit intake agent", role: "Reads the location form, asks for gaps" },
              { name: "Multi-unit hierarchy agent", role: "Parent match and regional rules" },
              { name: "Credit setup agent", role: "Links to the existing credit ID" },
              { name: "ACH agent", role: "Void-check request and bank details" },
              { name: "Systems update agent", role: "One-pass system writes" },
              { name: "QC agent", role: "Cross-system sign-off pack" },
            ],
          },
          {
            name: "Sales territory setup and route transfer",
            role: "Territory and district manager setup, replacement and route transfer",
            children: [
              { name: "Request intake agent", role: "Reads the form or email" },
              { name: "Route validation agent", role: "Hierarchy and route rules" },
              { name: "Sales VP approval agent", role: "One-page summary for a one-click decision" },
              { name: "Execution agent", role: "Stages, then commits, the change" },
              { name: "Reconciliation agent", role: "Reads the system back" },
              { name: "Notification agent", role: "Tells everyone, closes with audit trail" },
            ],
          },
        ],
        humans: "People decide at defined gates: credit coordinator, QA analyst, final approver, sales VP, territory manager and AR deduct. Agents read, check, draft and recommend; they never approve credit.",
      },
    ],
    personas: [
      "Credit Coordinator",
      "Credit QA Analyst",
      "Final Approver",
      "Credit Ops Manager",
      "Territory Manager",
      "AR Deduct Specialist",
    ],
    tokens: [
      { name: "Primary", value: "#0D9488" },
      { name: "Agent", value: "#4F46E5" },
      { name: "Human", value: "#1E4E8C" },
      { name: "Warning", value: "#B45309" },
      { name: "Danger", value: "#DC2626" },
      { name: "Ink", value: "#1D2733" },
    ],
    typeface: "Montserrat",
    evidence: {
      label: "Key Outcomes",
      takeaway: "Re-keying across systems → Agents prepare, people decide",
      points: [
        "Designed an eight-stage credit pipeline with QA and approval as mandatory human gates",
        "Made every automatic agent stage replayable, landing on the step that needs a person",
        "Mapped one orchestrator over three workflows and 19 agents in an agentic hierarchy",
        "Added parallel credit and ACH tracks for multi-unit locations, plus a route-transfer flow",
        "Delivered a full audit trail separating automated, agent, human and approval events",
      ],
      note: "To-be prototype on fictional data. Agent KPIs in the prototype are simulated and thresholds are illustrative, so no results are claimed.",
    },
    slots: [
      { label: "Exception workspace — an agent-drafted email for the missing ACH form", src: "/projects/credit-onboarding-workspace/mockup-01.jpg", at: "solved" },
      { label: "Coordinator dashboard — issues to handle and the next best action", src: "/projects/credit-onboarding-workspace/mockup-02.jpg", portrait: true, position: "50% 85%", at: "details" },
      { label: "Case replay — the intake agent extracting fields with confidence and source", src: "/projects/credit-onboarding-workspace/mockup-03.jpg", portrait: true, at: "details" },
      { label: "Agentic hierarchy — one orchestrator over three workflows", src: "/projects/credit-onboarding-workspace/mockup-04.jpg", square: true, at: "agents" },
      { label: "Multi-unit request — credit and ACH checkpoints open in parallel", src: "/projects/credit-onboarding-workspace/mockup-05.jpg", portrait: true, at: "contribution" },
    ],
  },

  /* ── 07 ─────────────────────────────────────────────────────────── */
  {
    n: "07",
    slug: "item-setup-workspace",
    title: "Item Setup Workspace",
    tag: "Case study — (07)",
    status: "full",
    roles: ["UX design", "Agentic flows", "AI prototyping"],
    blurb:
      "An agentic workspace that builds new product records for a foodservice distributor, with the coordinator confirming rather than researching.",
    facts: [
      "AI Architect & Envisioner",
      "Foodservice distribution · product data",
      "Client confidential",
      "2026",
    ],
    year: "2026",
    category: "UX Design",
    lede:
      "An agentic workspace for the coordinators who set up new products at a foodservice distributor. A relay of AI agents checks for duplicates, routes by supplier, reads spec sheets in any format, classifies the item, tests it against the rule book and fills the record, pausing for the coordinator whenever a decision or a supplier is needed.",
    note:
      "Supplier names, products and people in the screenshots are fictional. Figures shown inside the prototype are illustrative.",
    blocks: [
      {
        n: "01",
        label: "Research",
        body: [
          "Building one product record took **eight manual steps** across **disconnected tools**: classify against **2,300+ categories with no clean hierarchy**, work out which of **45–65 attributes** apply from rules held **in documents, not the system**, check everything by eye, then **chase the vendor for up to three rounds** and re-key the result.",
          "**56% of vendors** send Excel, PDF, Word or plain email in **no fixed format**, and **around 80% of requests arrive incomplete**. A typical item took **about three days against a same-day target**. The current-state read mapped **four roles**: sales, sales support, the coordinator, and the vendor who holds the product truth.",
        ],
      },
      {
        n: "02",
        label: "Ideation",
        body: [
          "Problem statement: how might agents **prepare the record** so the coordinator **confirms rather than researches**, with **nothing published untouched**?",
          "**Eight pain points**, each paired with an AI opportunity. Features were scoped per persona, with **engaged and non-engaged vendors treated as different users**, and each tied to **one measure: throughput, time on task, or accuracy**.",
        ],
      },
      {
        n: "03",
        label: "Feature system",
        body: ["**Nine capabilities** covering intake, the agent run, review, the rule book, and the supplier side."],
      },
      {
        n: "04",
        label: "Agent architecture",
        body: [
          "The agent hub maps **seven agents under one orchestrator**: **four AI agents** that propose and explain, and **two deterministic checks** that give the same answer every time. On an item they run as a **six-stage relay**. Each stage **streams its progress, declares the systems it read**, and hands a cleaner record to the next.",
          "The coordinator steps in at **fixed checkpoints**. On a **duplicate match**, they close the item and send an AI-drafted notice. On a **rule-book gap**, they confirm the recommended contact and edit the drafted request, and the run **resumes when the supplier replies**. **Field review** comes before approval. Every agent shows a **Responsible-AI score**, and **learned patterns are held for review** before going live.",
        ],
      },
      {
        n: "05",
        label: "How it was solved",
        body: [
          "A coordinator workspace in **seven modules**: dashboard, request intake, product listing, supplier listing, communication hub, knowledge base, and the agent hub. Starting a request opens the pipeline beside a **live item record that fills field by field**, each value tagged as AI-sourced.",
          "The validation agent works to **flag, not guess**: it never invents missing data and always cites the rule number. A **vendor portal** shows suppliers what is blocked on them, and **data-partner tiers** reward better data with a faster lane.",
        ],
      },
      {
        n: "06",
        label: "My Contribution",
        body: [
          "I read the current state as **an interpretation problem, not a typing problem**: the delay sat in working out what a record needed and chasing the vendor for it. That reframe drew the line between **what an agent decides and what a person confirms**, and became persona flows for the coordinator, the vendor, and sales support.",
          "I envisioned the **six-stage agent relay** and its **human-in-the-loop checkpoints**, mapped **seven agents under one orchestrator**, and designed the live record, field review, the rule book, and the agent hub. AI was the medium, not the idea: my master prompts **turned the concept into a working prototype** that could be reviewed and refined.",
        ],
        items: [
          "Reframed setup as interpretation, not data entry",
          "Persona flows across coordinator, vendor, and sales support",
          "Information architecture across seven modules",
          "Agent pipeline design and human-in-the-loop checkpoints",
          "Interface design for the live record, field review, and agent hub",
          "Master prompts that brought the concept to a working prototype",
        ],
      },
    ],
    featuresLabel: "Feature system (9)",
    features: [
      "Coordinator dashboard & AI-ranked next best actions",
      "Request intake with AI prioritization",
      "Six-stage agent pipeline with a live item record",
      "Human-in-the-loop checkpoints for duplicates and rule-book gaps",
      "Field review workspace & description builder",
      "Rule book & validation engine",
      "Communication hub with AI-drafted vendor requests",
      "Supplier readiness, vendor portal & data-partner tiers",
      "Agent hub: architecture, audit trail & learning",
    ],
    agents: [
      {
        kind: "pipeline",
        label: "Agent pipeline",
        steps: [
          { name: "Duplicate check", agent: "Duplicate agent", asIs: "No automated duplicate check before setup starts", toBe: "Matches live records and in-flight setups; a match pauses for review", human: true },
          { name: "Supplier route", agent: "Engagement check (rules)", asIs: "Coordinator gathers data from the feed or from emailed files", toBe: "Rules lookup: engaged or non-engaged sets the ingestion route" },
          { name: "Ingestion", agent: "Ingestion", asIs: "Excel, PDF, Word or email in no fixed format, read by hand", toBe: "Reads any format and structures it into product attributes" },
          { name: "Classification", agent: "Taxonomy agent", asIs: "Category picked by hand from 2,300+ options", toBe: "Ranks category matches with a confidence score to confirm" },
          { name: "Compliance & completeness", agent: "Compliance & completeness agent", asIs: "Required fields worked out from documents; gaps caught by eye", toBe: "Cites each unmet rule; a gap pauses for an AI-drafted vendor request", human: true },
          { name: "Field extraction", agent: "Extraction agent", asIs: "Every value keyed in by hand, then re-keyed across tools", toBe: "Fills the full field set and flags values it could not source" },
        ],
        note: "One orchestrator runs the relay. The coordinator confirms the category and any missing values in field review before approval.",
      },
      {
        kind: "hierarchy",
        label: "Agent hierarchy (7 agents)",
        groupLabel: "Agent type",
        root: { name: "Setup assistant", role: "Orchestrator: plans the run, calls the tools, presents one review surface" },
        groups: [
          {
            name: "AI agents",
            role: "Propose and explain",
            children: [
              { name: "Duplicate agent", role: "Matches against live records and in-flight setups" },
              { name: "Taxonomy agent", role: "Classifies the item, with a confidence score" },
              { name: "Extraction agent", role: "Reads the source in any format, maps the full field set" },
              { name: "Compliance & completeness agent", role: "Explains and predicts gaps, drafts the fix" },
            ],
          },
          {
            name: "Deterministic checks",
            role: "Same answer every time",
            children: [
              { name: "Engagement check", role: "Engaged or non-engaged sets the ingestion route" },
              { name: "Validation & compliance engine", role: "Auditable pass or fail, citing the rule" },
            ],
          },
        ],
        humans: "The coordinator steps in on duplicate matches, rule-book gaps, field review and approval. Learned agent patterns wait for human review before they go live.",
      },
    ],
    personas: ["Product Data Coordinator", "Vendor", "Sales Support Admin"],
    tokens: [
      { name: "Primary", value: "#0F766E" },
      { name: "AI", value: "#4F46E5" },
      { name: "Warning", value: "#B45309" },
      { name: "Error", value: "#DC2626" },
      { name: "Heading", value: "#1D2733" },
    ],
    typeface: "Montserrat",
    context: {
      label: "Current-State Context",
      metrics: [
        { value: "2,300+", label: "Product categories to classify against, with no clean hierarchy" },
        { value: "45–65", label: "Attributes per item, with no line between required and optional" },
        { value: "56%", label: "Vendors sending data in no standard format" },
        { value: "~80%", label: "New-item requests incomplete on submission" },
        { value: "~3 days", label: "Typical setup turnaround per item, against a same-day target" },
        { value: "8", label: "Manual steps to build one record" },
      ],
      note: "From the current-state analysis, before the redesign. These describe the problem, not outcomes.",
    },
    evidence: {
      label: "Key Outcomes",
      takeaway: "Manual item build → Agent-prepared record, human-confirmed",
      points: [
        "Designed a seven-module coordinator workspace, from request intake to approval",
        "Built a six-stage agent run that fills a live item record field by field",
        "Defined human-in-the-loop checkpoints for duplicates, rule-book gaps, and field review",
        "Designed AI-drafted supplier requests that resume the run on reply",
        "Gave every agent visible sources, a Responsible-AI score, and an audit trail",
        "Extended the flow to suppliers with a vendor portal and data-partner tiers",
      ],
      note: "Prototype work. Figures shown inside the prototype are illustrative and are not reported as results.",
    },
    slots: [
      { label: "Agent pipeline — six stages filling a live item record", src: "/projects/item-setup-workspace/mockup-01.jpg", portrait: true, at: "details" },
      { label: "Coordinator dashboard — setup pipeline and next best actions", src: "/projects/item-setup-workspace/mockup-02.jpg", portrait: true, at: "groundwork" },
      { label: "Supplier portal — open requests and data-partner tier", src: "/projects/item-setup-workspace/mockup-03.jpg", portrait: true, at: "groundwork" },
      { label: "Rule-book gap — the agent pauses for the coordinator's review", src: "/projects/item-setup-workspace/mockup-04.jpg", portrait: true, at: "solved" },
      { label: "Agent hub — orchestrator, specialist agents and the rules engine", src: "/projects/item-setup-workspace/mockup-05.jpg", at: "agents" },
    ],
  },

  /* ── 08 ─────────────────────────────────────────────────────────── */
  {
    n: "08",
    slug: "life-stage-banking-app",
    title: "Life-Stage Banking App",
    tag: "Case study — (08)",
    status: "full",
    roles: ["Mobile UX", "Storyline design", "AI prototyping"],
    blurb:
      "One banking app that grows with a young customer, from a first savings jar to a first home, presented on a phone that shows where to tap.",
    facts: [
      "AI Architect & Envisioner",
      "Retail banking · young customers",
      "Client confidential",
      "2026",
    ],
    year: "2026",
    category: "Product Design",
    lede:
      "A mobile banking concept that grows with a young customer, from a first savings jar to a first home. It is told as five storylines, one per life stage, and presented on a big phone that shows the next tap. An assistant learns about the customer only with permission.",
    note:
      "Concept prototype. All customers, amounts and merchants are illustrative, and the bank is described by sector only.",
    blocks: [
      {
        n: "01",
        label: "The brief",
        body: [
          "A retail bank wanted **one app for young customers that grows with them**, not separate products for each age. Many of the pieces existed already: **youth accounts with parental oversight**, the **switch to an adult account at 18**, an 18-year checklist, insurance information and an assistant.",
          "The challenge was **showing a relationship that runs for decades in one demo session**, while keeping **strict rules for minors**: under 18, learning and saving only, with no products or offers.",
        ],
      },
      {
        n: "02",
        label: "Ideation",
        body: [
          "**Six versions in two days**, each one a new prompt and a new folder, with **older versions never changed**. It began with **dashboards that change with age, from 6 to 30**, then moved to lock-screen journeys, storylines and a yearly money recap.",
          "A full restyle was tried and **set aside in favour of the original design**. The last round made the app **lighter: one storyline per age** and **at most four blocks on Home**.",
        ],
      },
      {
        n: "03",
        label: "Feature system",
        body: ["**Seven capabilities**: an app that changes with each life stage, and a stage for presenting it."],
      },
      {
        n: "04",
        label: "How it was solved",
        body: [
          "**Five chapters, one per customer**: saving at 12, getting ready for 18, banking alone at 19, a first rental at 23 and a first home at 27. Every part has **three touchpoints, trigger, interaction and outcome**, with **one primary action per screen**. Progress carries over, so a goal made in one part shows up in the next.",
          "A **presenter stage** puts the chapters on the left and **a big phone in the centre**. A ring and a short tip show **the next tap, starting from where a real customer would start**. The right panel shows **what the assistant learns and which rule applies**, with the **parent's app running live** for junior customers.",
          "Rules are built in: **no money moves inside a storyline**, insurance is **information only**, offers appear **only from 18 and only with consent**, and life events come **from the customer, never inferred**. Every contextual card carries a **\"Why am I seeing this?\"** link. The spec is **generated from the same data as the prototype**, so the two always match.",
        ],
      },
      {
        n: "05",
        label: "My Contribution",
        body: [
          "The creative problem was **telling decades of banking in one sitting**. I broke it into **five customers with one storyline each**, set **the rules the app had to keep** for minors and consent, and shaped it into chapters a presenter can play in any order, with the phone itself showing the next tap.",
          "With the story and the rules settled, AI became the way to **make it real**: my master prompts built the app and the presenter stage to that intent, version by version, in **HTML and React**. Every round was checked with **automated acceptance tests and accessibility scans**, and a **storyline and spec document** comes from the same data.",
        ],
        items: [
          "The narrative idea: five customers, one storyline each",
          "Three touchpoints per part: trigger, interaction, outcome",
          "Rules for minors, consent and money movement",
          "App design for Junior mode and Own mode",
          "Presenter stage with the on-phone tap guide",
          "Assistant permission levels and what it learns",
          "Master prompts and a version-by-version AI build, tested each round",
        ],
      },
    ],
    featuresLabel: "Feature system (7)",
    features: [
      "Home that changes with age — Junior and Own modes",
      "Life-stage storylines — trigger, interaction, outcome",
      "Assistant with three permission levels",
      "Learning tracks, with rewards for learning, not depositing",
      "Yearly money recap with a privacy-safe share card",
      "Parent's app for junior customers",
      "Presenter stage with an on-phone tap guide",
    ],
    personas: [
      "Young saver, 12",
      "Approaching 18",
      "Newly independent, 19",
      "First-time renter, 23",
      "First-time buyer, 27",
      "Parent",
    ],
    tokens: [
      { name: "Primary", value: "#1769FF" },
      { name: "Pressed", value: "#0C4DD6" },
      { name: "Ink", value: "#111318" },
      { name: "Canvas", value: "#F5F7FB" },
      { name: "Positive", value: "#0B7A47" },
    ],
    typeface: "Geist",
    evidence: {
      label: "Prototype Evidence",
      takeaway: "Five life stages. One app. One guided story.",
      metrics: [
        { value: "5", label: "Life-stage storylines, ages 12 to 27, in 14 parts" },
        { value: "164", label: "Automated acceptance checks, all passing" },
        { value: "97", label: "Accessibility scans in light and dark mode, no violations" },
        { value: "6", label: "Versions in two days, each kept intact" },
      ],
      note: "Automated checks ran in headless Chrome on the prototype build. Not tested with screen readers, zoom or physical devices, and not an accessibility certification. Concept work with illustrative data, so there are no live-customer results.",
    },
    slots: [
      { label: "Everyday account and savings goals, in hand", src: "/projects/life-stage-banking-app/product-01.jpg", portrait: true, position: "50% 30%", at: "groundwork" },
      { label: "Welcome — money that grows up with you", src: "/projects/life-stage-banking-app/product-02.jpg", portrait: true, at: "groundwork" },
      { label: "Age 27 — choosing what to discuss with the advisor", src: "/projects/life-stage-banking-app/product-03.jpg", portrait: true, at: "groundwork" },
      { label: "Age 12 — Home and a first savings goal, with a learning badge", src: "/projects/life-stage-banking-app/product-05.jpg", at: "details" },
      { label: "Age 17 — ready for 18", src: "/projects/life-stage-banking-app/product-04.jpg", at: "solved" },
    ],
  },

  /* ── 09 ─────────────────────────────────────────────────────────── */
  {
    n: "09",
    slug: "inbound-receipt-command-centre",
    title: "Inbound Receipt Command Centre",
    tag: "Case study — (09)",
    status: "full",
    roles: ["UX design", "Agentic flows", "AI prototyping"],
    blurb:
      "Agentic AI on the ERP for gold receipt, from gate entry to supplier invoice, with command centres for the executive and the floor.",
    facts: [
      "AI Architect & Envisioner",
      "Gold & jewellery retail",
      "Client confidential",
      "2026",
    ],
    year: "2026",
    category: "UX Design",
    lede:
      "An ERP envisioning for a gold and jewellery retailer: the inbound receipt process rebuilt with agentic AI. It follows every shipment from gate entry to supplier invoice, with an agent at each of seven stages and a person on every consequential decision. Executives see ranked risk across the business; supervisors see the live floor.",
    note: "Envisioning and prototype work. Screens are white-labelled: the retailer's name and logo are removed, and suppliers, people and figures are illustrative.",
    blocks: [
      {
        n: "01",
        label: "Research",
        body: [
          "Receipt was **manual end to end**: certificates logged by hand at the gate, physical weight labels, manual sorting, and **no system triggers in the ERP**. Gate to invoice took **two days or more**, run on **verbal handoffs and floor walkarounds**.",
          "Mapping the as-is flow across **security, sorting, supervisor, and manager roles** surfaced three problems: a **time-consuming receipt process**, **no real-time trackability** across stages, and **manual carat and purity checks**, where every reject meant a costly, manual melt-or-return call.",
        ],
      },
      {
        n: "02",
        label: "Ideation",
        body: [
          "How might **every person in the receipt chain**, from floor supervisor to executive, always know **what is happening, what happens next, and what to do about it**?",
          "Paired **each of the seven receipt stages with an agent**. Separated the views: **the executive sees patterns, rates, and predictions; the supervisor sees the decision that matters now**. The system gathers, checks, and predicts. **People decide.**",
        ],
      },
      {
        n: "03",
        label: "Feature system",
        body: ["**Nine capabilities** across the executive view, the floor, and the assistant layer."],
      },
      {
        n: "04",
        label: "How it was solved",
        body: [
          "An **executive dashboard** opens on an AI morning briefing and six KPIs, from purity first-pass rate to receipt SLA compliance, each with a trend and an AI insight that can be **assigned to a team as an action**. The **AI command centre** ranks every issue by **severity, time to risk, and financial impact**, with region health, system health, and live agent activity alongside.",
          "On the floor, a **live PO command centre** shows flow health, **micro SLA clocks per step**, a batch grid of every piece, **root-cause intelligence with a confidence score**, and intervention options with expected impact. AI **never commits a melt, return, or invoice without a person confirming**.",
        ],
      },
      {
        n: "05",
        label: "My Contribution",
        body: [
          "I framed the engagement as **an as-is to to-be receipt transformation**: three problems, seven stages, an agent per stage, and the roles each stage touches. The real gap was **visibility, not effort**. Nobody could see where a shipment was or why it had stopped.",
          "As envisioner and AI architect, I set the rule the whole system answers to: **confidence on every recommendation, a reason on every override, and an audit entry for every decision**. My master prompts carried that thinking, with the personas, information architecture, AI behaviour, accessibility and motion timing, into **a clickable prototype** across the executive and supervisor flows.",
        ],
        items: [
          "As-is and to-be receipt flow across seven stages",
          "Problem framing and role mapping on the receipt floor",
          "Personas: operations executive, section supervisor, finance",
          "Master build prompts covering IA, AI behaviour, and guardrails",
          "Executive dashboard and AI command centre",
          "Supervisor PO command centre and shift insights",
          "Accessibility and motion timing specified in the prompts",
        ],
      },
    ],
    featuresLabel: "Feature system (9)",
    features: [
      "AI morning briefing",
      "Executive KPIs with AI insight and assign-to-team",
      "AI command centre — issues ranked by severity, time to risk and impact",
      "Region health, system health and agent activity",
      "Agent alerts with approve or defer, reflected across screens",
      "Live PO command centre with micro SLA clocks",
      "Root-cause intelligence and intervention options",
      "Shift insights with KPI drill-downs and an exception log",
      "Floating, context-aware assistant",
    ],
    agents: [
      {
        kind: "pipeline",
        label: "Receipt pipeline",
        steps: [
          { name: "Gate receipt", agent: "Gate receipt agent", asIs: "Certificates logged by hand in a ledger; weight labels keyed in manually", toBe: "Agent reads certificates, matches the manifest to the PO, captures weight and starts the SLA clock" },
          { name: "Sorting", agent: "Sorting classifier", asIs: "Labour-heavy sort of serialised and non-serialised pieces", toBe: "Pieces grouped by type, karat and SKU, counted live against the SLA, handed over to purity" },
          { name: "Purity check", agent: "Purity check agent", asIs: "Manual carat check; stone and gold weight noted by hand", toBe: "Scans checked against the declaration; a mismatch is flagged with confidence; the supervisor decides melt or return", human: true },
          { name: "QA review", agent: "Decision support agent", asIs: "Defect checks and readiness passed on by word of mouth", toBe: "Defect classification and a readiness checklist; start time predicted from team availability", human: true },
          { name: "Tagging", agent: "Tagging workflow agent", asIs: "Item tag confirmed with stone and gold weight; manual sign-off", toBe: "Serial numbers generated and tags filled with weights; approval in the ERP", human: true },
          { name: "Logistics", agent: "Insight agent", asIs: "Dispatch timing chased by walking the floor; no live ETA", toBe: "ETAs recalculated live against the store dispatch window; at-risk deliveries flagged early" },
          { name: "Invoice", agent: "Finance agent", asIs: "Receipt raised by hand; finance builds the invoice manually", toBe: "Receipts matched to the PO; invoice drafted for finance approval, with an audit trail", human: true },
        ],
        note: "Agents gather, check and predict. A melt, return, debit note or invoice only goes ahead once a person confirms, and each confirmation is logged with the AI's confidence and the approver.",
      },
    ],
    personas: ["Operations Executive", "Section Supervisor", "Finance Reviewer"],
    typeface: "Montserrat · Playfair Display",
    context: {
      label: "Problem Context",
      metrics: [
        { value: "2+ days", label: "Gate to invoice for an inbound shipment, as-is" },
        { value: "7", label: "Manual receipt stages, each with its own handoff" },
        { value: "0", label: "Real-time visibility across receipt stages" },
      ],
      note: "As-is figures from the engagement's problem framing.",
    },
    evidence: {
      label: "Key Outcomes",
      takeaway: "Manual, untracked receipt → agent-led receipt with a person on every decision",
      points: [
        "Framed the as-is and to-be receipt flow, pairing each of seven stages with an agent",
        "Designed an executive dashboard and an AI command centre that rank every issue by severity, time to risk and impact",
        "Designed a supervisor command centre for a live PO: flow health, SLA clocks, batch grid, root cause and interventions",
        "Built a shift insights page with five KPIs, drill-down panels, trends and an exception log",
        "Defined human-in-the-loop guardrails: confidence on recommendations, reasons on overrides, an audit entry per decision",
        "Wrote the master build prompts and built the clickable prototype with AI",
      ],
      note: "Prototype and envisioning work. KPI values in the demo are illustrative, not measured results.",
    },
    slots: [
      { label: "Executive overview — purity spotlight and the decisions due today", src: "/projects/inbound-receipt-command-centre/mockup-01.jpg", square: true, at: "solved" },
      { label: "Sign in — one product, a workspace per role", src: "/projects/inbound-receipt-command-centre/mockup-02.jpg", portrait: true, at: "details" },
      { label: "Metric detail — purity first-pass rate with an AI recommendation", src: "/projects/inbound-receipt-command-centre/mockup-03.jpg", at: "groundwork" },
      { label: "Command Centre — alerts ranked by financial impact and time to risk", src: "/projects/inbound-receipt-command-centre/mockup-04.jpg", square: true, at: "solved" },
      { label: "Supervisor PO view — a purity flag on the seven-stage timeline", src: "/projects/inbound-receipt-command-centre/mockup-05.jpg", portrait: true, at: "agents" },
    ],
  },

];

/* The home page shows a short, curated cut rather than the full index —
   /work is where everything lives. Order follows this list, not the
   project numbering. */
export const featuredSlugs = [
  "agentic-operations-platform",
  "talent-intelligence-platform",
  "immersive-boardroom-experience",
] as const;

export const featuredProjects = featuredSlugs.map((slug) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`featuredSlugs references unknown project: ${slug}`);
  return project;
});

/** Categories with counts, derived from the projects that exist. */
export const workCategories = [
  { label: "All", count: projects.length },
  ...Array.from(
    projects.reduce(
      (acc, p) => acc.set(p.category, (acc.get(p.category) ?? 0) + 1),
      new Map<string, number>()
    )
  )
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([label, count]) => ({ label, count })),
];
