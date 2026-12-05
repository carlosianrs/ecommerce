'use client'

import { useEffect, useMemo, useRef, useState } from "react";
import { getProduct, ProductUnit } from "./lib/session";
import { toast } from "sonner";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { PriceType } from "@/components/card-product-horizontal";
import { formatCents } from "@/lib/utils";
import { Badge, CircleMinus, CirclePlus, Heart, ShoppingCartIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { getTokenAuthenticated } from "@/app/lib/session";
import { createFavorites, deleteFavorites } from "../../(homepage)/lib/session";

export default function Page() {
  const [selectedImage, setSelectedImage] = useState<number>();
  const [product, setProduct] = useState<ProductUnit>();
  const { id } = useParams<{ id: string }>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [quantity, setQuantity] = useState<number>(1);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [savedFavorites, setSavedFavorites] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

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
              <div className="relative h-[350px] w-full overflow-hidden rounded-lg sm:h-[400px] lg:h-[500px]">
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

                  <Badge className="rounded-md bg-store px-3 text-white">
                    {discount}& OFF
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
                  Tirar dúvidas com especialista
                </Button>
                <Button
                  size={'icon'}
                  aria-label="favoritar produto"
                  aria-pressed={favorites.includes(product.id_product)}
                  className="size-10 rounded-sm bg-store text-white hover:bg-store-secondary"
                  onClick={() => toggleFavorite(product.id_product)}
                >
                  <Heart size={19} fill={favorites.includes(product.id_product) ? "currentColor" : "none"} />
                </Button>
              </div>
              
              <Button className="h-10 rounded-sm bg-store text-white hover:bg-store-secondary">
                Comprar agora
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}