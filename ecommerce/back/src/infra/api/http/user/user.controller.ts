import { Controller, Get, Param, Query, UseGuards } from "@nestjs/common";
import { UserService } from "./user.service";
import { GetUser } from "./dto/user.dto";
import { AtGuard } from "src/common/guards/at.guard";

@UseGuards(AtGuard)
@Controller('users')
export class UserController {
  constructor (
    private readonly userService: UserService
  ) {}

  @Get()
  async getUsers(@Query() params: GetUser) {
    return await this.userService.getUsers(params);
  }

  @Get('/id_user')
  async getUser(@Param() params: GetUser) {
    return await this.userService.getUsers(params);
  }
}