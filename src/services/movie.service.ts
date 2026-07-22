import { Prisma, PrismaClient } from "../generated/prisma/client";
import { CreateMovieBody, MovieQuery, UpdateMovieBody } from "../schemas";
import { AppError } from "../lib/errors";
import { Delegate, PaginatedService } from "../lib/paginated-service";

type MovieWithGenre = Prisma.MovieGetPayload<{ include: { genre: true } }>;

export class MovieService extends PaginatedService<
  MovieWithGenre,
  Prisma.MovieWhereInput,
  MovieQuery
> {
  constructor(private readonly prisma: PrismaClient) {
    super();
  }

  protected get delegate(): Delegate<MovieWithGenre, Prisma.MovieWhereInput> {
    return this.prisma.movie as unknown as Delegate<MovieWithGenre, Prisma.MovieWhereInput>;
  }

  protected include() {
    return { genre: true };
  }

  protected orderBy() {
    return { releaseDate: "desc" as const };
  }

  protected buildWhere(filters: MovieQuery): Prisma.MovieWhereInput {
    return {
      ...(filters.genreId && { genreId: filters.genreId }),
      ...(filters.search && {
        title: { contains: filters.search, mode: "insensitive" },
      }),
    };
  }

  async getMovies(query: MovieQuery) {
    return this.paginate(query);
  }

  async getMovieById(id: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
      include: { genre: true },
    });

    if (!movie) {
      throw new AppError("Movie not found", 404);
    }

    return movie;
  }

  async createMovie(movie: CreateMovieBody) {
    await this.assertGenreExists(movie.genreId);

    return this.prisma.movie.create({
      data: {
        ...movie,
        releaseDate: new Date(movie.releaseDate),
      },
      include: { genre: true },
    });
  }

  async updateMovie(id: string, movie: UpdateMovieBody) {
    const existingMovie = await this.prisma.movie.findUnique({
      where: { id },
    });

    if (!existingMovie) {
      throw new AppError("Movie not found", 404);
    }

    if (movie.genreId) {
      await this.assertGenreExists(movie.genreId);
    }

    return this.prisma.movie.update({
      where: { id },
      data: {
        ...movie,
        ...(movie.releaseDate ? { releaseDate: new Date(movie.releaseDate) } : {}),
      },
      include: { genre: true },
    });
  }

  async deleteMovie(id: string) {
    const existingMovie = await this.prisma.movie.findUnique({
      where: { id },
    });

    if (!existingMovie) {
      throw new AppError("Movie not found", 404);
    }

    return this.prisma.movie.delete({
      where: { id },
    });
  }

  private async assertGenreExists(genreId: string) {
    const genre = await this.prisma.genre.findUnique({
      where: { id: genreId },
    });

    if (!genre) {
      throw new AppError("Genre not found", 404);
    }
  }
}
