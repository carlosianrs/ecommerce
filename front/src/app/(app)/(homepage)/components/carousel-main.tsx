
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const banners = [
  "/image2.jpg",
  "/image2.jpg",
  "/image3.jpg",
  "/image3.jpg",
  "/image3.jpg",
];

export function CarouselMain() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    const updateCurrent = () => {
      setCurrent(api.selectedScrollSnap());
    };

    updateCurrent();

    api.on("select", updateCurrent);

    return () => {
      api.off("select", updateCurrent);
    };
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true }}
      className="w-full max-w-3xl"
    >
      <CarouselContent>
        {banners.map((banner, index) => (
          <CarouselItem key={index}>
            <Card className="relative h-47.5 w-full overflow-hidden border-0 p-0 shadow-none sm:h-72">
              <CardContent className="absolute inset-0 h-full w-full p-0">
                <Image
                  src={banner}
                  alt={`Oferta principal ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover object-center"
                />

                <Button
                  type="button"
                  onClick={() => api?.scrollPrev()}
                  aria-label="Banner anterior"
                  className="absolute left-8 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-secondary/70 shadow transition hover:scale-110 hover:bg-secondary"
                >
                  <ChevronLeft size={20} className="text-store" strokeWidth={3} />
                </Button>

                <Button
                  type="button"
                  onClick={() => api?.scrollNext()}
                  aria-label="Próximo banner"
                  className="absolute right-4 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-secondary/70 shadow transition hover:scale-110 hover:bg-secondary"
                >
                  <ChevronRight size={20} className="text-store" strokeWidth={3} />
                </Button>

                <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1">
                  {banners.map((_, indicatorIndex) => (
                    <button
                      key={indicatorIndex}
                      type="button"
                      onClick={() => api?.scrollTo(indicatorIndex)}
                      aria-label={`Ir para banner ${indicatorIndex + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        current === indicatorIndex
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
