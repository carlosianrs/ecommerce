import { Button } from "@/components/ui/button";
import { Category } from "../lib/session";
import Image from "next/image";
import { redirect } from "next/navigation";

type CategoriesCyrcleProps = {
  categories: Category[];
}

export function CategoriesCyrcle({ categories }: CategoriesCyrcleProps) {
  return (
    <nav className="w-full">
      <div className="flex items-center gap-12 overflow-x-auto px-4 py-3 scrollbar-none">
        {categories.map(category => (
          <Button
            key={category.id_category}
            variant="ghost"
            className="flex h-auto min-w-16 shrink-0 flex-col p-0 hover:bg-transparent"
            onClick={() => redirect(`/category/${category.name}`)}
          >
            <div
              className="relative size-14 overflow-hidden rounded-full border bg-gray-100 transition-all sm:size-20 border-transparent hover:border-store hover:scale-105"
            >
              <Image
                src={'/image3.jpg'}
                alt={category.name}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>

            <span className="text-[10px] font-medium sm:text-xs">
              {category.name}
            </span>
          </Button>
        ))}

      </div>
    </nav>
  );
}