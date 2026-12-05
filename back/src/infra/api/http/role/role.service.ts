import { Injectable } from "@nestjs/common";
import { RoleRepository } from "src/infra/database/repositories/role.repository";
import { CreateRole, GetRole } from "./dto/role.dto";

@Injectable()
export class RoleService {
  constructor (
    private readonly roleRepository: RoleRepository
  ) {}

  async findMany(params: GetRole) {
    return await this.roleRepository.findMany(params);
  }
  
  async findUnique(id_role: number) {
    return await this.roleRepository.findById(id_role);
  }

  async update(id_role: number, params: CreateRole, id_user: number) {
    return await this.roleRepository.update(id_role, { ...params, user_updated_id: id_user });
  }

  async create(params: CreateRole, id_user: number) {
    return await this.roleRepository.create({ ...params, user_created_id: id_user });
  }
}