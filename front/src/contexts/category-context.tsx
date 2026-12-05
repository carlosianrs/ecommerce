'use client'

import { Category, getCategories } from "@/app/(app)/(homepage)/lib/session";
import { deleteToken } from "@/app/lib/session";
import { HttpStatusCode } from "axios";
import * as React from "react";
import { toast } from "sonner";

const CategoryContext = React.createContext<Category[] | undefined>(undefined);

export const CategoryProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [categories, setCategories] = React.useState<Category[]>();

  React.useEffect(() => {
    const fetchCategory = async () => {
      if (!categories?.length) {
        const resCategories = await getCategories();
        if (resCategories.data?.length) {
          setCategories(resCategories.data)
        } else {
          if (resCategories.status == HttpStatusCode.Unauthorized) {
            toast.warning('Login expirado', { description: 'Refaça o login' })
            deleteToken()
          } else if (resCategories.status != HttpStatusCode.Ok) {
            toast.error('Falha ao carregar categorias', { description: resCategories.message })
          }
        }
      }
      setIsLoading(false);
    }
    fetchCategory();
  }, [categories])

  if (isLoading) return

  return <CategoryContext.Provider value={categories}>{children}</CategoryContext.Provider>;
}

export const useCategory = () => React.useContext(CategoryContext);