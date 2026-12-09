"use client";

import { useEffect, useRef, useState } from "react";
import { CarouselMain } from "./components/carousel-main";
import { BannerImage } from "./components/banner-image";
import { createFavorites, deleteFavorites, getProductsHome, ProductHome } from "./lib/session";
import { toast } from "sonner";
import { getTokenAuthenticated } from "@/app/lib/session";
import { CarouselProducts } from "@/components/carousel-products";
import { useCategory } from "@/contexts/category-context";
import { CategoriesCyrcle } from "./components/categories-cyrcle";

export default function Home() {
  const [products, setProducts] = useState<ProductHome>({ favorites: [], recents: [], trending: [], offer: [] });
  const [favorites, setFavorites] = useState<number[]>([]);
  const [savedFavorites, setSavedFavorites] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const categories = useCategory();
  const isSyncing = useRef(false);

  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
    setIsLoaded(true);
  }

  useEffect(() => {
    getProductsHome()
      .then((data) => {
        if (data.success == false) {
          toast.error('Falha ao buscar produto', { description: data?.message })
          return;
        }

        const { favorites, recents, trending, offer } = data;

        const favoriteIds = [
          ...favorites?.map(p => p.id_product),
          ...[...recents, ...trending, ...offer]
            .filter(p => p.Favorite.length > 0)
            .map(p => p.id_product)
        ];

        const uniqueFavorites = [...new Set(favoriteIds)];

        setFavorites(uniqueFavorites);
        setSavedFavorites([...uniqueFavorites]);

        setProducts({ favorites, recents, trending, offer })
      })
      .catch(err => {
        toast.error('Falha ao buscar produtos', { description: err?.message })
      })
  }, [])

  useEffect(() => {
    if (!isLoaded) return;

    const timeout = setTimeout(async () => {
      if (isSyncing.current) return;

      const currentSet = new Set(favorites);
      const savedSet = new Set(savedFavorites);

      const toCreate = favorites.filter(id => !savedSet.has(id));
      const toDelete = savedFavorites.filter(id => !currentSet.has(id));

      if (!toCreate.length && !toDelete.length) return;

      isSyncing.current = true;

      try {
        const isAuthenticated = await getTokenAuthenticated(); 
        if (toCreate.length && isAuthenticated) await createFavorites(toCreate);
        if (toDelete.length && isAuthenticated) await deleteFavorites(toDelete);

        setSavedFavorites([...favorites]);

      } catch (err) {
        toast.error("Falha ao sincronizar favoritos");
      } finally {
        isSyncing.current = false;
      }
    }, 5000);

    return () => clearTimeout(timeout);
  }, [favorites, savedFavorites, isLoaded]);

  return (
    <main className="min-h-screen w-full px-4 py-1 sm:px-6">
      <section className="grid grid-cols-1 md:grid-cols-[2fr_1fr]">
        <CarouselMain />

        <div className="hidden grid-rows-2 gap-1 md:grid">
          <BannerImage url={'/image.jpg'} />
          <BannerImage url={'/image1.jpg'} />
        </div>
      </section>

      {products.trending.length > 0 && (
        <section className="mt-4">
          <div className="mb-4 border-b">
            <h2 className="inline-block border-b-2 border-store pb-2 text-sm font-medium text-gray-800">
              Produtos em{" "}
              <span className="font-bold italic text-secondary">alta</span>
            </h2>
          </div>

          <div className="relative">
            <div className="relative">
              <CarouselProducts
                products={products.trending}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                />
            </div>
          </div>
        </section>
      )}

      {(categories && categories?.length > 0) && (
        <section className="mt-4">
          <div className="mb-4 border-b">
            <h2 className="inline-block border-b-2 border-store pb-2 text-sm font-medium text-gray-800">
              Nossas{" "}
              <span className="font-bold italic text-secondary">categorias</span>
            </h2>
          </div>

          <div className="relative">
            <CategoriesCyrcle categories={categories} />
          </div>
        </section>
      )}

      {products.offer.length > 0 && (
        <section className="mt-4">
          <div className="mb-4 border-b">
            <h2 className="inline-block border-b-2 border-store pb-2 text-sm font-medium text-gray-800">
              Conheça nossas{" "}
              <span className="font-bold italic text-secondary">ofertas</span>
            </h2>
          </div>

          <div className="relative">
            <CarouselProducts
              products={products.offer}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              type="horizontal"
            />
          </div>
        </section>
      )}

      {products.favorites.length > 0 && (
        <section className="mt-4">
          <div className="mb-4 border-b">
            <h2 className="inline-block border-b-2 border-store pb-2 text-sm font-medium text-gray-800">
              Adicionado aos{" "}
              <span className="font-bold italic text-secondary">favoritos</span>
            </h2>
          </div>

          <div className="relative">
            <div className="relative">
              <CarouselProducts
                products={products.favorites}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            </div>
          </div>
        </section>
      )}

      {products.recents.length > 0 && (
        <section className="mt-4">
          <div className="mb-4 border-b">
            <h2 className="inline-block border-b-2 border-store pb-2 text-sm font-medium text-gray-800">
              Conheça os novos{" "}
              <span className="font-bold italic text-secondary">produtos</span>
            </h2>
          </div>

          <div className="relative">
            <div className="relative">
              <CarouselProducts
                products={products.recents}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
