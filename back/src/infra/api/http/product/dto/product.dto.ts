import { Transform, Type } from "class-transformer";
import {
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsDate,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  ValidateNested
} from "class-validator";

export enum PriceType {
  REGULAR = 'regular',
  PROMOTIONAL = 'promotional',
}

export enum ProductSection {
  FAVORITES = 'favorites',
  TRENDING = 'trending',
  OFFER = 'offer',
  RECENTS = 'recents',
}

export class FindProductsHome {
  @IsOptional()
  @Transform(({ value }) => 
    typeof value === 'string' ? value.split(',') : value
  )
  @IsArray()
  @IsEnum(ProductSection, { each: true })
  sections?: ProductSection[];
}

export class GetProduct {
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

export class CreateProduct {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  description: string;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique((price: CreatePrice) => price.type)
  @ValidateNested({ each: true })
  @Type(() => CreatePrice)
  prices: CreatePrice[];

  @IsArray()
  @IsInt({ each: true })
  categories: number[];
}

export class CreatePrice {
  @IsEnum(PriceType)
  type: PriceType;

  @IsNumber()
  @IsPositive()
  value: number;
}