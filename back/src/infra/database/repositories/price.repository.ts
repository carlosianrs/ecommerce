import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database.service";
import { Prisma } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/client";
import { PriceCreate, PriceUpdate } from "../types/price.type";

@Injectable()
export class PriceRepository {
  constructor (
    private readonly prismaService: PrismaService
  ) {}

  async findById(id_price: number) {
    return await this.prismaService.price.findUnique({
      where: { id_price },
      include: {
        Product: true
      }
    })
  }

  // async findMany({ page = 0, limit = 10, search, ...params }: GetPrice) {
  //   if (params) {
  //     Object.keys(params).forEach((key: string) => {
  //       if (params[key] instanceof Date) {
  //         params[key] = { gte: params[key] }
  //       }
  //     })
  //   }

  //   const query: Prisma.PriceFindManyArgs<DefaultArgs> = {
  //     where: search ? { name: { contains: search }} : params,
  //     skip: page * limit,
  //     take: limit,
  //     orderBy: {
  //       updated_at: 'asc'
  //     }
  //   }

  //   const count = await this.prismaService.price.count({ where: query.where });
  //   const prices = await this.prismaService.price.findMany(query);

  //   return {
  //     data: prices,
  //     meta: {
  //       results: prices.length,
  //       total_results: count,
  //       page: (page + 1),
  //       total_page: Math.ceil(count / limit)
  //     }
  //   }
  // }

  async findByProduct(product_id: number) {
    return await this.prismaService.price.findMany({
      where: { product_id, active: true }
    })
  }

  async updateByProduct(id_price: number, product_id: number, params: PriceUpdate) {
    return await this.prismaService.price.update({
      where: { id_price, product_id, type: params.type },
      data: params
    })
  }

  async update(id_price: number, params: PriceUpdate) {
    return await this.prismaService.price.update({
      where: { id_price },
      data: params
    })
  }

  async create(params: PriceCreate) {
    return await this.prismaService.price.create({
      data: params,
    })
  }
}