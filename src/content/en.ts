import type { Dictionary } from "./types";

const en: Dictionary = {
  meta: {
    title: "David Bismuth | Operations & Data Analyst · Full-Stack Developer",
    description:
      "Operations control & data analyst who designs, builds and runs production systems: a B2B ERP, an enterprise IT asset platform and a real-time alert kiosk.",
  },
  nav: {
    work: "Systems",
    data: "Data & Ops",
    principles: "Approach",
    journey: "Journey",
    contact: "Contact",
    skip: "Skip to main content",
    switchLang: "עב",
    switchLangLabel: "עברו לעברית",
  },
  hero: {
    eyebrow: "Operations & Data Analyst · Full-Stack Developer",
    titleA: "I turn complex operations into data,",
    titleB: "and data into systems that ship.",
    lead:
      "Eight years inside nationwide service centers taught me how organizations really run: load, SLAs, shifts and live incidents. By day I analyze it. The rest of the time I build production systems that fix it.",
    ctaWork: "See what I've built",
    ctaCv: "Download CV",
    location: "Be'er Sheva · Israel",
    available: "Open to roles & B2B projects",
    stats: [
      { value: "8", label: "nationwide service centers under live control" },
      { value: "3", label: "systems I built, running in production" },
      { value: "2017", label: "started in operations & data" },
      { value: "96.8", label: "Software Technician diploma GPA" },
    ],
    panel: {
      title: "Availability control · today",
      sim: "Simulation · sample data",
      forecast: "Forecast",
      actual: "Actual",
      sla: "SLA met",
      centers: "Centers",
      agents: "Agents online",
      queue: "In queue",
      interval: "Interval",
    },
  },
  work: {
    kicker: "01 · Systems in production",
    title: "Not course projects. Systems with real users.",
    lead:
      "Each one started from a real operational problem, was built end to end, and runs today on infrastructure I maintain myself.",
    visit: "Visit",
    caseStudy: "Read the case study",
    projects: [
      {
        slug: "pinukit",
        name: "Pinukit ERP",
        url: "https://pinukit5.com",
        status: "In production · active client",
        statusTone: "live",
        category: "ERP · B2B",
        tagline: "End-to-end ERP for a B2B food supplier, from the order to the customer's signature on delivery.",
        summary:
          "A business-customer ordering portal, factory production planning, driver dispatch with digital signature and photo proof of delivery, and automatic PDF & Excel documents. It covers two business domains (frozen and events) and five roles with scoped permissions, plus an Android app.",
        stack: ["React 18", "Vite", "MUI v6", "Python 3.12", "Flask", "PostgreSQL 16", "Docker", "Caddy", "WeasyPrint", "Android"],
        highlights: ["5-role RBAC", "Server-side pricing & VAT", "Digital proof of delivery", "Automated PDF & Excel"],
        caseStudy: {
          problem:
            "A food supplier was taking B2B orders over phone, WhatsApp and spreadsheets. Orders got lost, prices drifted, the factory didn't know what to produce, and there was no proof of delivery.",
          approach: [
            "Mapped the real workflow on the floor (who orders, approves, produces, delivers), and turned every step into a role with its own focused screen.",
            "Kept the two business domains (frozen and events) clearly separated, with branch selectors nested inside each one.",
            "Every money calculation (price, weight, VAT) is recomputed on the server. Each order stores a price snapshot, so a new price list never rewrites history.",
            "Drivers get their run, and on delivery a signature and photo are captured and turned into a PDF delivery note.",
            "Wrapped it as an Android app (WebView) with a native bridge for downloads, because drivers work from their phones.",
          ],
          architecture: [
            { layer: "Frontend", detail: "React 18 + Vite + MUI v6, fully RTL, localized DataGrid, Recharts dashboards" },
            { layer: "Backend", detail: "Python 3.12 + Flask Blueprints + Gunicorn; psycopg2 with parameterized SQL only (no ORM)" },
            { layer: "Data", detail: "PostgreSQL 16 on an internal-only network, numbered idempotent migrations" },
            { layer: "Docs", detail: "WeasyPrint for orders & delivery notes, openpyxl for Excel reports, SMTP email" },
            { layer: "Infra", detail: "4 Docker Compose containers behind a Caddy reverse proxy with automatic HTTPS" },
          ],
          security: [
            "JWT in HttpOnly + Secure + SameSite cookies, with a CSRF token on every request",
            "bcrypt passwords and a 3-strike lockout that only a super admin can release",
            "Ownership (IDOR) checks on every customer and branch, and role- and domain-scoped RBAC on every route",
            "Fernet encryption for PII, rate limiting on public endpoints, and an audit log for sensitive actions",
            "Private files are served only via short-lived tokens; uploads are validated by magic bytes and stripped of EXIF",
          ],
          opsAngle:
            "This is where my operations background shows most: it's built like a service center. Each role sees only what it needs to act on right now, and every screen handles loading, empty, error and offline states.",
          next:
            "Turning it into a product I can offer other B2B suppliers, with per-client configuration instead of custom code.",
        },
      },
      {
        slug: "itstash",
        name: "itStash",
        url: "https://itstash.app",
        status: "In final IT security approval",
        statusTone: "pending",
        category: "IT Asset Management",
        tagline: "Enterprise IT asset management: inventory, loans, and loan paperwork that sends itself.",
        summary:
          "A system for tracking and controlling an organization's IT equipment: what's in stock, what's on loan and to whom, and what's in repair. Loan forms are generated and emailed automatically. It's currently in final IT security approval, and will later be offered to more organizations.",
        stack: ["React", "Python", "Flask", "PostgreSQL", "Docker", "Caddy", "Amazon SES"],
        highlights: ["Real-time inventory tracking", "Automated loan documents", "Email via Amazon SES", "Passing enterprise security review"],
        caseStudy: {
          problem:
            "IT equipment moves between employees, departments and repairs, and was managed in spreadsheets. Nobody knew for sure where each item was, and loan paperwork was written by hand, if at all.",
          approach: [
            "A relational model that records every item, every movement and every holder over time, not just the current state.",
            "A structured loan flow: pick equipment, assign it to an employee, generate the document and email it, with no paper.",
            "An inventory dashboard that shows what's available, what's out and what's stuck at a glance.",
            "Designed from day one around a large organization's information security requirements, so it could pass approval.",
          ],
          architecture: [
            { layer: "Frontend", detail: "React SPA with a Hebrew UI for inventory and loans" },
            { layer: "Backend", detail: "Python + Flask REST API" },
            { layer: "Data", detail: "PostgreSQL with full movement history" },
            { layer: "Email", detail: "Amazon SES for loan documents and notifications" },
            { layer: "Infra", detail: "Docker + Caddy reverse proxy with HTTPS" },
          ],
          security: [
            "Hardened reverse proxy configuration with continuous availability",
            "Role-based permissions for inventory management",
            "Aligned with the organization's information security approval process",
          ],
          opsAngle:
            "In operations, what isn't measured isn't managed. itStash turns equipment that was \"somewhere\" into an asset with a history, an owner and a status.",
          next: "Offering it as SaaS to other organizations, with data isolation between tenants.",
        },
      },
      {
        slug: "galshaket",
        name: "Gal Shaket",
        url: "https://galshaket.com",
        status: "In production · public",
        statusTone: "live",
        category: "Real-time · Kiosk",
        tagline: "Real-time Home Front Command alerts and news for Shabbat observers, with no touching the screen.",
        summary:
          "On October 7th, many Shabbat observers were cut off from critical information for hours. Gal Shaket is a passive kiosk display that runs on its own for days. It shows real-time Home Front Command alerts filtered by area, plus a ticker of security news.",
        stack: ["Python", "FastAPI", "React", "TypeScript", "Tailwind", "SSE", "Redis Pub/Sub", "PostgreSQL", "Docker"],
        highlights: ["Real-time Server-Sent Events", "Filter by up to 3 areas", "Runs untouched for days", "XSS-sanitized news feed"],
        caseStudy: {
          problem:
            "On Shabbat you can't open an app or refresh a site, but you still need to know when there's a siren in your area. Existing tools either required interaction or showed every alert nationwide and caused needless panic.",
          approach: [
            "A fully passive kiosk mode: set it up before Shabbat and the screen runs itself.",
            "The screen flashes red only for alerts in the selected areas (up to 3), and returns to normal automatically after a minute.",
            "A top ticker summarizes the last 24 hours of alerts, and a bottom ticker streams news from leading sources.",
            "It reconnects automatically when the network comes back, because nobody will refresh the page.",
          ],
          architecture: [
            { layer: "Workers", detail: "Async FastAPI background workers pulling the Home Front Command feed and RSS" },
            { layer: "Streaming", detail: "Redis Pub/Sub carries alerts from the worker to the server, and SSE streams them to the browser" },
            { layer: "Frontend", detail: "React + TypeScript + Tailwind, dark UI built for large displays" },
            { layer: "Data", detail: "PostgreSQL for alert and news history" },
            { layer: "Infra", detail: "Microservices on Docker Compose" },
          ],
          security: [
            "Every news item is sanitized against malicious HTML (XSS) before display",
            "Custom filtering logic so only verified, relevant content is shown",
          ],
          opsAngle:
            "Monitoring availability in real time is my day job. Here I applied the same idea for the public: critical, filtered, relevant information that arrives without anyone having to ask for it.",
          next: "Supporting more screen types and institutions such as synagogues and care homes.",
        },
      },
    ],
  },
  data: {
    kicker: "02 · Data & Operations",
    title: "The side that sees the numbers before they become problems.",
    lead:
      "Day to day I own operations control and data for a nationwide service operation. That's where I learned how systems are supposed to work.",
    items: [
      {
        title: "Forecasting & capacity planning",
        body: "Short- and long-term forecasts of call volume and workload. Staffing, shift scheduling and resource allocation are built from them.",
        metric: "↗",
        metricLabel: "short & long-range forecasts",
      },
      {
        title: "KPI & SLA control",
        body: "Ongoing monitoring of performance metrics and SLA compliance across eight nationwide centers, with dynamic dashboards for management.",
        metric: "8",
        metricLabel: "nationwide centers",
      },
      {
        title: "WFM system rollout",
        body: "Led the end-to-end setup and rollout of the Optiwise workforce scheduling system, scaled to three national centers: Clalit Mushlam, the Ministry of Health and the Ministry of Transportation.",
        metric: "3",
        metricLabel: "national centers rolled out",
      },
      {
        title: "AI-accelerated analysis",
        body: "Using AI tools to speed up data processing, extract insights and build presentations for senior management.",
        metric: "AI",
        metricLabel: "in the daily workflow",
      },
    ],
    tools: "Tools",
  },
  principles: {
    kicker: "03 · Where it meets",
    title: "Operations tells me what to build. Engineering lets me build it.",
    items: [
      {
        title: "Operational clarity over decoration",
        body: "Every screen answers one question: what do I need to do now? Loading, empty, error and offline states included.",
        example: "Pinukit: a dedicated screen per role",
      },
      {
        title: "The server is the source of truth",
        body: "Prices, permissions and calculations are recomputed server-side. The browser displays; it doesn't decide.",
        example: "Pinukit: price snapshot on every order",
      },
      {
        title: "Built to run unattended",
        body: "My systems have to work when nobody's watching: automatic reconnects, clean logs and continuous availability.",
        example: "Gal Shaket: days with no human touch",
      },
    ],
  },
  stack: {
    title: "Toolbox",
    groups: [
      { name: "Frontend", items: ["React", "TypeScript", "Next.js", "Vite", "MUI", "Tailwind"] },
      { name: "Backend", items: ["Python", "Flask", "FastAPI", "Node.js", "REST", "SSE"] },
      { name: "Data", items: ["SQL", "PostgreSQL", "Redis", "Pandas", "NumPy", "Power BI", "Excel"] },
      { name: "Infra", items: ["Docker", "Caddy", "Linux", "Git", "Amazon SES", "Android WebView"] },
    ],
  },
  journey: {
    kicker: "04 · Journey",
    title: "From the service-center floor, through the data, into the code.",
    items: [
      {
        period: "2024 · Now",
        role: "Operations Control & Data Analyst",
        org: "Leumit Health Services · Customer Service",
        body: "KPI and SLA control across eight nationwide centers, management dashboards, workload forecasting and data-driven process improvement.",
        tag: "Data · Ops",
      },
      {
        period: "In parallel",
        role: "Independent Full-Stack Developer",
        org: "Pinukit · itStash · Gal Shaket",
        body: "Specification, development, security and infrastructure for three production systems: one for a B2B client, one for an enterprise, one public.",
        tag: "Dev",
      },
      {
        period: "2023 · 2024",
        role: "Software Technician + Full-Stack Bootcamp",
        org: "Ashkelon Academic College (MeGo) · Elevation",
        body: "96.8 diploma GPA (99.7 in the preparatory stage). Python, OOP, data structures, SQL, Linux, information security and MERN. Also the college's official math & CS tutor.",
        tag: "Education",
      },
      {
        period: "2017 · 2022",
        role: "Business Data Analyst & Operations Supervisor",
        org: "Bezeq Online · Clalit Mushlam, Ministry of Health & Ministry of Transportation centers",
        body: "Daily and monthly KPI reporting, complex BI queries, deviation investigations, and leading the WFM system rollout. Graduate of the future team leaders excellence program.",
        tag: "Data · Ops",
      },
    ],
    languages: "Languages",
    languageList: "Hebrew · English · French",
  },
  contact: {
    kicker: "05 · Contact",
    title: "Got an operational problem? Let's build it a system.",
    lead: "Open to data and development roles, and to organizations looking for a tailored ERP or asset management system.",
    name: "Name",
    email: "Email",
    message: "How can I help?",
    send: "Send",
    sending: "Sending…",
    success: "Message received. I'll get back to you soon.",
    error: "Something went wrong. Try again, or reach me on LinkedIn.",
    unavailable: "The form is unavailable right now. Please reach me on LinkedIn.",
    invalid: "Please fill in your name, a valid email and a message.",
    linkedin: "LinkedIn",
    cv: "CV (PDF)",
    privacy: "Your details are only used to get back to you.",
  },
  caseStudy: {
    back: "All systems",
    problem: "The problem",
    approach: "The approach",
    architecture: "Architecture",
    security: "Security",
    opsAngle: "The operations angle",
    next: "What's next",
    stack: "Stack",
    visit: "Visit site",
    more: "More systems",
  },
  footer: { built: "Built with Next.js, TypeScript & Tailwind. Runs on Docker + Caddy.", rights: "David Bismuth" },
};

export default en;
