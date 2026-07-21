import { PrismaClient } from "../generated/prisma/client";
import { CreateMovieBody, UpdateMovieBody } from "../schemas/movie.schema";
import { AppError } from "../lib/errors";

export class MovieService {
  constructor(private readonly prisma: PrismaClient) {}

  async getMovies() {
    return this.prisma.movie.findMany({
      include: { genre: true },
      orderBy: { releaseDate: "desc" },
    });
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
