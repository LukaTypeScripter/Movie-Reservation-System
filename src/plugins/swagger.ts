import fp from "fastify-plugin";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import { env } from "../lib/env";

/**
 * OpenAPI spec generation + interactive docs.
 *
 * @fastify/swagger builds the spec from each route's TypeBox schemas; it must
 * load before the routes so its onRoute hook can collect them (the plugins dir
 * autoloads ahead of the routes dir, so this is satisfied).
 *
 * Spec:  GET /docs/json
 * UI:    GET /docs   (served only outside production)
 *
 * @see https://github.com/fastify/fastify-swagger
 */
export default fp(async (fastify) => {
  await fastify.register(swagger, {
    openapi: {
      info: {
        title: "Movie Reservation API",
        version: "1.0.0",
      },
      components: {
        securitySchemes: {
          cookieAuth: {
            type: "apiKey",
            in: "cookie",
            name: "better-auth.session_token",
          },
        },
      },
    },
  });

  if (env.NODE_ENV !== "production") {
    await fastify.register(swaggerUi, {
      routePrefix: "/docs",
    });
  }
});
