import { Type, TSchema, Static } from "@sinclair/typebox";

export const DateTime = Type.Unsafe<Date>({ type: "string", format: "date-time" });

export const UuidParams = Type.Object({
  id: Type.String({ format: "uuid" }),
});

export const PaginationQuerySchema = Type.Object(
  {
    limit: Type.Optional(Type.Integer({ default: 10, minimum: 1, maximum: 100 })),
    offset: Type.Optional(Type.Integer({ default: 0, minimum: 0 })),
  },
  { $id: "PaginationQuery" },
);

export const paginationResponse = <Type extends TSchema>(item: Type) =>
  Type.Object({
    total: Type.Integer(),
    limit: Type.Integer(),
    offset: Type.Integer(),
    items: Type.Array(item),
  });

export const PaginationQuerySchemaRef = Type.Unsafe<Static<typeof PaginationQuerySchema>>(
  Type.Ref("PaginationQuery"),
);

export type PaginationQuery = Static<typeof PaginationQuerySchema>;
