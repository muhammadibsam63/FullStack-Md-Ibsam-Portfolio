import { db } from "./db";

export type CertificateRecord = {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  credentialId: string;
  issueDate: Date | null;
  expiryDate: Date | null;
  category: string;
  type: string;
  description: string;
  skills: string[];
  imageUrl: string;
  pdfUrl: string;
  verifyUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
};

function fromRow(row: {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  credentialId: string;
  issueDate: Date | null;
  expiryDate: Date | null;
  category: string;
  type: string;
  description: string;
  skills: string;
  imageUrl: string;
  pdfUrl: string;
  verifyUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}): CertificateRecord {
  let skills: string[] = [];
  try {
    const parsed = JSON.parse(row.skills);
    if (Array.isArray(parsed)) skills = parsed.map(String);
  } catch {
    skills = [];
  }
  return { ...row, skills };
}

export const CERT_CATEGORIES = [
  "All",
  "Professional Certificates",
  "AI & Technology",
  "Web Development",
  "Hackathons",
  "Training & Education",
  "Other Achievements",
] as const;

/**
 * Reviewed certificate catalogue. Data and images were verified against the
 * certificate images Muhammad provided; the AZ-104 date (5 December 2026) is
 * taken from the certificate itself. These records are merged with any
 * database rows so the public page is complete even before the seed script
 * has run against a database.
 */
export const certificateSeeds: CertificateRecord[] = [
  {
    id: "seed-google-ai-professional",
    title: "Google AI Professional Certificate",
    issuer: "Google",
    platform: "Coursera",
    credentialId: "NU7DH79SWSOQ",
    issueDate: new Date("2026-11-25"),
    expiryDate: null,
    category: "AI & Technology",
    type: "Professional Certificate",
    description:
      "Professional Certificate covering AI Fundamentals, AI for Brainstorming and Planning, AI for Research and Insights, AI for Writing and Communicating, AI for Content Creation, AI for Data Analysis, AI for App Building, and AI for App Deployment. Completed 8 courses, built a portfolio of 20+ artifacts using AI, and vibe coded a custom AI solution.",
    skills: [
      "AI Fundamentals",
      "AI Research",
      "AI Writing",
      "AI Content Creation",
      "AI Data Analysis",
      "AI App Building",
      "AI App Deployment",
    ],
    imageUrl: "/images/certificates/google-ai-professional.webp",
    pdfUrl: "/certificates/google-ai-professional.pdf",
    verifyUrl: "https://coursera.org/verify/professional-cert/NU7DH79SWSOQ",
    featured: true,
    published: true,
    order: 0,
    createdAt: new Date("2026-11-25"),
    updatedAt: new Date("2026-11-25"),
  },
  {
    id: "seed-saylani-coding-night",
    title: "Saylani Coding Night — Hackathon (Certificate of Participation)",
    issuer: "Saylani IT Training Programme",
    platform: "Saylani Welfare International Trust",
    credentialId: "SMIT/2026/HACKATHON/488321",
    issueDate: null,
    expiryDate: null,
    category: "Hackathons",
    type: "Hackathon Participation",
    description:
      "Certificate of Participation in the Saylani Coding Night Hackathon (12 Hours). A participation achievement, not a professional certification or hackathon victory.",
    skills: ["Hackathon", "Team Collaboration", "Problem Solving"],
    imageUrl: "/images/certificates/saylani-coding-night.webp",
    pdfUrl: "/certificates/saylani-coding-night.pdf",
    verifyUrl: "",
    featured: false,
    published: true,
    order: 1,
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-01-01"),
  },
  {
    id: "seed-microsoft-az104",
    title: "Microsoft Student Ambassadors – AZ-104 Certification Preparation",
    issuer: "Microsoft Student Ambassadors",
    platform: "Microsoft",
    credentialId: "",
    issueDate: new Date("2026-12-05"),
    expiryDate: null,
    category: "Training & Education",
    type: "Training Certificate",
    description:
      "1st Position — in recognition of attendance and successful completion of the Microsoft Student Ambassadors training on Microsoft Azure Administrator (AZ-104) Certification Preparation. Presented by Syed Moiz, Microsoft Student Ambassador, on 5 December 2026.",
    skills: ["Microsoft Azure", "AZ-104", "Cloud Administration"],
    imageUrl: "/images/certificates/microsoft-az104.webp",
    pdfUrl: "/certificates/microsoft-az104.pdf",
    verifyUrl: "",
    featured: true,
    published: true,
    order: 2,
    createdAt: new Date("2026-12-05"),
    updatedAt: new Date("2026-12-05"),
  },
  {
    id: "seed-google-ai-research",
    title: "Google AI for Research and Insights",
    issuer: "Google",
    platform: "Coursera",
    credentialId: "XNHG4552V5TE",
    issueDate: new Date("2026-11-25"),
    expiryDate: null,
    category: "AI & Technology",
    type: "Course Certificate",
    description:
      "Course certificate for AI for Research and Insights, an online course authorised by Google and offered through Coursera, completed on 25 November 2026 as part of the Google AI Professional Certificate programme.",
    skills: ["AI Research", "Research Insights", "Applied AI"],
    imageUrl: "/images/certificates/google-ai-research.webp",
    pdfUrl: "/certificates/google-ai-research.pdf",
    verifyUrl: "https://coursera.org/verify/XNHG4552V5TE",
    featured: false,
    published: true,
    order: 3,
    createdAt: new Date("2026-11-25"),
    updatedAt: new Date("2026-11-25"),
  },
];

function seedKey(cert: Pick<CertificateRecord, "credentialId" | "title">): string {
  return cert.credentialId
    ? `cred:${cert.credentialId.toLowerCase()}`
    : `title:${cert.title.toLowerCase()}`;
}

/**
 * Seed records are canonical for the four reviewed certificates (order,
 * featured flag, image, PDF and verify links). Certificates added only in
 * the admin CMS are appended after them. A database row matching a seed but
 * unpublished hides that certificate from the public list.
 */
function mergeCertificates(
  rows: CertificateRecord[],
  includeDrafts: boolean,
): CertificateRecord[] {
  const byKey = new Map(rows.map((row) => [seedKey(row), row]));
  const merged: CertificateRecord[] = [];

  for (const seed of certificateSeeds) {
    const row = byKey.get(seedKey(seed));
    if (row && !row.published && !includeDrafts) continue;
    merged.push(row ? { ...seed, id: row.id, published: row.published } : seed);
  }

  const seedKeys = new Set(certificateSeeds.map(seedKey));
  const extras = rows
    .filter((row) => !seedKeys.has(seedKey(row)))
    .filter((row) => includeDrafts || row.published)
    .sort((a, b) => a.order - b.order);
  extras.forEach((row, index) => {
    merged.push({ ...row, order: certificateSeeds.length + index });
  });

  return merged.sort((a, b) => a.order - b.order);
}

export async function getCertificates(options?: {
  includeDrafts?: boolean;
  featuredOnly?: boolean;
}): Promise<CertificateRecord[]> {
  const includeDrafts = options?.includeDrafts ?? false;
  let list: CertificateRecord[];
  try {
    const rows = await db.certificate.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    });
    list = mergeCertificates(rows.map(fromRow), includeDrafts);
  } catch {
    list = includeDrafts
      ? [...certificateSeeds]
      : certificateSeeds.filter((cert) => cert.published);
  }
  if (options?.featuredOnly) list = list.filter((cert) => cert.featured);
  return list;
}

export async function getCertificate(id: string): Promise<CertificateRecord | null> {
  const list = await getCertificates({ includeDrafts: true });
  return list.find((cert) => cert.id === id) ?? null;
}

export async function getCertificateStats() {
  const all = await getCertificates({ includeDrafts: true });
  const published = all.filter((cert) => cert.published);
  return {
    total: all.length,
    published: published.length,
    featured: published.filter((cert) => cert.featured).length,
    hackathons: published.filter((cert) => cert.category === "Hackathons").length,
  };
}
