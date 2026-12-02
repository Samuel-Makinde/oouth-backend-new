import type { PrismaClient } from "@prisma/client";

const hospitalWards = [
  { id: "ward_soga_amusa", name: "Soga Amusa Private Ward", beds: ["1", "2"] },
  { id: "ward_medi_proze", name: "Medi Proze Ward", beds: ["1", "2"] },
] as const;

export async function ensureHospitalWards(prisma: PrismaClient) {
  for (const ward of hospitalWards) {
    await prisma.ward.upsert({ where: { id: ward.id }, update: {}, create: { id: ward.id, name: ward.name } });
    for (const label of ward.beds) {
      const id = `${ward.id}_bed_${label}`;
      await prisma.bed.upsert({ where: { id }, update: {}, create: { id, wardId: ward.id, label } });
    }
  }
}
