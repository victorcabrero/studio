import { PrismaClient } from '@prisma/client';

// Este patrón previene que se creen múltiples conexiones a la base de datos
// durante el "hot-reloading" en el entorno de desarrollo.

const globalForPrisma = global as unknown as { prisma: PrismaClient | undefined };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
