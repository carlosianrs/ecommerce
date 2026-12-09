"use client";

import {
  ChevronDown,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCategory } from "@/contexts/category-context";
import { useMemo } from "react";

export function CategoryNavigation() {
  const categories = useCategory();

  const categoriesMain = useMemo(
    () => categories?.filter(c => c.category_parent_id === null) ?? [],
    [categories]
  )

  const categoriesChildren = useMemo(
    () => categories?.filter(c => c.category_parent_id !== null) ?? [],
    [categories]
  )

  return (
    <nav className="w-full border-b bg-white">
      <div className="mx-auto flex justify-center max-w-360 items-center gap-2 overflow-x-auto px-5 py-2 scrollbar-none md:px-10">
        {(categoriesMain.length > 0 || categoriesChildren.length > 0) ?
          <>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex shrink-0 items-center gap-1 rounded-md bg-secondary px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-store">
                Todas as categorias
                <ChevronDown size={13} />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="start">
                {categoriesMain.map((category) => (
                  <DropdownMenuItem key={category.name} className="text-xs">
                    {category.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {categoriesMain.map((category) => (
              <DropdownMenu key={category.name}>
                <DropdownMenuTrigger className="flex shrink-0 items-center gap-2 rounded-md bg-secondary/10 px-3 py-1.5 text-[11px] font-medium text-gray-800 transition hover:bg-store/50">
                  {category.name}
                  <ChevronDown size={13} />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="start">
                  {categoriesChildren.filter(c => c.category_parent_id == category.id_category).map(category => (
                    <DropdownMenuItem key={category.id_category} className="text-xs">
                      {category.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </>
          : (<span className="text-xs">Não possui categorias cadastradas</span>)
        }
      </div>
    </nav>
  );
}
