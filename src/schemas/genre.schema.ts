import { Type, Static } from "@sinclair/typebox";

const DateTime = Type.Unsafe<Date>({ type: "string", format: "date-time" });

export const CreateGenreSchema = Type.Object({
  name: Type.String({ maxLength: 255 }),
});

export const UpdateGenreSchema = Type.Object({
  name: Type.Optional(Type.String({ maxLength: 255 })),
});

export const GenreSchema = Type.Object({
  id: Type.String({ format: "uuid" }),
  name: Type.String({ maxLength: 255 }),
  createdAt: DateTime,
  updatedAt: DateTime,
});

export type Genre = Static<typeof GenreSchema>;

export type UpdateGenreBody = Static<typeof UpdateGenreSchema>;

export type CreateGenreBody = Static<typeof CreateGenreSchema>;
