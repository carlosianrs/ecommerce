import { Injectable } from "@nestjs/common";
import { UserRepository } from "src/infra/database/repositories/user.repository";
import { GetUser } from "./dto/user.dto";

@Injectable()
export class UserService {
  constructor (
    private readonly userRepository: UserRepository,
  ) {}

  async getUsers(params: GetUser) {
    return await this.userRepository.findMany(params);
  }

  async getUser(id_user: number) {
    return await this.userRepository.findById(id_user);
  }
}