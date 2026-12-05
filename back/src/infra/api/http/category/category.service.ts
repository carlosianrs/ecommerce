import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CategoryRepository } from "src/infra/database/repositories/category.repository";
import { CreateCategory, GetCategory } from "./dto/category.dto";

@Injectable()
export class CategoryService {
  constructor (
    private readonly categoryRepository: CategoryRepository
  ) {}

  async findMany(params: GetCategory) {
    return await this.categoryRepository.findMany(params);
  }

  async findUnique(id_category: number) {
    return await this.categoryRepository.findById(id_category);
  }

  async create(params: CreateCategory, id_user: number) {
    const isExistsCategory = await this.categoryRepository.findByName(params.name);
    if (isExistsCategory) throw new BadRequestException(`Já existe categoria com nome: ${params.name}`);

    if (params.category_parent_id) {
      const isExistsParentCategory = await this.categoryRepository.findById(params.category_parent_id);
      if (!isExistsParentCategory) throw new BadRequestException('Categoria Principal não encontrada');
    }

    return await this.categoryRepository.create({ ...params, user_created_id: id_user });
  }

  async update(id_category: number, params: CreateCategory, id_user: number) {
    const category = await this.categoryRepository.findById(id_category);
    if (!category) throw new NotFoundException('Categoria não encontrada para atualização')

    if (category.name !== params.name) {
      const isExistsCategory = await this.categoryRepository.findByName(params.name);
      if (isExistsCategory) throw new BadRequestException(`Já existe categoria com nome: ${params.name}`);
    }

    if (params.category_parent_id) {
      const isExistsParentCategory = await this.categoryRepository.findById(params.category_parent_id);
      if (!isExistsParentCategory) throw new BadRequestException('Categoria Principal não encontrada');
    }

    return await this.categoryRepository.update(id_category, { ...params, user_updated_id: id_user });
  }
}