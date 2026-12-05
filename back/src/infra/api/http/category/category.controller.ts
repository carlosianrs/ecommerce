import { BadRequestException, Body, Controller, Get, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { CategoryService } from "./category.service";
import { CreateCategory, GetCategory } from "./dto/category.dto";
import { AtGuard } from "src/common/guards/at.guard";
import { GetCurrentUser } from "src/common/decorators/getUser.decorator";

@Controller('category')
export class CategoryController {
  constructor (
    private readonly categoryService: CategoryService,
  ) {}

  @Get()
  async findMany(@Query() params: GetCategory) {
    return await this.categoryService.findMany(params);
  }

  @Get('/:id_category')
  async findUnique(@Param('id_category') id_category: number) {
    if (!id_category) throw new BadRequestException('Deve ser informado o identificador da categoria');
    if (isNaN(Number(id_category))) throw new BadRequestException('O identificador deve ser um número');

    return await this.categoryService.findUnique(id_category);
  }

  @UseGuards(AtGuard)
  @Post()
  async create(@Body() params: CreateCategory, @GetCurrentUser('id_user') id_user: number) {
    return await this.categoryService.create(params, id_user);
  }

  @UseGuards(AtGuard)
  @Put('/:id_category')
  async update(@Param('id_category') id_category: number, @Body() params: CreateCategory, @GetCurrentUser('id_user') id_user: number) {
    return await this.categoryService.update(id_category, params, id_user);
  }
}