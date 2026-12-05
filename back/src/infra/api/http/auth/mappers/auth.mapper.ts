import { UserCreate } from "src/infra/database/types/user.type";
import { SignUpDto } from "../dto/auth.dto";

export const modelUser = (params: SignUpDto, hashPassword: string): UserCreate => ({
  name: params.name,
  email: params.email,
  username: params.username,
  password: hashPassword,
  date_birth: params.date_birth ? new Date(params.date_birth) : null,
  refresh_token: null,
  role_id: 2,
})