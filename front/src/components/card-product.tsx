import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "./ui/button";
import { Heart } from "lucide-react";
import { PriceType } from "./card-product-horizontal";
import { useAuth } from "@/contexts/auth-context";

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
  isFavorite?: boolean,
  toggleFavorite?: (id: number) => void;
  onClick: () => void;
}

export function CardProduct({ product, isFavorite, toggleFavorite, onClick }: CardProductProps) {
  const { requireAuth } = useAuth();

  const priceRegular = product.Prices.find(p => p.type == PriceType.REGULAR)?.value || 0
  const pricePromotional = product.Prices.find(p => p.type == PriceType.PROMOTIONAL)?.value
  
  const discount = pricePromotional && priceRegular > pricePromotional ? ((priceRegular - pricePromotional) / priceRegular) * 100 : 0

  return (
    <Card
      key={product.id_product}
      className="cursor-pointer w-40 min-w-40 gap-0 overflow-hidden rounded-md border-gray-200 p-0 transition-shadow hover:shadow-md sm:w-52 sm:min-w-52"
      onClick={onClick}
    >
      <div className="relative m-1 h-28 overflow-hidden rounded-md">
        <Image
          src={'/image2.jpg'}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 145px, 170px"
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute right-0 top-0 rounded-bl-md bg-secondary px-1.5 py-1 text-[9px] font-bold text-white">
            {Number(discount.toFixed(2))}%
          </span>
        )}
    </div>

    <CardContent className="flex flex-1 flex-col px-2 pb-2">
      <h3 className="truncate text-xs font-semibold text-gray-800">
        {product.name}
      </h3>
      <p className="truncate text-[9px] text-gray-500"></p>
      <div className="mt-auto flex items-end justify-between pt-2">
        <div>
          {discount > 0 && (<p className="text-[12px] text-gray-400 line-through">
            R${priceRegular.toFixed(2).replace(".", ",")}
          </p>)}
          <p className="text-sm font-bold text-secondary">
            R${(pricePromotional || priceRegular)!.toFixed(2).replace(".", ",")}
          </p>
        </div>
        {isFavorite === true || isFavorite === false && (
          <Button
            onClick={(e) => {
              e.stopPropagation();
              requireAuth(() => toggleFavorite && toggleFavorite(product.id_product))
            }}
            aria-label="Adicionar aos favoritos"
            className="size-7 rounded-sm bg-secondary p-0 text-white"
          >
            <Heart size={15} fill={isFavorite ? "white" : "none"} />
          </Button>
        )}
      </div>
    </CardContent>
    </Card>
  )
}