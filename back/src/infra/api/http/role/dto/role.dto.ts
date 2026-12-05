import { Transform } from "class-transformer";
import { IsArray, IsDate, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from "class-validator";

export class GetRole {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsDate()
  created_at?: string;

  @IsOptional()
  @IsDate()
  updated_at?: string;

  @IsOptional()
  @Transform(({ value }) => Number(value) || null)
  @IsNumber()
  page?: number;

  @IsOptional()
  @Transform(({ value }) => Number(value) || null)
  @IsNumber()
  limit?: number;
}

export class CreateRole {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsArray()
  @ValidateNested({ each: true })
  permissions: CreatePermission[];
}

class CreatePermission {
  name: string;
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
  access_id: number;
  role_id: number;
}