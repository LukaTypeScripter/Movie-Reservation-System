import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import {
  CreateMovieSchema,
  MovieListSchema,
  MovieSchema,
  PaginationQuerySchemaRef,
  UpdateMovieSchema,
} from "../../../schemas";
import { UuidParams } from "../../../schemas";

const moviesRoute: FastifyPluginAsyncTypebox = async (fastify, opts): Promise<void> => {
  const movieService = fastify.moviesService;

  fastify.get(
    "/",
    {
      schema: {
        params: PaginationQuerySchemaRef,
        response: {
          200: MovieListSchema,
        },
      },
    },
    async function (request, reply) {
      return movieService.getMovies();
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
