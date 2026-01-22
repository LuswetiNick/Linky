import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { serverEnv } from "@/config/env/server";
import { PrismaClient } from "@/generated/prisma/client";

const connectionString = `${serverEnv.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma };
