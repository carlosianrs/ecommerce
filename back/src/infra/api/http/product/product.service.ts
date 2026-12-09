import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CreatePrice, CreateProduct, FindProductsHome, GetProduct, PriceType, ProductSection } from "./dto/product.dto";
import { ProductRepository } from "src/infra/database/repositories/product.repository";
import { PriceRepository } from "src/infra/database/repositories/price.repository";

@Injectable()
export class ProductService {
  constructor (
    private readonly productRepository: ProductRepository,
    private readonly priceRepository: PriceRepository,
  ) {}

  async findMany(params: GetProduct, id_user: number) {
    return await this.productRepository.findMany(params, id_user);
  }

  async findHome(params: FindProductsHome, id_user?: number) {
    const sections: ProductSection[] = params.sections ?? Object.values(ProductSection);

    const queries = {
      [ProductSection.FAVORITES]: () =>
        id_user
        ? this.productRepository.findProducts({
          where: {
            Favorite: {
              some: {
                user_id: id_user
              }
            }
          },
          take: 10,
          orderBy: { updated_at: 'desc' }
        }, id_user) : Promise.resolve([]),

      [ProductSection.RECENTS]: () =>
        this.productRepository.findProducts({
          orderBy: { created_at: 'desc' },
          take: 10
        }, id_user),
      
      [ProductSection.TRENDING]: () =>
        this.productRepository.findProducts({
          where: {
            Favorite: { some: {} }
          },
          orderBy: {
            Favorite: { _count: 'desc' }
          },
          take: 10
        }, id_user),
      
      [ProductSection.OFFER]: () =>
        this.productRepository.findProducts({
          where: {
            Prices: {
              some: {
                active: true,
                type: PriceType.PROMOTIONAL
              }
            }
          },
          take: 10,
          orderBy: { updated_at: 'desc' }
        }, id_user)
    }

    const results = await Promise.all(
      [...new Set(sections)].map(async section => [
        section,
        await queries[section](),
      ])
    )

    return {
      favorites: [],
      recents: [],
      trending: [],
      offer: [],
      ...Object.fromEntries(results),
    }
  }

  async findUnique(id_category: number) {
    return await this.productRepository.findById(id_category);
  }

  async create(params: CreateProduct, id_user: number) {
    const isExistsProduct = await this.productRepository.findByName(params.name);
    if (isExistsProduct) throw new BadRequestException(`Já existe produto com nome: ${params.name}`);
    
    const { priceRegular, pricePromotional } = await this.validatePrices(params.prices);

    const product = await this.productRepository.create({ ...params, user_created_id: id_user, });
    
    await this.priceRepository.create({
      type: PriceType.REGULAR,
      active: true,
      value: priceRegular,
      product_id: product.id_product,
      user_created_id: id_user
    })

    await this.priceRepository.create({
      type: PriceType.PROMOTIONAL,
      active: true,
      value: pricePromotional,
      product_id: product.id_product,
      user_created_id: id_user
    })

    return product;
  }

  async update(id_product: number, params: CreateProduct, id_user: number) {
    const product = await this.productRepository.findById(id_product);
    if (!product) throw new NotFoundException('Produto não encontrado para atualização');
    
    await this.validatePrices(params.prices);

    if (product.name !== params.name) {
      const isExistsProduct = await this.productRepository.findByName(params.name);
      if (isExistsProduct) throw new BadRequestException(`Já existe produto com nome: ${params.name}`);
    }

    await this.syncPrices(id_product, params.prices, id_user);

    return await this.productRepository.update(id_product, { ...params, user_updated_id: id_user })
  }

  private async validatePrices(prices: CreatePrice[]) {
    const regular = prices.find(price => price.type === PriceType.REGULAR);
    const promotional = prices.find(price => price.type === PriceType.PROMOTIONAL);

    if (!regular) throw new BadRequestException('O produto deve possuir um preço regular ativo');
    if (promotional && promotional.value >= regular.value)
      throw new BadRequestException('O preço promocional deve ser menor que o preço regular');

    return { priceRegular: regular.value, pricePromotional: promotional.value }
  }

  private async syncPrices(product_id: number, prices: CreatePrice[], id_user: number,) {
    const currentPrices = await this.priceRepository.findByProduct(product_id);

    for (const current of currentPrices) {
      const incoming = prices.find(price => price.type === current.type);

      if (!incoming || incoming.value !== current.value) {
        await this.priceRepository.update(current.id_price, {
          type: current.type,
          active: false,
          user_updated_id: id_user,
        });
      }
    }

    for (const price of prices) {
      const exists = currentPrices.some( current => (
        current.type === price.type && current.value === price.value
      ));

      if (!exists) {
        await this.priceRepository.create({
          type: price.type,
          value: price.value,
          active: true,
          product_id,
          user_created_id: id_user,
        });
      }
    }
  }
}