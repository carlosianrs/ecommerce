import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database.service";
import { Prisma } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/client";
import { GetCategory } from "src/infra/api/http/category/dto/category.dto";
import { CategoryCreate, CategoryUpdate } from "../types/category.type";

@Injectable()
export class CategoryRepository {
  constructor (
    private readonly prismaService: PrismaService
  ) {}

  async findById(id_category: number) {
    return await this.prismaService.category.findUnique({
      where: { id_category },
      include: {
        Parent: true,
        Children: true
      }
    })
  }

  async findMany({ page = 0, limit = 10, search, ...params }: GetCategory) {
    if (params) {
      Object.keys(params).forEach((key: string) => {
        if (params[key] instanceof Date) {
          params[key] = { gte: params[key] }
        }
      })
    }

    const query: Prisma.CategoryFindManyArgs<DefaultArgs> = {
      where: search ? { name: { contains: search }} : params,
      skip: page * limit,
      take: limit,
      orderBy: {
        updated_at: 'asc'
      }
    }

    const count = await this.prismaService.category.count({ where: query.where });
    const categories = await this.prismaService.category.findMany(query);

    return {
      data: categories,
      meta: {
        results: categories.length,
        total_results: count,
        page: (page + 1),
        total_page: Math.ceil(count / limit)
      }
    }
  }

  async findByName(name: string) {
    return await this.prismaService.category.findFirst({
      where: { name }
    })
  }

  async update(id_category: number, params: CategoryUpdate) {
    return await this.prismaService.category.update({
      where: { id_category },
      data: params
    })
  }

  async create(params: CategoryCreate) {
    return await this.prismaService.category.create({
      data: params
    })
  }
}