import { Type,Static } from '@sinclair/typebox'

export const CreateGenreSchema = Type.Object({
    name: Type.String({ maxLength: 255 }),
    createdAt: Type.Optional(Type.String()),
    updatedAt: Type.Optional(Type.String()),
})

export type CreateGenreBody = Static<typeof CreateGenreSchema>