import fp from "fastify-plugin";
import {GenreService, MovieService} from "../services";


export default fp(async (fastify, opts) => {
        fastify.decorate('moviesService', new MovieService(fastify.prisma)),
            fastify.decorate('genresService', new GenreService(fastify.prisma))
    }, {
        name: 'services',
        dependencies: ['prisma']
    }

    )
