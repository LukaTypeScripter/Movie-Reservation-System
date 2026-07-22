import { CreateGenreSchema, GenreSchema, UpdateGenreSchema } from "../../../schemas";
import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import { Type } from "@sinclair/typebox";

const genresRoute: FastifyPluginAsyncTypebox = async (fastify, opts): Promise<void> => {
  const genreService = fastify.genresService;




  fastify.post(
    "/create-genre",
    {
      schema: {
        preHandler: [fastify.requireAdmin],
        body: CreateGenreSchema,
        response: {
          201: GenreSchema,
        },
      },
    },
    async function (request, reply) {
      return genreService.createGenre(request.body);
    },
  );

  fastify.patch(
    "/update-genre/:id",
    {
      schema: {
        preHandler: [fastify.requireAdmin],
        body: UpdateGenreSchema,
        params: Type.Object({
          id: Type.String({ format: "uuid" }),
        }),
      },
    },
    async function (request, reply) {
      return genreService.updateGenre(request.params.id, request.body);
    },
  );

  fastify.delete(
    "/delete-genre/:id",
    {
      preHandler: [fastify.requireAdmin],
      schema: {
        params: Type.Object({
          id: Type.String({ format: "uuid" }),
        }),
      },
    },
    async function (request, reply) {
      return genreService.deleteGenre(request.params.id);
    },
  );
};

export default genresRoute;
