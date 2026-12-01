/**
 * Strictly fictional data for POLI, S-CAN, and ANTI DEC illustrative simulations.
 * No real individuals, ID numbers, companies, or verified accuracy metrics.
 */

export interface PoliChecklistItem {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly revealAt: number;
  readonly isAlert?: boolean;
}

export const POLI_DATA = {
  subjectName: "V. K. MARINOV",
  idNumber: "DOC-0094-7718-X",
  dob: "1986-04-19 (FICTIONAL)",
  nationality: "REPUBLIC OF VALORIA",
  issuedDate: "2024-03-11",
  expiryDate: "2034-03-11",
  mrzLine1: "IDVALMARINOV<<VIKTOR<K<<<<<<<<<<<<<<",
  mrzLine2: "00947718X4VAL8604192M3403116<<<<<<<8",
  potentialMatchScore: "0.84",
  alertTitle: "Relevant record exists: review required",
  alertSummary:
    "Fictional administrative case reference #F-4029 returned from authorized registry. Non-actionable until officer confirms identity and lawful basis.",
  lockedBanner:
    "Requires lawful authorization + human confirmation before any action",
  checklist: [
    {
      id: "doc-valid",
      label: "Document valid",
      detail: "MRZ checksum & optical security features verified",
      revealAt: 1.4,
    },
    {
      id: "db-query",
      label: "Authorized database query",
      detail: "Encrypted officer token #OFF-712 authenticated",
      revealAt: 3.1,
    },
    {
      id: "record-found",
      label: "Record found",
      detail: "Reference #F-4029 flagged for officer review",
      revealAt: 5.0,
      isAlert: true,
    },
  ] as readonly PoliChecklistItem[],
};

export interface ScanFinding {
  readonly id: string;
  readonly label: string;
  readonly status: "pass" | "flag";
  readonly detail: string;
  readonly revealAt: number;
}

export const SCAN_DATA = {
  fileName: "medical-cert-88412.pdf",
  clinicName: "NORTHBRIDGE GENERAL CLINIC",
  patientName: "E. L. SORENSEN (FICTIONAL)",
  certId: "MC-88412-2026",
  issueDate: "2026-11-18",
  physician: "DR. M. HALVORSEN",
  placeholderScore: "[PLACEHOLDER: 42 / 100]",
  verdict: "Possible forgery indicators detected",
  findings: [
    {
      id: "qr",
      label: "QR code",
      status: "pass",
      detail: "Payload decodes cleanly to MC-88412-2026",
      revealAt: 2.2,
    },
    {
      id: "alignment",
      label: "Field alignment",
      status: "pass",
      detail: "Baseline grid & margin spacing within tolerance",
      revealAt: 3.4,
    },
    {
      id: "font",
      label: "Font consistency",
      status: "pass",
      detail: "Embedded glyph metrics match clinic template",
      revealAt: 4.5,
    },
    {
      id: "stamp",
      label: "Issuer stamp",
      status: "flag",
      detail: "Issuer stamp inconsistent — edge compression & geometry anomaly",
      revealAt: 5.8,
    },
  ] as readonly ScanFinding[],
};

export interface AntiCorruptRow {
  readonly id: string;
  readonly langCode: string;
  readonly region: string;
  readonly sourceType:
    | "Court order"
    | "Law-enforcement document"
    | "Public media"
    | "International database";
  readonly snippet: string;
  readonly revealAt: number;
  readonly flagged?: boolean;
}

export interface MonthlyTransferPoint {
  readonly month: string;
  readonly amount: number;
  readonly flagged?: boolean;
}

export const ANTI_DATA = {
  statusChip: "In active development: analytical tools evolving continuously",
  defaultEntityQuery: "Vektor Meridian Holdings LLC",
  corruptRows: [
    {
      id: "row-1",
      langCode: "EN",
      region: "UK",
      sourceType: "International database",
      snippet: "Beneficial ownership filing — cross-referenced 3 linked entities",
      revealAt: 1.2,
    },
    {
      id: "row-2",
      langCode: "DE",
      region: "DE",
      sourceType: "Public media",
      snippet: "Municipal procurement tender #19 award notice archived",
      revealAt: 2.4,
    },
    {
      id: "row-3",
      langCode: "FR",
      region: "CH",
      sourceType: "Law-enforcement document",
      snippet: "Cross-border mutual legal assistance registry — no prior sanction",
      revealAt: 3.6,
    },
    {
      id: "row-4",
      langCode: "ES",
      region: "PA",
      sourceType: "Court order",
      snippet: "Public corruption investigation, verify",
      revealAt: 5.2,
      flagged: true,
    },
    {
      id: "row-5",
      langCode: "AZ",
      region: "AZ",
      sourceType: "Public media",
      snippet: "Subcontractor shareholding transfer disclosed in corporate gazette",
      revealAt: 6.4,
    },
  ] as readonly AntiCorruptRow[],
  mlDeclaredMonthly: 9000,
  mlReceivedPeak: 15000,
  mlSeries: [
    { month: "MAY", amount: 8800 },
    { month: "JUN", amount: 9100 },
    { month: "JUL", amount: 8950 },
    { month: "AUG", amount: 9200 },
    { month: "SEP", amount: 9050 },
    { month: "OCT", amount: 15100, flagged: true },
    { month: "NOV", amount: 14900, flagged: true },
    { month: "DEC", amount: 15400, flagged: true },
  ] as readonly MonthlyTransferPoint[],
  complianceSteps: [
    "Flag",
    "Review",
    "Documentation requested",
    "Decision",
  ] as const,
};
