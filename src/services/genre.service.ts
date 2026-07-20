import {PrismaClient} from "../generated/prisma/client";
import {CreateGenreBody} from "../schemas/genre.schema";
import {AppError} from "../lib/errors";


export class GenreService {
    constructor(private readonly prisma: PrismaClient) {}

    async createGenre(genre: CreateGenreBody) {
        const existingGenre = await this.prisma.genre.findFirst({
            where: {
                name: genre.name
            }
        })

        if (existingGenre) {
            throw new AppError('Genre already exists', 409)
        }

        return this.prisma.genre.create({
            data: genre
        })
    }

}