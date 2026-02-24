import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export default function Home() {
  return (
    <div className="flex items-center justify-center font-sans bg-black">
      <main className="w-full max-w-screen-2xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <head>
          <Carousel>
            <CarouselContent>
              {Array.from({ length: 5 }).map((_, index) => (
                <CarouselItem key={index}>
                  <div className="text-center">
                    <p>Teste</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </head>
      </main>
    </div>
  );
}
