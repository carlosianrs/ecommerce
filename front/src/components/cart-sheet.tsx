"use client";

import { useCart } from "@/contexts/cart-context";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { formatMoney } from "@/lib/utils";
import { Separator } from "./ui/separator";

export function CartSheet() {
  const {
    products,
    isOpenCart,
    setIsOpenCart,
    total,
    totalItems,
    updateQuantity,
    removeProduct,
  } = useCart();

  return (
    <Sheet open={isOpenCart} onOpenChange={setIsOpenCart}>
      <SheetContent side="right" className="flex flex-col">

        <SheetHeader>
          <SheetTitle>
            Meu Carrinho ({totalItems})
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 space-y-4">
          {products.length === 0 && (
            <p className="text-center text-muted-foreground">
              Seu carrinho está vazio.
            </p>
          )}

          {products.map(product => (
            <div
              key={product.id_product}
              className="border rounded-md p-3 space-y-3"
            >
              <div className="flex justify-between items-center">
                <span className="font-medium">
                  {product.name}
                </span>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeProduct(product.id_product)}
                >
                  <Trash2 />
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={product.quantity <= 1}
                    onClick={() =>
                      updateQuantity(
                        product.id_product,
                        product.quantity - 1
                      )
                    }
                  >
                    <Minus />
                  </Button>

                  {product.quantity}

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateQuantity(
                        product.id_product,
                        product.quantity + 1
                      )
                    }
                  >
                    <Plus />
                  </Button>
                </div>

                <span className="font-bold">
                  {formatMoney(product.price * product.quantity)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <SheetFooter className="border-t">
          <div className="flex justify-between font-bold text-sm">
            <span>Detalhes do pagamento</span>
            <span>{formatMoney(total)}</span>
          </div>
          <div className="flex justify-between font-bold text-xs">
            <span>Valor Total</span>
            <span>{formatMoney(total)}</span>
          </div>
          <div className="flex justify-between font-bold text-xs">
            <span>Você está economizando</span>
            <span className="text-red-600">{"- "}{formatMoney(total)}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-bold text-xs">
            <span>Pagamento total</span>
            <span className="text-green-600">{formatMoney(total)}</span>
          </div>

          <Button
            disabled={products.length > 0}
            className="mt-5"
          >
            Continuar
          </Button>

          <Button variant={'outline'} onClick={() => setIsOpenCart(false)}>
            Adicionar mais itens
          </Button>
        </SheetFooter>

      </SheetContent>
    </Sheet>
  );
}