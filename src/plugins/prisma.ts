import fp from "fastify-plugin";
import { type PrismaClient } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";

declare module "fastify" {
  export interface FastifyInstance {
    prisma: PrismaClient;
  }
}

export default fp(
  async (fastify) => {
    fastify.decorate("prisma", prisma);

    fastify.addHook("onClose", async () => {
      await prisma.$disconnect();
    });
  },
  { name: "prisma" },
);
