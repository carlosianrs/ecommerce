import { BadRequestException, Controller, Get, Param, Query, UseGuards } from "@nestjs/common";
import { UserService } from "./user.service";
import { GetUser } from "./dto/user.dto";
import { AtGuard } from "src/common/guards/at.guard";

UseGuards(AtGuard)
@Controller('users')
export class UserController {
  constructor (
    private readonly userService: UserService
  ) {}

  @Get()
  async getUsers(@Query() params: GetUser) {
    return await this.userService.getUsers(params);
  }

  @Get('/:id_user')
  async getUser(@Param('id_user') id_user: number) {
    if (!id_user) throw new BadRequestException('Deve ser informado o identificador do usuário');
    if (isNaN(Number(id_user))) throw new BadRequestException('O identificador deve ser um número');

    return await this.userService.getUser(id_user);
  }
}