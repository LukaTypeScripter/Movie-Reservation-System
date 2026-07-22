import {Prisma, PrismaClient} from "../generated/prisma/client";
import {CreateGenreBody, GenreQuery, UpdateGenreBody} from "../schemas/genre.schema";
import { AppError } from "../lib/errors";
import {Delegate, PaginatedService} from "../lib/paginated-service";

type GenrePayload = Prisma.GenreGetPayload<{}>;

export class GenreService extends PaginatedService<
    GenrePayload,
    Prisma.GenreWhereInput,
    GenreQuery
> {

  constructor(private readonly prisma: PrismaClient) {
    super();
  }

  protected get delegate(): Delegate<GenrePayload, Prisma.GenreWhereInput> {
    return this.prisma.genre as unknown as Delegate<GenrePayload, Prisma.GenreWhereInput>;
  }

  protected buildWhere(filters: GenreQuery): Prisma.GenreWhereInput {
    return {
      ...(filters.search && {
        name: { contains: filters.search, mode: "insensitive" },
      })
    }
  }


  async getGenres(query: GenreQuery) {
    return this.paginate(query);
  }


  async createGenre(genre: CreateGenreBody) {
    const existingGenre = await this.prisma.genre.findFirst({
      where: {
        name: genre.name,
      },
    });

    if (existingGenre) {
      throw new AppError("Genre already exists", 409);
    }

    return this.prisma.genre.create({
      data: genre,
    });
  }

  async updateGenre(id: string, genre: UpdateGenreBody) {
    const existingGenre = await this.prisma.genre.findFirst({
      where: {
        id: id,
      },
    });

    if (!existingGenre) {
      throw new AppError("Genre not found", 404);
    }

    return this.prisma.genre.update({
      where: {
        id: id,
      },
      data: genre,
    });
  }

  async deleteGenre(id: string) {
    const existingGenre = await this.prisma.genre.findFirst({
      where: {
        id: id,
      },
    });

    if (!existingGenre) {
      throw new AppError("Genre not found", 404);
    }

    const existingMovie =  await this.prisma.movie.findFirst({
      where: {
        genreId: id,
      },
    })

    if (existingMovie) {
      throw new AppError("Cannot delete genre with associated movies", 400);
    }

    return this.prisma.genre.delete({
      where: {
        id: id,
      },
    });
  }
}
