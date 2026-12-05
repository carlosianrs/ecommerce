import { Transform } from "class-transformer";
import { IsDate, IsNumber, IsOptional, IsString } from "class-validator";

export class GetUser {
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