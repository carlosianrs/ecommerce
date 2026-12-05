import { Injectable } from "@nestjs/common";
import { CreateFavorite, GetFavorite } from "./dto/favorite.dto";
import { FavoriteRepository } from "src/infra/database/repositories/favorite.repository";

@Injectable()
export class FavoriteService {
  constructor (
    private readonly favoriteRepository: FavoriteRepository,
  ) {}

  async findMany(params: GetFavorite, user_id: number) {
    return await this.favoriteRepository.findMany(params, user_id);
  }

  async findUnique(id_category: number, user_id: number) {
    return await this.favoriteRepository.findById(id_category, user_id);
  }

  async create(params: CreateFavorite, user_id: number) {
    return await this.favoriteRepository.create({ products: params.products_id, user_id: user_id });
  }

  async delete(params: CreateFavorite, user_id: number) {
    return await this.favoriteRepository.delete({ products: params.products_id, user_id: user_id });
  }
}