'use client'

import { useEffect, useMemo, useRef, useState } from "react";
import { getProduct, getProductsHome, ProductHome, ProductUnit } from "./lib/session";
import { toast } from "sonner";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { PriceType } from "@/components/card-product-horizontal";
import { formatCents } from "@/lib/utils";
import { CircleMinus, CirclePlus, Heart, ShoppingCartIcon } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { getTokenAuthenticated } from "@/app/lib/session";
import { createFavorites, deleteFavorites } from "../../(homepage)/lib/session";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { CarouselProducts } from "@/components/carousel-products";
import { useAuth } from "@/contexts/auth-context";
import { Badge } from "@/components/ui/badge";

export enum ProductSection {
  FAVORITES = 'favorites',
  TRENDING = 'trending',
  OFFER = 'offer',
  RECENTS = 'recents',
}

export default function Page() {
  const [selectedImage, setSelectedImage] = useState<number>();
  const [product, setProduct] = useState<ProductUnit>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [quantity, setQuantity] = useState<number>(1);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [savedFavorites, setSavedFavorites] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [cep, setCep] = useState<string>();
  const [products, setProducts] = useState<ProductHome>({ favorites: [], recents: [], trending: [], offer: [] })
  
  const { id } = useParams<{ id: string }>();
  const { requireAuth } = useAuth();

  const isSyncing = useRef(false);

  const categoryMain = useMemo(
    () => product?.Categories.find(c => c.Category.category_parent_id === null) ?? null,
    [product]
  )

  const categoryChildren = useMemo(
    () => product?.Categories.find(c => c.Category.category_parent_id !== null) ?? null,
    [product]
  )

  const prices = useMemo(
    () => {
      const regular = Number((product?.Prices.find(p => p.type == PriceType.REGULAR)?.value)?.toFixed(2)) || 0
      const promotional = Number((product?.Prices.find(p => p.type == PriceType.PROMOTIONAL)?.value)?.toFixed(2))
      return { regular, promotional }
    },
    [product]
  )

  const discount = useMemo(
    () => prices.promotional && prices.regular > prices.promotional
      ? Number((((prices.regular - prices.promotional) / prices.regular) * 100).toFixed(2)) : 0,
    [product]
  )

  console.log('discount', discount)

  function handleCep(value: string) {
    const formatted = value
      .replace(/\D/g, "")
      .slice(0, 8)
      .replace(/^(\d{5})(\d)/, "$1-$2");

    setCep(formatted);
  }

  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
    setIsLoaded(true);
  }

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

  useEffect(() => {
    setIsLoading(true)

    getProduct(Number(id))
      .then((data) => {
        if (data.id_product) {
          setProduct(data)
          if (data.Favorite) {
            toggleFavorite(data.id_product)
          }
        }
      })
      .catch(err => {
        toast.error('Falha ao buscar produto', {
          description: err.message
        })
      })
      .finally(() => {
        setIsLoading(false);
      })
    
    getProductsHome([ProductSection.OFFER, ProductSection.RECENTS])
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
  }, [id])

  if (isLoading) {
    return (<div>carregando</div>)
  }

  if (!product) {
    return (<div>não encontrou</div>)
  }
  
  return (
    <main>
      <section className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[6fr_4fr]">
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <div className="flex shrink-0 gap-3 overflow-x-auto sm:w-32 sm:flex-col">
              {['/image2.jpg', '/image3.jpg'].map((image: string, index: number) => (
                <Button
                  key={index}
                  type="button"
                  variant={'outline'}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Selecionar imagem ${index + 1}`}
                  className={`
                    relative size-32 shrink-0 overflow-hidden
                    rounded-lg border-2 p-1 transition-all
                    ${selectedImage === index
                      ? "border-green-700"
                      : "border-gray-200 hover:border-gray-400"
                    }
                  `}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-md">
                    <Image
                      src={image}
                      alt={`${product.name} - ${index + 1}`}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                </Button>
              ))}
            </div>
            <Card className="min-w-0 flex-1 rounded-lg p-2 shadow-none">
              <div className="relative h-87.5 w-full overflow-hidden rounded-lg sm:h-100 lg:h-125">
                <Image
                  src={"/image3.jpg"}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </Card>
          </div>
          <div className="flex flex-col py-2">    
            <Breadcrumb>
              <BreadcrumbList className="gap-1 text-xs">
                <BreadcrumbItem>
                  <BreadcrumbLink>
                    {categoryMain?.Category.name}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {categoryChildren && (
                  <>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>
                        {categoryChildren?.Category.name}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>

            <h1 className="text-2xl font-semibold mb-2 mt-2">
              {product.name}
            </h1>

            <span className="text-xs text-muted-foreground">
              Ref.: {product.id_product}
            </span>

            <span className="text-xs text-muted-foreground">
              10 vendidos...
            </span>

            <div className="mt-3">
              {discount > 0 && (
                <div className="flex items-center gap-3">
                  <span className="text-base text-muted-foreground line-through">
                    {formatCents(prices.promotional)}
                  </span>

                  <Badge className="bg-store text-white">
                    {discount.toString()}% OFF
                  </Badge>
                </div>
              )}
              <p className="text-3xl font-bold text-store">
                {formatCents((prices.promotional || prices.regular) * 100)}
              </p>
              
              <span className="text-sm">
                Unidade: <span className="font-semibold">UN</span>
              </span>
            </div>
            <div className="mt-3 flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex h-10 items-center justify-between rounded-sm border px-2">
                  <Button
                    type="button"
                    variant={'ghost'}
                    size={'icon'}
                    disabled={(quantity || 0) <= 1}
                    onClick={() => {
                      setQuantity((prev) => Math.max(1, prev - 1)
                    )}}
                    className="size-7 text-gray-500"
                    aria-label="Diminuir quantidade"
                  >
                    <CircleMinus size={17} />
                  </Button>

                  <span className="text-sm font-semibold">
                    {quantity}
                  </span>

                  <Button
                    type="button"
                    variant={'ghost'}
                    size={'icon'}
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="size-7 text-gray-500"
                    aria-label="Aumentar quantidade"
                  >
                    <CirclePlus size={17} />
                  </Button>
                </div>

                <Button className="h-10 rounded-sm bg-store text-white hover:bg-store-secondary">
                  <ShoppingCartIcon size={17} />Adicionar
                </Button>
              </div>
              <div className="flex gap-2">
                <Button className="h-10 flex-1 rounded-sm bg-black text-white hover:bg-neutral-800">
                  Entre em contato para mais detalhes
                </Button>
                <Button
                  size={'icon'}
                  aria-label="favoritar produto"
                  aria-pressed={favorites.includes(product.id_product)}
                  className="size-10 rounded-sm bg-store text-white hover:bg-store-secondary"
                  onClick={() => requireAuth(() => toggleFavorite(product.id_product))}
                >
                  <Heart size={19} fill={favorites.includes(product.id_product) ? "currentColor" : "none"} />
                </Button>
              </div>
              
              <Button className="h-10 rounded-sm bg-store text-white hover:bg-store-secondary">
                Comprar agora
              </Button>
            </div>

            <div className="p-5 mt-3 border border-b-2 rounded-md">
              <span className="text-sm">
                Calcule o seu frete
              </span>
              <div className="flex flex-row gap-2 items-center">
                <Input
                  type="text"
                  inputMode="numeric"
                  placeholder="00000-000"
                  maxLength={9}
                  value={cep || ""}
                  onChange={(e) => handleCep(e.target.value)}
                  className="flex-1"
                />
                <Link
                  href={"https://buscacepinter.correios.com.br/app/endereco/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-blue-500 hover:text-blue-600 italic font-medium text-sm underline"
                >
                  Procurar CEP
                </Link>
              </div>
            </div>
          </div>
        </div>

        {products.offer.length > 0 && (
          <div className="mt-8">
            <div className="mb-4 border-b">
              <h2 className="inline-block border-b-2 border-store pb-2 text-sm font-medium text-gray-800">
                Veja também nossas{" "}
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
          </div>
        )}

        {products.recents.length > 0 && (
          <div className="mt-4">
            <div className="mb-4 border-b">
              <h2 className="inline-block border-b-2 border-store pb-2 text-sm font-medium text-gray-800">
                Conheça os novos{" "}
                <span className="font-bold italic text-secondary">produtos</span>
              </h2>
            </div>

            <div className="relative">
              <CarouselProducts
                products={products.offer}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            </div>
          </div>
        )}
      </section>
    </main>
  )
}