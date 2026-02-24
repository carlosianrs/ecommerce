import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database.service";
import { UserCreate, UserUpdate } from "../types/user.type";
import { GetUser } from "src/infra/api/http/user/dto/user.dto";
import { Prisma } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/client";

@Injectable()
export class UserRepository {
  constructor (
    private readonly prismaService: PrismaService
  ) {}

  async findById(id_user: number) {
    return await this.prismaService.user.findUnique({
      where: { id_user }
    })
  }

  async findMany({ page = 0, limit = 10, search, ...params }: GetUser) {
    if (params) {
      Object.keys(params).forEach((key: string) => {
        if (params[key] instanceof Date) {
          params[key] = { gte: params[key] }
        }
      })
    }

    const query: Prisma.UserFindManyArgs<DefaultArgs> = {
      where: search ? {
        OR: [
          { username: { contains: search }},
          { email: { contains: search }},
        ]
      } : params,
      skip: page * limit,
      take: limit,
      orderBy: {
        updated_at: 'asc'
      }
    }

    const count = await this.prismaService.user.count({ where: query.where });
    const users = await this.prismaService.user.findMany(query);

    return {
      data: users,
      meta: {
        results: users.length,
        total_results: count,
        page: (page + 1),
        total_page: Math.ceil(count / limit)
      }
    }
  }

  async findByEmail(email: string ) {
    return await this.prismaService.user.findUnique({
      where: { email },
      select: {
        id_user: true,
        email: true,
        username: true,
        name: true,
        date_birth: true,
        refresh_token: true,
        password: true,
        Role: {
          select: {
            id_role: true,
            name: true,
            Permissions: {
              select: {
                id_permission: true,
                name: true,
                create: true,
                read: true,
                update: true,
                delete: true,
              }
            }
          }
        }
      }
    })
  }

  async update(email: string, params: UserUpdate) {
    return await this.prismaService.user.update({
      where: { email },
      data: params
    })
  }

  async create(user: UserCreate) {
    return await this.prismaService.user.create({
      data: user
    })
  }
}