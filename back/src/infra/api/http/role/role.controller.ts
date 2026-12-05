import { Body, Controller, Get, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { RoleService } from "./role.service";
import { CreateRole, GetRole } from "./dto/role.dto";
import { GetCurrentUser } from "src/common/decorators/getUser.decorator";
import { AtGuard } from "src/common/guards/at.guard";

UseGuards(AtGuard)
@Controller('role')
export class RoleController {
  constructor (
    private readonly roleService: RoleService,
  ) {}

  @Get()
  async findMany(@Query() params: GetRole) {
    return await this.roleService.findMany(params);
  }

  @Get('/:id_role')
  async findUnique(@Param('id_role') id_role: number) {
    return await this.roleService.findUnique(id_role);
  }

  @Post()
  async create(@Body() params: CreateRole, @GetCurrentUser('id_user') id_user: number) {
    return await this.roleService.create(params, id_user)
  }

  @Put('/:id_role')
  async update(@Body('id_role') id_role: number, params: CreateRole, @GetCurrentUser('id_user') id_user: number) {
    return await this.roleService.update(id_role, params, id_user)
  }
}