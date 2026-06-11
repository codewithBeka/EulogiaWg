import { withAccelerate } from '@prisma/extension-accelerate';

// Prisma client - will be properly configured when DATABASE_URL is available
let prismaClientInstance: any = null;

const initializePrismaClient = () => {
  if (prismaClientInstance) {
    return prismaClientInstance;
  }

  try {
    // Dynamically import Prisma client at runtime to avoid build issues
    // The client is generated to ./.prisma/client
    const prismaModule = require('../.prisma/client');
    const { PrismaClient } = prismaModule;
    
    prismaClientInstance = new PrismaClient().$extends(withAccelerate());
    return prismaClientInstance;
  } catch (e) {
    // If Prisma client is not available, return a placeholder
    console.warn('Prisma client not available:', e);
    return null;
  }
};

const globalForPrisma = global as unknown as {
  prisma: any;
};

const prisma = globalForPrisma.prisma || initializePrismaClient();

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.prisma = prisma;
}

export default prisma;
