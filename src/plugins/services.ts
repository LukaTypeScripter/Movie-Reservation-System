import fp from "fastify-plugin";
import {MovieService} from "../services";


export default fp(async (fastify, opts) => {
        fastify.decorate('moviesService', new MovieService(fastify.prisma))
    }, {
        name: 'services',
        dependencies: ['prisma']
    })
