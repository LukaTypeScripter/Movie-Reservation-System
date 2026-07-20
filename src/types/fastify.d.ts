import { MovieService } from '../services/movies.service'

declare module 'fastify' {
    export interface FastifyInstance {
        moviesService: MovieService,
        genresService: GenreService
    }
}