import { Transform } from "class-transformer";
import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class GetCategory {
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

export class CreateCategory {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsNumber()
  category_parent_id?: number;
}