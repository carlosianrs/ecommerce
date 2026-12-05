import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database.service";
import { Prisma } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/client";
import { GetFavorite } from "src/infra/api/http/favorite/dto/favorite.dto";
import { FavoriteCreate } from "../types/favorite.type";

@Injectable()
export class FavoriteRepository {
  constructor (
    private readonly prismaService: PrismaService
  ) {}

  async findById(product_id: number, user_id: number) {
    return await this.prismaService.favorite.findUnique({
      where: { user_id_product_id: { product_id, user_id } },
      include: {
        Product: true
      }
    })
  }

  async findMany({ page = 0, limit = 10, ...params }: GetFavorite, user_id: number) {
    if (params) {
      Object.keys(params).forEach((key: string) => {
        if (params[key] instanceof Date) {
          params[key] = { gte: params[key] }
        }
      })
    }

    const query: Prisma.FavoriteFindManyArgs<DefaultArgs> = {
      where: { user_id },
      skip: page * limit,
      take: limit,
      orderBy: {
        created_at: 'desc'
      }
    }

    const count = await this.prismaService.favorite.count({ where: query.where });
    const favorites = await this.prismaService.favorite.findMany(query);

    return {
      data: favorites,
      meta: {
        results: favorites.length,
        total_results: count,
        page: (page + 1),
        total_page: Math.ceil(count / limit)
      }
    }
  }

  async create(params: FavoriteCreate) {
    return await this.prismaService.$transaction(
      params.products.map(p => 
        this.prismaService.favorite.upsert({
          where: {
            user_id_product_id: {
              product_id: p,
              user_id: params.user_id,
            }
          },
          create: { user_id: params.user_id, product_id: p },
          update: {},
        })
      )
    )
  }

  async delete(params: FavoriteCreate) {
    return await this.prismaService.favorite.deleteMany({
      where: {
        user_id: params.user_id,
        product_id: {
          in: params.products
        }
      }
    })
  }
}