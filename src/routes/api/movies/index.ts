import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import {
    CreateMovieSchema,
    MovieSchema,
    MovieQuerySchema,
    paginationResponse,
    UpdateMovieSchema,
    UuidParams,
} from "../../../schemas";

const moviesRoute: FastifyPluginAsyncTypebox = async (fastify, opts): Promise<void> => {
  const movieService = fastify.moviesService;

  fastify.get(
    "/",
    {
      schema: {
        querystring: MovieQuerySchema,
        response: {
          200: paginationResponse(MovieSchema),
        },
      },
    },
    async function (request, reply) {
      return movieService.getMovies(request.query);
    },
  );

  fastify.get(
    "/:id",
    {
      schema: {
        params: UuidParams,
        response: {
          200: MovieSchema,
        },
      },
    },
    async function (request, reply) {
      return movieService.getMovieById(request.params.id);
    },
  );

  fastify.post(
    "/",
    {
      preHandler: [fastify.requireAdmin],
      schema: {
        body: CreateMovieSchema,
        response: {
          201: MovieSchema,
        },
      },
    },
    async function (request, reply) {
      const movie = await movieService.createMovie(request.body);
      return reply.code(201).send(movie);
    },
  );

  fastify.patch(
    "/:id",
    {
      preHandler: [fastify.requireAdmin],
      schema: {
        params: UuidParams,
        body: UpdateMovieSchema,
        response: {
          200: MovieSchema,
        },
      },
    },
    async function (request, reply) {
      return movieService.updateMovie(request.params.id, request.body);
    },
  );

  fastify.delete(
    "/:id",
    {
      preHandler: [fastify.requireAdmin],
      schema: {
        params: UuidParams,
      },
    },
    async function (request, reply) {
      await movieService.deleteMovie(request.params.id);
      return reply.code(204).send();
    },
  );
};

export default moviesRoute;
