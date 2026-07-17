import { type FastifyPluginAsync } from 'fastify'
import { fromNodeHeaders } from 'better-auth/node'
import { auth } from '../../../lib/auth'

const authRoutes: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.route({
    method: ['GET', 'POST'],
    url: '/*',
    async handler (request, reply) {
      const url = new URL(request.url, `http://${request.headers.host}`)

      const req = new Request(url.toString(), {
        method: request.method,
        headers: fromNodeHeaders(request.headers),
        ...(request.body ? { body: JSON.stringify(request.body) } : {})
      })

      const response = await auth.handler(req)

      reply.status(response.status)
      response.headers.forEach((value, key) => {
        if (key !== 'set-cookie') {
          reply.header(key, value)
        }
      })
      // set-cookie must be forwarded as separate headers, not comma-joined
      const cookies = response.headers.getSetCookie()
      if (cookies.length > 0) {
        reply.header('set-cookie', cookies)
      }

      return await reply.send(response.body ? await response.text() : null)
    }
  })
}

export default authRoutes