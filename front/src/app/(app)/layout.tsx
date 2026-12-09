import { CategoryNavigation } from "@/components/category-navigation";
import { Header } from "@/app/(app)/(homepage)/components/header";
import { CategoryProvider } from "@/contexts/category-context";
import React from "react";
import { Footer } from "./(homepage)/components/footer";
import { getSession } from "../lib/session";
import { AuthProvider } from "@/contexts/auth-context";
import { CartProvider } from "@/contexts/cart-context";
import { CartSheet } from "@/components/cart-sheet";

export default async function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getSession();

  return (
    <AuthProvider initialUser={user}>
      <CartProvider>
        <CategoryProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <CategoryNavigation />

            <main className="min-h-screen flex flex-col">
              <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg-px-8 py-6">
                {children}
              </div>
            </main>

            <Footer />
          </div>
        </CategoryProvider>
        
        <CartSheet />
      </CartProvider>
    </AuthProvider>
  )
}