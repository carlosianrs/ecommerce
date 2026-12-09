import { BadRequestException, Body, Controller, Get, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { ProductService } from "./product.service";
import { CreateProduct, GetProduct, FindProductsHome } from "./dto/product.dto";
import { AtGuard } from "src/common/guards/at.guard";
import { GetCurrentUser } from "src/common/decorators/getUser.decorator";

@Controller('product')
export class ProductController {
  constructor (
    private readonly productService: ProductService,
  ) {}

  @Get()
  async findMany(@Query() params: GetProduct, @GetCurrentUser('id_user') id_user: number) {
    return await this.productService.findMany(params, id_user);
  }

  @Get('/home')
  async findHome(@Query() params: FindProductsHome, @GetCurrentUser('id_user') id_user: number) {
    return await this.productService.findHome(params, id_user);
  }

  @Get('/:id_product')
  async findUnique(@Param('id_product') id_product: number) {
    if (!id_product) throw new BadRequestException('Deve ser informado o identificador do produto');
    if (isNaN(Number(id_product))) throw new BadRequestException('O identificador deve ser um número');

    return await this.productService.findUnique(id_product);
  }

  @UseGuards(AtGuard)
  @Post()
  async create(@Body() params: CreateProduct, @GetCurrentUser('id_user') id_user: number) {
    return await this.productService.create(params, id_user);
  }

  @UseGuards(AtGuard)
  @Put('/:id_product')
  async update(@Param('id_product') id_product: number, @Body() params: CreateProduct, @GetCurrentUser('id_user') id_user: number) {
    return await this.productService.update(id_product, params, id_user);
  }
}