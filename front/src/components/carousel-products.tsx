"use client";

import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CardProduct } from "@/components/card-product";
import { Button } from "@/components/ui/button";
import { Product } from "@/app/(app)/(homepage)/lib/session";
import { CardProductHorizontal } from "./card-product-horizontal";
import { useRouter } from "next/navigation";

type CarouselProductsProps = {
  products: Product[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  type?: string;
}

export function CarouselProducts({ products, favorites, toggleFavorite, type = 'vertical' }: CarouselProductsProps) {
  const productsRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const router = useRouter()

  function scrollProducts(direction: number) {
    productsRef.current?.scrollBy({
      left: direction * 260,
      behavior: "smooth",
    });
  }

  const checkScroll = useCallback(() => {
    const container = productsRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;

    setCanScrollLeft(scrollLeft > 1);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
  }, []);

  useEffect(() => {
    const container = productsRef.current;
    if (!container) return;

    checkScroll();

    const observer = new ResizeObserver(checkScroll);
    observer.observe(container);
    container.addEventListener("scroll", checkScroll);

    return () => {
      observer.disconnect();
      container.removeEventListener("scroll", checkScroll);
    };
  }, [checkScroll, products]);

  return (
    <>
      <div ref={productsRef} className="flex gap-3 overflow-x-auto scroll-smooth pb-2 scrollbar-hide">
        {products.map((product) => {
          const isFavorite = favorites.includes(product.id_product)
          return type == 'vertical'
            ? <CardProduct onClick={() => router.push(`/product/${product.id_product}`)} key={product.id_product} product={product} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />
            : <CardProductHorizontal onClick={() => router.push(`/product/${product.id_product}`)} key={product.id_product} product={product} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />
        })}
      </div>

      {canScrollLeft && (
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-20 items-center justify-start bg-linear-to-r from-white via-white/80 to-transparent pl-2">
          <Button
            type="button"
            onClick={() => scrollProducts(-1)}
            aria-label="Produtos anteriores"
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-store/25 shadow transition hover:scale-110 hover:bg-store text-store hover:text-white"
          >
            <ChevronLeft size={20} strokeWidth={3} />
          </Button>
        </div>
      )}

      {canScrollRight && (
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-20 items-center justify-end bg-linear-to-l from-white via-white/80 to-transparent pr-2">
          <Button
            type="button"
            onClick={() => scrollProducts(1)}
            aria-label="Mais produtos"
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-store/25 shadow transition hover:scale-110 hover:bg-store text-store hover:text-white"
          >
            <ChevronRight size={20} strokeWidth={3} />
          </Button>
        </div>
      )}
    </>
  );
}
