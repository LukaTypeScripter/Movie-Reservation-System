import { MovieService,GenreService } from '../services'

declare module 'fastify' {
    export interface FastifyInstance {
        moviesService: MovieService,
        genresService: GenreService
    }
}