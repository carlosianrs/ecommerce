import { Transform } from "class-transformer";
import { IsArray, IsInt, IsNumber, IsOptional } from "class-validator";

export class GetFavorite {
  @IsOptional()
  @Transform(({ value }) => Number(value) || null)
  @IsNumber()
  limit?: number;

  @IsOptional()
  @Transform(({ value }) => Number(value) || null)
  @IsNumber()
  page?: number;
}

export class CreateFavorite {
  @IsArray()
  @IsInt({ each: true })
  products_id: number[];
}
