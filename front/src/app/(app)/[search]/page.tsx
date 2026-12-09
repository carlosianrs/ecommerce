"use client";

import { useCallback, useEffect } from "react";
import { fetcher, ParamsRequest } from "@/http/api/session";
import useSWRInfinite from "swr/infinite";
import { CardProduct } from "@/components/card-product";
import { Product } from "../(homepage)/lib/session";
import { Loader2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const { search } = useParams<{ search: string }>();

  const getParams = useCallback((pgIndx: number, previousPageData: ParamsRequest<Product[]> | null) => {
    if (previousPageData) {
      const meta = previousPageData.meta;
      if (!meta || meta.page >= meta.total_page) return null;
    }

    const params = new URLSearchParams({ page: String(pgIndx), search: search });
    
    return `/product?${params.toString()}`;
  }, [search]);

  const {
    data: products, isLoading, isValidating, size, setSize, mutate, error
  } = useSWRInfinite<ParamsRequest<Product[]>>(getParams, fetcher, {
    revalidateOnFocus: true, persistSize: false
  });

  useEffect(() => {
    function handleScroll() {
      const meta = products?.at(-1)?.meta;

      if (!meta || meta.page >= meta.total_page || isValidating || error || size > products!.length) {
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setSize((prev: number) => prev + 1);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [products, isValidating, error, size, setSize]);

  return (
    <div className="min-h-screen flex px-4 flex-col gap-5">
      <div className="flex flex-col">
        <span>Busca: <span className="font-bold">{search}</span></span>
        <span className="text-sm">{products ? products[0].meta?.total_results : 0} produto(s) encontrado(s)...</span>
      </div>

      <div
        className={`relative grid gap-3 ${
          isLoading || products?.[0]?.data?.length
            ? "grid-cols-1 lg:grid-cols-2 xl:grid-cols-3"
            : "grid-cols-1"
        }`}
      >
        {isLoading ? (
          <span>Carregando</span>
        ) : error ? (
          <div className="text-sm text-zinc-400 text-center">
            <p>
              {error?.data?.message ||
                "Falha ao buscar produtos"}
            </p>
          </div>
        ) : products?.[0]?.data?.length ? (
          products.map(({ data }) => (
            data.map((product: Product) => (
              <CardProduct
                key={product.id_product}
                product={product}
                onClick={() => router.push(`/product/${product.id_product}`)}
              />
            ))
          ))
        ) : (
          <div className="text-sm text-zinc-400 text-center">
            <p>Nenhum produto encontrado</p>
          </div>
        )}
      </div>

      {!isLoading && isValidating && (
        <div className="flex justify-center py-4">
          <Loader2 className="size-6 animate-spin text-primary" />
        </div>
      )}
    </div>
  );
}