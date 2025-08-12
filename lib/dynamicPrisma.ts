// lib/dynamicPrisma.ts
import { PrismaClient } from "@prisma/client";

const clients: Record<string, PrismaClient> = {};

export function getPrismaClient(connectionString: string) {
  if (!clients[connectionString]) {
    clients[connectionString] = new PrismaClient({
      datasources: { db: { url: connectionString } },
    });
  }
  return clients[connectionString];
}
