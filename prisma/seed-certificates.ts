import { PrismaClient } from "@prisma/client";
import { certificateSeeds } from "../src/lib/certificates";

const db = new PrismaClient();

/**
 * Idempotent certificate seed: creates or updates the four reviewed
 * certificates from the seed catalogue in src/lib/certificates.ts.
 * The public site merges those seeds at read time, so this script is only
 * needed to make the same records editable in the admin CMS.
 */
async function main() {
  let created = 0;
  let updated = 0;

  for (const cert of certificateSeeds) {
    const data = {
      title: cert.title,
      issuer: cert.issuer,
      platform: cert.platform,
      credentialId: cert.credentialId,
      issueDate: cert.issueDate,
      expiryDate: cert.expiryDate,
      category: cert.category,
      type: cert.type,
      description: cert.description,
      skills: JSON.stringify(cert.skills),
      imageUrl: cert.imageUrl,
      pdfUrl: cert.pdfUrl,
      verifyUrl: cert.verifyUrl,
      featured: cert.featured,
      published: cert.published,
      order: cert.order,
    };

    const existing = cert.credentialId
      ? await db.certificate.findFirst({ where: { credentialId: cert.credentialId } })
      : await db.certificate.findFirst({ where: { title: cert.title } });

    if (existing) {
      await db.certificate.update({ where: { id: existing.id }, data });
      updated += 1;
    } else {
      await db.certificate.create({ data });
      created += 1;
    }
  }

  console.log(`Certificates seeded: ${created} created, ${updated} updated.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
