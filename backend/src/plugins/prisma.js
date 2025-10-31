import { PrismaClient } from "@prisma/client";
import fp from "fastify-plugin";

const prisma = new PrismaClient({
  log: ["query", "error", "warn"],
});

// Graceful shutdown
const cleanup = async () => {
  await prisma.$disconnect();
  console.log("✅ Prisma disconnected");
};

process.on("beforeExit", cleanup);
process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);

export default fp(async (fastify) => {
  fastify.decorate("prisma", prisma);
  fastify.addHook("onClose", async (instance) => {
    await prisma.$disconnect();
  });
});

export { prisma };

