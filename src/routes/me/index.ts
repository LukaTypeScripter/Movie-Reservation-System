import { type FastifyPluginAsync } from "fastify";

const me: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.get("/", { preHandler: [fastify.authenticate] }, async function (request, reply) {
    return {
      user: request.user,
    };
  });
};

export default me;
