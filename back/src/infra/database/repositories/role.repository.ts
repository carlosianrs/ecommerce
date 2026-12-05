import { BadRequestException, Injectable } from "@nestjs/common";
import { PrismaService } from "../database.service";
import { Prisma } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/client";
import { GetRole } from "src/infra/api/http/role/dto/role.dto";
import { RoleCreate, RoleUpdate } from "../types/role.type";

@Injectable()
export class RoleRepository {
  constructor (
    private readonly prismaService: PrismaService
  ) {}

  async findById(id_role: number) {
    return await this.prismaService.role.findUnique({
      where: { id_role },
      include: {
        Permissions: true
      }
    })
  }

  async findMany({ page = 0, limit = 10, search, ...params }: GetRole) {
    if (params) {
      Object.keys(params).forEach((key: string) => {
        if (params[key] instanceof Date) {
          params[key] = { gte: params[key] }
        }
      })
    }

    const query: Prisma.RoleFindManyArgs<DefaultArgs> = {
      where: search ? { name: { contains: search }} : params,
      skip: page * limit,
      take: limit,
      orderBy: {
        updated_at: 'asc'
      }
    }

    const count = await this.prismaService.role.count({ where: query.where });
    const roles = await this.prismaService.role.findMany(query);

    return {
      data: roles,
      meta: {
        results: roles.length,
        total_results: count,
        page: (page + 1),
        total_page: Math.ceil(count / limit)
      }
    }
  }

  async findByName(name: string) {
    return await this.prismaService.role.findFirst({
      where: { name }
    })
  }

  async update(id_role: number, params: RoleUpdate) {
    return await this.prismaService.$transaction(async (tx) => {
      const uniquePermissions = [
        ...new Map(
          params.permissions.map((p) => [
            p.name,
            {
              name: p.name,
              create: p.create,
              read: p.read,
              update: p.update,
              delete: p.delete,
              user_created_id: params.user_updated_id,
            }
          ]),
        ).values(),
      ];

      return tx.role.update({
        where: { id_role },
        data: {
          name: params.name,
          user_updated_id: params.user_updated_id,
          Permissions: {
            createMany: {
              data: uniquePermissions.map((permission) => permission),
            },
          },
        },
        include: {
          Permissions: true,
        },
      });
    });
  }

  async create(params: RoleCreate) {
    return await this.prismaService.$transaction(async (tx) => {
      const uniquePermissions = [
        ...new Map(
          params.permissions.map((p) => [
            p.name,
            {
              name: p.name,
              create: p.create,
              read: p.read,
              update: p.update,
              delete: p.delete,
              user_created_id: params.user_created_id,
            }
          ]),
        ).values(),
      ];

      return tx.role.create({
        data: {
          name: params.name,
          user_updated_id: params.user_created_id,
          Permissions: {
            createMany: {
              data: uniquePermissions.map((permission) => permission),
            },
          },
        },
        include: {
          Permissions: true,
        },
      });
    });
  }
}
