import { prisma } from "@/lib/prisma";
import type { Prisma } from "../../../generated/prisma/client";
import type { CheckInsRepository } from "../check-ins-repository";

export class PrismaCheckInsRepository implements CheckInsRepository {
  async create(data: Prisma.CheckInUncheckedCreateInput) {
    return await prisma.checkIn.create({ data });
  }
}
