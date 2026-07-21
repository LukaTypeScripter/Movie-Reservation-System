import { type FastifyPluginAsync } from "fastify";

const genresRoute: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  const genreService = fastify.genresService;

  genreService.createGenre({ name: "test" });

  fastify.get("/", async function (request, reply) {});
};

export default genresRoute;
