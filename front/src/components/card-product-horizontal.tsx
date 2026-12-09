import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "./ui/button";
import { Heart } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { Dispatch, SetStateAction } from "react";

export enum PriceType {
  REGULAR = 'regular',
  PROMOTIONAL = 'promotional',
}

export type CardProductProps = {
  product: {
    id_product: number,
    name: string,
    description: string,
    user_created_id: number,
    user_updated_id: Date | null,
    created_at: Date,
    updated_at: Date | null,
    Prices: {
      id_price: number,
      type: string,
      value: number,
    }[],
  };
  isFavorite: boolean,
  toggleFavorite: (id: number) => void;
  onClick: () => void;
}

export function CardProductHorizontal({ product, isFavorite, toggleFavorite, onClick }: CardProductProps) {
  const { requireAuth } = useAuth();

  const priceRegular = Number((product.Prices.find(p => p.type == PriceType.REGULAR)?.value)?.toFixed(2)) || 0
  const pricePromotional = Number((product.Prices.find(p => p.type == PriceType.PROMOTIONAL)?.value)?.toFixed(2))
  
  const discount = pricePromotional && priceRegular > pricePromotional
    ? Number((((priceRegular - pricePromotional) / priceRegular) * 100).toFixed(2))
    : 0

  return (
    <Card
      key={product.id_product}
      className="cursor-pointer w-60 min-w-60 gap-0 overflow-hidden rounded-md border-gray-200 p-0 transition-shadow hover:shadow-md sm:w-72 sm:min-w-72"
      onClick={onClick}
    >
      <CardContent className="grid grid-cols-2 gap-2 p-2">
        <div className="flex min-w-0 flex-col">
          <h3 className="line-clamp-2 text-sm text-center font-semibold text-gray-800">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-[10px] text-gray-500">{product.description}</p>
          <div className="flex flex-col items-center gap-1 pt-2 text-center">
            <div>
              {discount > 0 && (<p className="text-[12px] text-gray-400 line-through">
                R${priceRegular.toFixed(2).replace(".", ",")}
              </p>)}
              <p className="text-sm font-bold text-secondary">
                R${(pricePromotional || priceRegular).toFixed(2).replace(".", ",")}
              </p>
            </div>
          </div>
          <div className="mt-auto flex flex-row justify-between gap-2 w-full">
            <Button
              type="button"
              className="bg-secondary px-4 py-2"
            >
              Comprar
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                requireAuth(() => toggleFavorite(product.id_product))
              }}
              aria-label="Adicionar aos favoritos"
              className="size-9 rounded-sm bg-secondary p-0 text-white"
            >
              <Heart size={15} fill={isFavorite ? "white" : "none"} />
            </Button>
          </div>
        </div>
        <div className="relative h-32 overflow-hidden rounded-md">
          <Image
            src={'/image2.jpg'}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 112px, 136px"
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
          {discount > 0 && (
            <span className="absolute right-0 top-0 rounded-bl-md bg-secondary px-1.5 py-1 text-[9px] font-bold text-white">
              {Number(discount.toFixed(2))}%
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}