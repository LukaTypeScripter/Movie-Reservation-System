import { Type, Static } from "@sinclair/typebox";
import { DateTime } from "./common.schema";
import { GenreSchema } from "./genre.schema";

export const CreateMovieSchema = Type.Object({
  title: Type.String({ maxLength: 255 }),
  description: Type.Optional(Type.String({ maxLength: 255 })),
  durationMin: Type.Integer({ minimum: 1 }),
  genreId: Type.String({ format: "uuid" }),
  releaseDate: Type.String({ format: "date-time" }),
});

export const UpdateMovieSchema = Type.Partial(CreateMovieSchema);

export const MovieSchema = Type.Object({
  id: Type.String({ format: "uuid" }),
  title: Type.String({ maxLength: 255 }),
  description: Type.Union([Type.String(), Type.Null()]),
  durationMin: Type.Integer(),
  genreId: Type.String({ format: "uuid" }),
  releaseDate: DateTime,
  createdAt: DateTime,
  updatedAt: DateTime,
  genre: GenreSchema,
});

export const MovieListSchema = Type.Array(MovieSchema);

export type Movie = Static<typeof MovieSchema>;

export type CreateMovieBody = Static<typeof CreateMovieSchema>;

export type UpdateMovieBody = Static<typeof UpdateMovieSchema>;
