import { PaginationQuery } from "../schemas";

export interface PageResult<TItem> {
  total: number;
  limit: number;
  offset: number;
  items: TItem[];
}


export interface Delegate<TItem, TWhere> {
  findMany(args: {
    where?: TWhere;
    include?: unknown;
    orderBy?: unknown;
    take?: number;
    skip?: number;
  }): Promise<TItem[]>;
  count(args: { where?: TWhere }): Promise<number>;
}

export abstract class PaginatedService<TItem, TWhere, TFilters extends PaginationQuery> {
  protected abstract get delegate(): Delegate<TItem, TWhere>;

  protected abstract buildWhere(filters: TFilters): TWhere;

  protected include(): unknown {
    return undefined;
  }

  protected orderBy(): unknown {
    return undefined;
  }

  protected async paginate(filters: TFilters): Promise<PageResult<TItem>> {
    const { limit = 10, offset = 0 } = filters;
    const where = this.buildWhere(filters);

    const [items, total] = await Promise.all([
      this.delegate.findMany({
        where,
        include: this.include(),
        orderBy: this.orderBy(),
        take: limit,
        skip: offset,
      }),
      this.delegate.count({ where }),
    ]);

    return { total, limit, offset, items };
  }
}
