import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { CreateFavorite, GetFavorite } from "./dto/favorite.dto";
import { AtGuard } from "src/common/guards/at.guard";
import { GetCurrentUser } from "src/common/decorators/getUser.decorator";
import { FavoriteService } from "./favorite.service";

@UseGuards(AtGuard)
@Controller('favorite')
export class FavoriteController {
  constructor (
    private readonly favoriteService: FavoriteService,
  ) {}

  @Get()
  async findMany(@Query() params: GetFavorite, @GetCurrentUser('id_user') id_user: number) {
    return await this.favoriteService.findMany(params, id_user);
  }

  @Get('/:product_id')
  async findUnique(@Param('product_id') id_product: number, @GetCurrentUser('id_user') id_user: number) {
    if (!id_product) throw new BadRequestException('Deve ser informado o identificador do produto');
    if (isNaN(Number(id_product))) throw new BadRequestException('O identificador deve ser um número');

    return await this.favoriteService.findUnique(id_product, id_user);
  }

  @Post()
  async create(@Body() params: CreateFavorite, @GetCurrentUser('id_user') id_user: number) {
    return await this.favoriteService.create(params, id_user);
  }

  @Delete()
  async update(@Body() params: CreateFavorite, @GetCurrentUser('id_user') id_user: number) {
    return await this.favoriteService.delete(params, id_user);
  }
}