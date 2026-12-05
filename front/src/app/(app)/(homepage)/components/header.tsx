"use client";

import { useState } from "react";
import { Search, User, MapPin, ShoppingCart } from "lucide-react";

export function Header() {
  const [search, setSearch] = useState("");

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!search.trim()) return;
  }

  return (
    <header className="w-full">
      <div className="flex h-5 items-center justify-start bg-gray-100 px-4 text-[10px] text-gray-600">
        Seja bem-vindo à nossa loja de perfumes
      </div>

      <div className="bg-linear-to-r from-store via-store-secondary to-black">
        <div className="mx-auto flex min-h-15 max-w-360 items-center justify-between gap-6 px-5 py-3 md:px-10">

          <a href="/" className="shrink-0">
            <span className="text-lg font-bold tracking-tight text-white">
              L2 Store
            </span>
          </a>

          <form
            onSubmit={handleSearch}
            className="flex h-10 w-full max-w-115 items-center rounded-md bg-white px-3 shadow-sm"
          >
            <Search size={17} className="shrink-0 text-gray-500" />

            <input
              type="text"
              placeholder="Busque por nome do produto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-full w-full bg-transparent px-3 text-xs text-gray-700 outline-none placeholder:text-gray-400"
            />
          </form>

          <div className="flex shrink-0 items-center gap-3 text-white">

            <button className="flex items-center gap-2 transition hover:text-store">
              <User size={19} strokeWidth={1.5} />
              <span className="hidden text-xs sm:block">
                Entrar / Cadastrar
              </span>
            </button>

            <div className="h-6 w-px bg-white/40" />

            <button
              aria-label="Localização"
              className="transition hover:text-store"
            >
              <MapPin size={19} strokeWidth={1.5} />
            </button>

            <div className="h-6 w-px bg-white/40" />

            <button
              aria-label="Carrinho de compras"
              className="relative transition hover:text-store"
            >
              <ShoppingCart size={20} strokeWidth={1.5} />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
}
