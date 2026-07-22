import {
  CreateGenreSchema,
  GenreQuerySchema,
  GenreSchema,
  UpdateGenreSchema,
} from "../../../schemas";
import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import { Type } from "@sinclair/typebox";

const genresRoute: FastifyPluginAsyncTypebox = async (fastify, opts): Promise<void> => {
  const genreService = fastify.genresService;

  fastify.get(
    "/genres",
    {
      schema: {
        querystring: GenreQuerySchema,
      },
    },
    async function (request, reply) {
      return genreService.getGenres(request.query);
    },
  );

  fastify.post(
    "/create-genre",
    {
      preHandler: [fastify.requireAdmin],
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
      preHandler: [fastify.requireAdmin],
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
