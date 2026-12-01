export type ModuleCode = "EDS" | "SHL" | "POLI" | "S-CAN" | "ANTI";

export interface NavLink {
  readonly label: string;
  readonly href: string;
  readonly code: string;
}

export interface ModuleSummary {
  readonly code: ModuleCode;
  readonly slug: string;
  readonly name: string;
  readonly fullName: string;
  readonly domain: string;
  readonly status: "Operational concept" | "In active development";
  readonly oneLinePurpose: string;
  readonly capabilities: readonly [string, string, string, string];
  readonly summary: string;
  readonly exampleScenario: string;
  readonly humanVerificationStep: string;
  readonly requiresLawfulAuthorization?: boolean;
}

export interface ArchitectureLayer {
  readonly id: string;
  readonly label: string;
  readonly items: readonly string[];
}

export interface ProblemStatement {
  readonly id: string;
  readonly code: string;
  readonly category: string;
  readonly text: string;
}

export interface TrustPillar {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly description: string;
}

export interface InfraCapability {
  readonly id: string;
  readonly label: string;
  readonly note: string;
}

export interface SectorRow {
  readonly sector: string;
  readonly moduleCode: ModuleCode;
  readonly moduleName: string;
  readonly slug: string;
  readonly exampleScenario: string;
}

export interface RoadmapMilestone {
  readonly id: string;
  readonly phase: string;
  readonly label: string;
  readonly detail: string;
  readonly current?: boolean;
  readonly tag?: string;
}

export interface SiteContent {
  readonly brand: {
    readonly name: string;
    readonly platform: string;
    readonly tagline: string;
    readonly coreMessage: string;
    readonly description: string;
    readonly disclaimer: string;
  };
  readonly navigation: {
    readonly links: readonly NavLink[];
    readonly ctaLabel: string;
    readonly ctaHref: string;
  };
  readonly loader: {
    readonly label: string;
    readonly skipHint: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly headlinePrefix: string;
    readonly headlineAccentWord: string;
    readonly headlineSuffix: string;
    readonly subheadline: string;
    readonly primaryCta: {
      readonly label: string;
      readonly href: string;
    };
    readonly secondaryCta: {
      readonly label: string;
      readonly href: string;
    };
    readonly hud: {
      readonly systemStatus: string;
      readonly modulesOnline: string;
      readonly simulationTag: string;
    };
    readonly canvasLabels: readonly string[];
  };
  readonly problem: {
    readonly eyebrow: string;
    readonly leadText: string;
    readonly highlightPhrase: string;
    readonly statements: readonly ProblemStatement[];
  };
  readonly platformOverview: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly topNodeTitle: string;
    readonly topNodeSubtitle: string;
    readonly sharedInfraTitle: string;
    readonly sharedInfraItems: readonly string[];
    readonly outputTitle: string;
    readonly outputItems: readonly string[];
    readonly humanVerificationLabel: string;
    readonly panelPrompt: string;
    readonly openModuleLabel: string;
  };
  readonly modules: readonly ModuleSummary[];
  readonly architecture: readonly ArchitectureLayer[];
  readonly trust: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly subtitle: string;
    readonly pipeline: readonly string[];
    readonly pillars: readonly TrustPillar[];
  };
  readonly sharedInfra: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: readonly InfraCapability[];
  };
  readonly whoItsFor: {
    readonly eyebrow: string;
    readonly title: string;
    readonly rows: readonly SectorRow[];
  };
  readonly vision: {
    readonly eyebrow: string;
    readonly statement: string;
    readonly body: string;
  };
  readonly roadmap: {
    readonly eyebrow: string;
    readonly title: string;
    readonly disclaimer: string;
    readonly milestones: readonly RoadmapMilestone[];
  };
  readonly closing: {
    readonly headline: string;
    readonly subtext: string;
    readonly ctaLabel: string;
    readonly footerBrand: string;
  };
  readonly placeholders: {
    readonly deploymentMetricsNote: string;
    readonly partnerLogosNote: string;
    readonly caseStudyNote: string;
  };
}

export const SITE_CONTENT: SiteContent = {
  brand: {
    name: "DECTOR",
    platform: "ZODIAC 4.0",
    tagline: "Unified AI Security & Risk Intelligence Platform",
    coreMessage: "AI detects. Humans decide.",
    description:
      "Dector — ZODIAC 4.0 identifies security weaknesses, detects suspicious activity, analyses human behaviour, and verifies documents across five specialized modules on shared AI infrastructure. Every workflow concludes in human verification.",
    disclaimer:
      "Illustrative simulation — Concept UI. All names, identifiers, and records displayed across modules are strictly fictional.",
  },
  navigation: {
    links: [
      { label: "Platform", href: "#platform-overview", code: "01" },
      { label: "Modules", href: "#modules", code: "02" },
      { label: "Trust", href: "#trust", code: "03" },
      { label: "Vision", href: "#vision", code: "04" },
    ],
    ctaLabel: "Request demo",
    ctaHref: "#request-demo",
  },
  loader: {
    label: "ZODIAC 4.0",
    skipHint: "CLICK OR PRESS ANY KEY TO SKIP",
  },
  hero: {
    eyebrow: "DECTOR / ZODIAC 4.0",
    headlinePrefix: "Security that",
    headlineAccentWord: "sees",
    headlineSuffix: "what humans miss.",
    subheadline:
      "One AI security intelligence platform for exams, retail, policing, documents and finance. AI detects. Humans decide.",
    primaryCta: {
      label: "Explore the platform",
      href: "#platform-overview",
    },
    secondaryCta: {
      label: "Watch a scenario",
      href: "#modules",
    },
    hud: {
      systemStatus: "SYSTEM: ACTIVE",
      modulesOnline: "5 MODULES ONLINE",
      simulationTag: "ILLUSTRATIVE SIMULATION",
    },
    canvasLabels: [
      "anomaly 0.91",
      "doc mismatch",
      "txn flagged",
      "person 0.93",
      "lane 07 alert",
      "qr mismatch",
    ],
  },
  problem: {
    eyebrow: "01 // THE BLIND SPOT",
    leadText:
      "Traditional security relies on people watching screens, reading papers and checking records.",
    highlightPhrase: "Threats don't wait.",
    statements: [
      {
        id: "exams",
        code: "01",
        category: "EXAMS",
        text: "Weak points in crowded exam rooms let unauthorized devices and silent collusion slip past manual proctoring.",
      },
      {
        id: "retail",
        code: "02",
        category: "SELF-CHECKOUT",
        text: "Unscanned items and concealed goods at self-checkout lanes outpace what floor staff can observe in real time.",
      },
      {
        id: "documents-finance",
        code: "03",
        category: "DOCUMENTS & FINANCE",
        text: "Forged credentials and hidden money flows hide inside high-volume filings and fragmented cross-border records.",
      },
    ],
  },
  platformOverview: {
    eyebrow: "02 // PLATFORM ARCHITECTURE",
    title: "One intelligence core. Five operational modules.",
    subtitle:
      "Every module shares the same AI, computer vision, and anomaly detection backbone — and every alert routes to a human decision-maker.",
    topNodeTitle: "DECTOR ZODIAC 4.0",
    topNodeSubtitle: "CENTRAL AI SECURITY INTELLIGENCE PLATFORM",
    sharedInfraTitle: "SHARED AI INFRASTRUCTURE",
    sharedInfraItems: [
      "Artificial Intelligence",
      "Computer Vision",
      "Data Analysis",
      "Anomaly Detection",
      "Security Intelligence",
    ],
    outputTitle: "SECURITY AND RISK INTELLIGENCE",
    outputItems: [
      "Detection",
      "Evidence",
      "Alerts",
      "Reports",
      "Human Verification",
    ],
    humanVerificationLabel: "Human Verification",
    panelPrompt: "Select or hover a module to inspect its operational role.",
    openModuleLabel: "Open module",
  },
  modules: [
    {
      code: "EDS",
      slug: "module-eds",
      name: "EDS",
      fullName: "Education Detection System",
      domain: "Academic Integrity & Exam Monitoring",
      status: "Operational concept",
      oneLinePurpose:
        "360-degree exam room monitoring that flags suspicious movement, communication, and unauthorized devices for professor review.",
      capabilities: [
        "Compact 360° room coverage",
        "Repeated communication & gaze flags",
        "Unauthorized device detection",
        "Timestamped professor incident reports",
      ],
      summary:
        "Compact 360-degree room monitoring that flags suspicious movement, repeated communication, and unauthorized devices in real time.",
      exampleScenario:
        "Repeated student-to-student communication triggers a timestamped flag and notifies the supervising professor.",
      humanVerificationStep:
        "Supervising professor reviews the flagged clip and decides whether an academic integrity incident occurred.",
    },
    {
      code: "SHL",
      slug: "module-shl",
      name: "SHL DEC",
      fullName: "Shopping and Shoplifting Detection",
      domain: "Commercial & Retail Security",
      status: "Operational concept",
      oneLinePurpose:
        "Links retail camera observations with self-checkout telemetry to alert floor security to unscanned or concealed items.",
      capabilities: [
        "Continuous floor-to-checkout tracking",
        "Product pickup & concealment markers",
        "Live self-checkout POS correlation",
        "Station-specific floor security alerts",
      ],
      summary:
        "Correlates in-aisle computer vision with self-checkout telemetry to surface potential item concealment and unscanned goods.",
      exampleScenario:
        "Unscanned product detected at self-checkout lane 07 links camera observations with POS events and alerts floor security.",
      humanVerificationStep:
        "On-site security personnel verify the checkout state and assist the customer directly.",
    },
    {
      code: "POLI",
      slug: "module-poli",
      name: "POLI",
      fullName: "Police Intelligence System",
      domain: "Authorized Law Enforcement Verification",
      status: "Operational concept",
      oneLinePurpose:
        "Assists authorized officers with official ID verification, database queries, and camera-based match alerts under human confirmation.",
      capabilities: [
        "Official ID document verification",
        "Authorized government database queries",
        "Camera-based match alerts (human gated)",
        "Lawful authorization audit trail",
      ],
      summary:
        "Assists authorized officers in verifying official ID documents, querying authorized records, and surfacing potential camera-based matches.",
      exampleScenario:
        "Authorized ID verification cross-checks official databases and surfaces a potential match alert for officer review.",
      humanVerificationStep:
        "Lawful authorization and explicit human officer confirmation are required before any action is taken.",
      requiresLawfulAuthorization: true,
    },
    {
      code: "S-CAN",
      slug: "module-scan",
      name: "S-CAN",
      fullName: "Security Document Scanner",
      domain: "Document Authentication (Web & Mobile)",
      status: "Operational concept",
      oneLinePurpose:
        "Verifies government IDs, diplomas, and medical certificates by inspecting visuals, QR codes, issuers, and structural anomalies.",
      capabilities: [
        "Web & mobile document capture",
        "Visual & structural forgery inspection",
        "QR code & issuer record validation",
        "Exportable compliance reports",
      ],
      summary:
        "Inspects government IDs, diplomas, and medical certificates for structural inconsistencies, QR integrity, and issuer anomalies.",
      exampleScenario:
        "Uploaded medical certificate undergoes visual, QR, issuer, and structural inspection to produce a verification report.",
      humanVerificationStep:
        "Compliance or admissions reviewer inspects the anomaly report and signs off on final document status.",
    },
    {
      code: "ANTI",
      slug: "module-anti",
      name: "ANTI DEC",
      fullName: "Anti-Corruption and Financial Intelligence",
      domain: "Anti-Corruption & AML Compliance",
      status: "In active development",
      oneLinePurpose:
        "Screens cross-lingual legal/public records for bribery indicators and flags unusual card-to-card financial anomalies for compliance teams.",
      capabilities: [
        "Cross-lingual court & media screening",
        "Bribery indicator surfacing",
        "Card-to-card transfer anomaly detection",
        "Compliance documentation requests",
      ],
      summary:
        "Cross-lingual screening against public and legal records alongside card-to-card anomaly monitoring for compliance teams.",
      exampleScenario:
        "Declared income of $9,000/month contrasted with $15,000/month in unexplained transfers flags a compliance review request.",
      humanVerificationStep:
        "Authorized compliance officer reviews the risk report and requests supporting documentation through lawful channels.",
      requiresLawfulAuthorization: true,
    },
  ],
  architecture: [
    {
      id: "core",
      label: "Central Platform",
      items: ["DECTOR ZODIAC 4.0"],
    },
    {
      id: "modules",
      label: "Five Specialized Modules",
      items: ["EDS", "SHL DEC", "POLI", "S-CAN", "ANTI DEC"],
    },
    {
      id: "infra",
      label: "Shared AI Infrastructure",
      items: [
        "Artificial Intelligence",
        "Computer Vision",
        "Data Analysis",
        "Anomaly Detection",
        "Security Intelligence",
      ],
    },
    {
      id: "output",
      label: "Security & Risk Intelligence",
      items: [
        "Detection",
        "Evidence",
        "Alerts",
        "Reports",
        "Human Verification",
      ],
    },
  ],
  placeholders: {
    deploymentMetricsNote:
      "[PLACEHOLDER: Verified deployment metrics to be supplied after formal evaluation]",
    partnerLogosNote:
      "[PLACEHOLDER: Authorized institutional partners to be listed upon public approval]",
    caseStudyNote:
      "[PLACEHOLDER: Audited pilot outcomes to be added when cleared for publication]",
  },
  trust: {
    eyebrow: "08 // HUMAN-IN-THE-LOOP GOVERNANCE",
    headline: "AI detects. Humans decide.",
    subtitle:
      "Automated detection exists to surface risk earlier — never to bypass due process, lawful authority, or human accountability.",
    pipeline: [
      "Detection",
      "Evidence",
      "Alert",
      "Report",
      "Human Verification",
    ],
    pillars: [
      {
        id: "lawful-auth",
        code: "01",
        title: "Lawful authorization",
        description:
          "Identity checks, database queries, and financial compliance workflows operate strictly within institutional mandate and lawful authorization boundaries.",
      },
      {
        id: "human-confirm",
        code: "02",
        title: "Human confirmation before action",
        description:
          "No automated flag triggers enforcement or penalty on its own. An authorized educator, security officer, or compliance reviewer confirms or dismisses every case.",
      },
      {
        id: "auditable-evidence",
        code: "03",
        title: "Auditable evidence and reports",
        description:
          "Every alert is paired with timestamped telemetry, anonymized indicators, and a structured review trail that can be inspected and audited independently.",
      },
    ],
  },
  sharedInfra: {
    eyebrow: "09 // SHARED AI INFRASTRUCTURE",
    title: "Five shared intelligence layers beneath every module.",
    items: [
      {
        id: "ai",
        label: "Artificial Intelligence",
        note: "Core reasoning & multi-modal inference",
      },
      {
        id: "cv",
        label: "Computer Vision",
        note: "Real-time spatial & pose understanding",
      },
      {
        id: "data",
        label: "Data Analysis",
        note: "Cross-system record & telemetry correlation",
      },
      {
        id: "anomaly",
        label: "Anomaly Detection",
        note: "Behavioural & transactional outlier flagging",
      },
      {
        id: "intel",
        label: "Security Intelligence",
        note: "Structured risk reports & verification routing",
      },
    ],
  },
  whoItsFor: {
    eyebrow: "10 // SECTORS",
    title: "Who it's for.",
    rows: [
      {
        sector: "Education",
        moduleCode: "EDS",
        moduleName: "EDS",
        slug: "module-eds",
        exampleScenario:
          "A student repeatedly communicates with another student during an exam; EDS flags the exchange and notifies the professor for verification.",
      },
      {
        sector: "Retail",
        moduleCode: "SHL",
        moduleName: "SHL DEC",
        slug: "module-shl",
        exampleScenario:
          "A shopper takes a product without scanning at self-checkout 7; SHL DEC links camera and POS data and alerts floor security.",
      },
      {
        sector: "Law enforcement",
        moduleCode: "POLI",
        moduleName: "POLI",
        slug: "module-poli",
        exampleScenario:
          "An authorized officer verifies an official ID against government databases and reviews a potential match under lawful human confirmation.",
      },
      {
        sector: "Document verification",
        moduleCode: "S-CAN",
        moduleName: "S-CAN",
        slug: "module-scan",
        exampleScenario:
          "An uploaded medical certificate is inspected across visuals, QR code, issuer stamp, and layout to surface possible forgery indicators.",
      },
      {
        sector: "Financial systems and compliance",
        moduleCode: "ANTI",
        moduleName: "ANTI DEC",
        slug: "module-anti",
        exampleScenario:
          "Declared income of $9,000/month contrasted with $15,000/month in unexplained transfers flags a compliance risk report and documentation request.",
      },
    ],
  },
  vision: {
    eyebrow: "11 // VISION",
    statement: "Smarter, more proactive security, powered by AI.",
    body: "Dector aims to develop a unified AI-powered security ecosystem capable of identifying weaknesses and potential threats across different industries. Rather than relying exclusively on traditional human monitoring, Dector combines intelligent cameras, automated analysis, document verification, and financial intelligence to support more secure environments.",
  },
  roadmap: {
    eyebrow: "12 // ROADMAP",
    title: "Platform evolution.",
    disclaimer: "[PLACEHOLDER MILESTONES — TIMELINE SUBJECT TO INSTITUTIONAL REVIEW]",
    milestones: [
      {
        id: "m1",
        phase: "PHASE 01",
        label: "Core Vision & Exam Pilots",
        detail: "EDS 360° room monitoring and S-CAN document verification architecture baseline.",
      },
      {
        id: "m2",
        phase: "PHASE 02",
        label: "ZODIAC 4.0 Unified Core",
        detail: "Shared AI infrastructure linking EDS, SHL DEC, POLI, and S-CAN under human-in-the-loop governance.",
        current: true,
        tag: "CURRENT",
      },
      {
        id: "m3",
        phase: "PHASE 03",
        label: "ANTI DEC Analytical Suite",
        detail: "Cross-lingual anti-corruption screening and AML velocity analytics.",
        tag: "ANTI DEC · EVOLVING",
      },
      {
        id: "m4",
        phase: "PHASE 04",
        label: "Cross-Sector Intelligence Fabric",
        detail: "Federated compliance auditing and institutional API integrations [PLACEHOLDER].",
      },
    ],
  },
  closing: {
    headline: "See Dector in action.",
    subtext:
      "Schedule a guided technical walkthrough of ZODIAC 4.0 with our engineering team.",
    ctaLabel: "Request demo",
    footerBrand: "DECTOR / ZODIAC 4.0",
  },
};
