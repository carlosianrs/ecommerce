import { BadRequestException, Injectable } from "@nestjs/common";
import { PrismaService } from "../database.service";
import { Prisma } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/client";
import { GetProduct } from "src/infra/api/http/product/dto/product.dto";
import { ProductCreate, ProductUpdate } from "../types/product.type";

@Injectable()
export class ProductRepository {
  constructor (
    private readonly prismaService: PrismaService
  ) {}

  async findById(id_product: number) {
    return await this.prismaService.product.findUnique({
      where: { id_product },
      include: {
        Prices: {
          where: { active: true },
          select: {
            id_price: true,
            type: true,
            value: true,
          },
        },
        Categories: {
          include: { Category: {
            select: {
              id_category: true,
              name: true,
              category_parent_id: true,
            }
          }}
        },
        Favorite: true,
      }
    })
  }

  async findProducts(params: Prisma.ProductFindManyArgs, id_user?: number) {
    return this.prismaService.product.findMany({
      ...params,
      include: {
        Prices: {
          where: { active: true },
          select: {
            id_price: true,
            type: true,
            value: true,
          },
        },
        Favorite: {
          where: id_user
            ? { user_id: id_user }
            : { product_id: { in: [] } },
          select: {
            created_at: true,
          },
        },
      },
    });
  }

  async findMany({ page = 0, limit = 10, search, ...params }: GetProduct, id_user: number) {
    if (params) {
      Object.keys(params).forEach((key: string) => {
        if (params[key] instanceof Date) {
          params[key] = { gte: params[key] }
        }
      })
    }

    const query: Prisma.ProductFindManyArgs<DefaultArgs> = {
      where: search ? { name: { contains: search }} : params,
      include: {
        Prices: {
          where: { active: true },
          select: {
            id_price: true,
            type: true,
            value: true,
          }
        },
        Favorite: {
          where: { user_id: id_user },
          select: {
            created_at: true
          }
        },
      },
      skip: page * limit,
      take: limit,
      orderBy: {
        updated_at: 'asc'
      }
    }

    const count = await this.prismaService.product.count({ where: query.where });
    const products = await this.prismaService.product.findMany(query);

    return {
      data: products,
      meta: {
        results: products.length,
        total_results: count,
        page: (page + 1),
        total_page: Math.ceil(count / limit)
      }
    }
  }

  async findByName(name: string) {
    return await this.prismaService.product.findFirst({
      where: { name }
    })
  }

  async update(id_product: number, params: ProductUpdate) {
    return await this.prismaService.$transaction(async (tx) => {
      const categories = await tx.category.findMany({
        where: { id_category: { in: params.categories } },
        select: { id_category: true },
      });

      if (categories.length !== params.categories.length) {
        throw new BadRequestException('Uma ou mais categorias informadas não existem.');
      }

      const uniqueCategories = [
        ...new Map(categories.map((category) => [category.id_category, category])).values(),
      ];

      return tx.product.update({
        where: { id_product },
        data: {
          name: params.name,
          description: params.description,
          user_created_id: params.user_updated_id,
          Categories: {
            deleteMany: {
              category_id: { notIn: params.categories },
            },
            createMany: {
              data: uniqueCategories.map((category) => ({
                category_id: category.id_category,
              })),
            },
          },
        },
        include: {
          Categories: true,
        },
      });
    });
  }

  async create(params: ProductCreate) {
    return await this.prismaService.$transaction(async (tx) => {
      const categories = await tx.category.findMany({
        where: { id_category: { in: params.categories } },
        select: { id_category: true },
      });

      if (categories.length !== params.categories.length) {
        throw new BadRequestException('Uma ou mais categorias informadas não existem.');
      }

      return tx.product.create({
        data: {
          name: params.name,
          description: params.description,
          user_created_id: params.user_created_id,
          Categories: {
            createMany: {
              data: categories.map((category) => ({
                category_id: category.id_category,
              })),
            },
          },
        },
        include: {
          Categories: true,
        },
      });
    });
  }
}