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
      "One AI security platform for exams, retail, policing, documents and finance. AI detects. Humans decide.",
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
      simulationTag: "ZODIAC 4.0 // 2027",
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
        text: "Hidden devices and silent collusion slip past manual proctoring.",
      },
      {
        id: "retail",
        code: "02",
        category: "SELF-CHECKOUT",
        text: "Unscanned items outpace real-time floor observation.",
      },
      {
        id: "documents-finance",
        code: "03",
        category: "DOCUMENTS & FINANCE",
        text: "Forged credentials and illicit transfers hide in high-volume records.",
      },
    ],
  },
  platformOverview: {
    eyebrow: "02 // PLATFORM ARCHITECTURE",
    title: "One intelligence core. Five modules.",
    subtitle:
      "Shared AI infrastructure beneath five specialized modules — every alert verified by a human.",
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
      domain: "Academic Integrity",
      status: "Operational concept",
      oneLinePurpose:
        "360° exam monitoring that flags suspicious movement, communication, and unauthorized devices.",
      capabilities: [
        "360° room coverage",
        "Communication & gaze flags",
        "Unauthorized device alerts",
        "Professor incident reports",
      ],
      summary:
        "Real-time 360° exam monitoring for suspicious behaviour and unauthorized devices.",
      exampleScenario:
        "Repeated communication triggers a timestamped flag for professor review.",
      humanVerificationStep:
        "Professor reviews the clip before logging any incident.",
    },
    {
      code: "SHL",
      slug: "module-shl",
      name: "SHL DEC",
      fullName: "Shopping and Shoplifting Detection",
      domain: "Retail Security",
      status: "Operational concept",
      oneLinePurpose:
        "Links floor cameras with self-checkout telemetry to flag unscanned or concealed items.",
      capabilities: [
        "Floor-to-checkout tracking",
        "Pickup & concealment markers",
        "Self-checkout POS sync",
        "Lane-specific alerts",
      ],
      summary:
        "Correlates retail camera vision with self-checkout POS events.",
      exampleScenario:
        "Unscanned item at lane 07 links camera and POS data and alerts security.",
      humanVerificationStep:
        "Floor security verifies the basket and assists the shopper.",
    },
    {
      code: "POLI",
      slug: "module-poli",
      name: "POLI",
      fullName: "Police Intelligence System",
      domain: "Law Enforcement",
      status: "Operational concept",
      oneLinePurpose:
        "Verifies official IDs and queries authorized databases under strict officer confirmation.",
      capabilities: [
        "Official ID verification",
        "Authorized DB queries",
        "Human-gated match alerts",
        "Lawful audit trail",
      ],
      summary:
        "Assists authorized officers with ID verification and gated match alerts.",
      exampleScenario:
        "ID check queries authorized records and flags a match for officer review.",
      humanVerificationStep:
        "Lawful authorization and officer confirmation required before action.",
      requiresLawfulAuthorization: true,
    },
    {
      code: "S-CAN",
      slug: "module-scan",
      name: "S-CAN",
      fullName: "Security Document Scanner",
      domain: "Document Verification",
      status: "Operational concept",
      oneLinePurpose:
        "Detects counterfeit IDs, diplomas, and certificates via visual, QR, and structural checks.",
      capabilities: [
        "Web & mobile capture",
        "Visual forgery inspection",
        "QR & issuer validation",
        "Compliance reports",
      ],
      summary:
        "Inspects documents for visual, QR, and structural forgery indicators.",
      exampleScenario:
        "Uploaded certificate is scanned for QR, layout, and issuer anomalies.",
      humanVerificationStep:
        "Reviewer inspects flagged anomalies before final sign-off.",
    },
    {
      code: "ANTI",
      slug: "module-anti",
      name: "ANTI DEC",
      fullName: "Anti-Corruption & Financial Intelligence",
      domain: "Compliance & AML",
      status: "In active development",
      oneLinePurpose:
        "Screens cross-lingual legal records and flags unusual card-to-card financial inflows.",
      capabilities: [
        "Cross-lingual screening",
        "Bribery indicator flags",
        "Transfer anomaly detection",
        "Compliance doc requests",
      ],
      summary:
        "Cross-lingual anti-corruption screening and AML transfer monitoring.",
      exampleScenario:
        "$9k declared vs $15k received triggers a compliance documentation request.",
      humanVerificationStep:
        "Compliance officer reviews the report and requests documentation lawfully.",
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
    eyebrow: "08 // GOVERNANCE",
    headline: "AI detects. Humans decide.",
    subtitle:
      "Detection surfaces risk early — never bypassing due process or human accountability.",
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
          "Every query and workflow operates strictly within lawful mandate.",
      },
      {
        id: "human-confirm",
        code: "02",
        title: "Human confirmation",
        description:
          "No alert triggers action alone — an authorized reviewer decides every case.",
      },
      {
        id: "auditable-evidence",
        code: "03",
        title: "Auditable reports",
        description:
          "Timestamped telemetry and structured logs built for independent audit.",
      },
    ],
  },
  sharedInfra: {
    eyebrow: "09 // SHARED AI INFRASTRUCTURE",
    title: "Five shared intelligence layers.",
    items: [
      {
        id: "ai",
        label: "Artificial Intelligence",
        note: "Multi-modal inference",
      },
      {
        id: "cv",
        label: "Computer Vision",
        note: "Spatial & pose tracking",
      },
      {
        id: "data",
        label: "Data Analysis",
        note: "Cross-system correlation",
      },
      {
        id: "anomaly",
        label: "Anomaly Detection",
        note: "Outlier flagging",
      },
      {
        id: "intel",
        label: "Security Intelligence",
        note: "Risk & verification routing",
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
          "Flags repeated exam communication and notifies the professor.",
      },
      {
        sector: "Retail",
        moduleCode: "SHL",
        moduleName: "SHL DEC",
        slug: "module-shl",
        exampleScenario:
          "Links unscanned items at self-checkout 7 to floor security.",
      },
      {
        sector: "Law enforcement",
        moduleCode: "POLI",
        moduleName: "POLI",
        slug: "module-poli",
        exampleScenario:
          "Verifies official IDs and gates match alerts for officer confirmation.",
      },
      {
        sector: "Document verification",
        moduleCode: "S-CAN",
        moduleName: "S-CAN",
        slug: "module-scan",
        exampleScenario:
          "Inspects certificates for QR, layout, and stamp forgery indicators.",
      },
      {
        sector: "Financial compliance",
        moduleCode: "ANTI",
        moduleName: "ANTI DEC",
        slug: "module-anti",
        exampleScenario:
          "Flags $9k declared vs $15k received for compliance documentation review.",
      },
    ],
  },
  vision: {
    eyebrow: "11 // VISION",
    statement: "Smarter, more proactive security, powered by AI.",
    body: "Dector builds a unified AI security ecosystem that identifies weaknesses and threats across industries — combining intelligent cameras, automated analysis, document verification, and financial intelligence to support safer environments.",
  },
  roadmap: {
    eyebrow: "12 // ROADMAP",
    title: "Platform evolution.",
    disclaimer: "ZODIAC 4.0 // 2027",
    milestones: [
      {
        id: "m1",
        phase: "PHASE 01",
        label: "Core Vision Pilots",
        detail: "EDS 360° monitoring and S-CAN verification baseline.",
      },
      {
        id: "m2",
        phase: "PHASE 02",
        label: "ZODIAC 4.0 Core",
        detail: "Shared AI infrastructure linking EDS, SHL DEC, POLI, and S-CAN.",
        current: true,
        tag: "CURRENT",
      },
      {
        id: "m3",
        phase: "PHASE 03",
        label: "ANTI DEC Suite",
        detail: "Cross-lingual screening and AML transfer analytics.",
        tag: "ANTI DEC · EVOLVING",
      },
      {
        id: "m4",
        phase: "PHASE 04",
        label: "Intelligence Fabric",
        detail: "Federated compliance auditing and institutional APIs.",
      },
    ],
  },
  closing: {
    headline: "See Dector in action.",
    subtext: "Book a technical walkthrough of ZODIAC 4.0.",
    ctaLabel: "Request demo",
    footerBrand: "DECTOR / ZODIAC 4.0",
  },
};
