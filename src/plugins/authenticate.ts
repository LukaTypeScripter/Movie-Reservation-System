import fp from "fastify-plugin";
import "@fastify/sensible";
import { type FastifyReply, type FastifyRequest } from "fastify";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth";

type Session = typeof auth.$Infer.Session;

declare module "fastify" {
  export interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
    requireAdmin: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
  export interface FastifyRequest {
    user: Session["user"] | null;
    session: Session["session"] | null;
  }
}

/**
 * Route guards backed by Better Auth sessions.
 *
 * Usage:
 *   fastify.get('/protected', { preHandler: [fastify.authenticate] }, handler)
 *   fastify.post('/admin-only', { preHandler: [fastify.requireAdmin] }, handler)
 */
export default fp(async (fastify) => {
  fastify.decorateRequest("user", null);
  fastify.decorateRequest("session", null);

  async function resolveSession(request: FastifyRequest): Promise<Session | null> {
    return await auth.api.getSession({
      headers: fromNodeHeaders(request.headers),
    });
  }

  fastify.decorate("authenticate", async function (request: FastifyRequest, reply: FastifyReply) {
    const session = await resolveSession(request);

    if (!session) {
      return reply.unauthorized("You must be signed in to access this resource");
    }

    request.user = session.user;
    request.session = session.session;
  });

  fastify.decorate("requireAdmin", async function (request: FastifyRequest, reply: FastifyReply) {
    const session = await resolveSession(request);

    if (!session) {
      return reply.unauthorized("You must be signed in to access this resource");
    }

    if (session.user.role !== "admin") {
      return reply.forbidden("You need admin privileges to access this resource");
    }

    request.user = session.user;
    request.session = session.session;
  });
});
