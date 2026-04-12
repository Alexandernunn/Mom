import { useState } from "react";
import { Minus, Plus, Trash2, Package, Truck } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/context/CartContext";
import { CheckoutModal } from "@/components/CheckoutModal";
import type { CheckoutProduct } from "@/components/CheckoutModal";

export function CartDrawer() {
  const { items, removeItem, updateQuantity, subtotal, isOpen, closeCart, clearCart } = useCart();
  const [checkout, setCheckout] = useState<{ open: boolean; product: CheckoutProduct }>({
    open: false,
    product: { productId: "", name: "", price: 0, type: "physical" },
  });

  const handleProceedToCheckout = () => {
    if (items.length === 0) return;
    const cartDescription = items.map((i) => `${i.name} x${i.quantity}`).join(", ");
    closeCart();
    setCheckout({
      open: true,
      product: {
        productId: "cart-checkout",
        name: cartDescription.length > 60 ? cartDescription.slice(0, 57) + "..." : cartDescription,
        price: subtotal,
        type: "physical",
      },
    });
  };

  const closeCheckout = () => {
    setCheckout((prev) => ({ ...prev, open: false }));
  };

  const handleCheckoutSuccess = () => {
    clearCart();
    closeCart();
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={(o) => !o && closeCart()}>
        <SheetContent
          side="right"
          className="bg-[#0A0A0A] border-l border-[#C9A24D]/20 text-[#F6F1EB] w-full sm:max-w-md p-0 flex flex-col"
          data-testid="cart-drawer"
        >
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-white/5 flex-shrink-0">
            <SheetTitle className="text-[#F6F1EB] font-serif text-xl tracking-wide">
              Your Cart
            </SheetTitle>
            <p className="text-[#C9A24D] uppercase tracking-[0.25em] text-xs">
              {items.length === 0 ? "Empty" : `${items.reduce((s, i) => s + i.quantity, 0)} item${items.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}`}
            </p>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-center gap-4">
                <Package className="w-10 h-10 text-[#C9A24D]/30" />
                <p className="text-[#F6F1EB]/40 text-sm uppercase tracking-widest">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-5">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="border border-white/5 bg-white/2 p-4 flex flex-col gap-3"
                    data-testid={`cart-item-${item.productId}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-[#F6F1EB] text-sm font-medium truncate">{item.name}</p>
                        <p className="text-[#C9A24D] text-sm mt-0.5">${(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-[#F6F1EB]/30 text-xs mt-0.5">${item.price.toFixed(2)} each</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-[#F6F1EB]/30 hover:text-red-400 transition-colors flex-shrink-0 mt-0.5"
                        data-testid={`button-remove-${item.productId}`}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 border border-white/10 hover:border-[#C9A24D]/50 flex items-center justify-center text-[#F6F1EB]/60 hover:text-[#C9A24D] transition-colors"
                        data-testid={`button-decrease-${item.productId}`}
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span
                        className="text-[#F6F1EB] text-sm w-6 text-center"
                        data-testid={`text-quantity-${item.productId}`}
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 border border-white/10 hover:border-[#C9A24D]/50 flex items-center justify-center text-[#F6F1EB]/60 hover:text-[#C9A24D] transition-colors"
                        data-testid={`button-increase-${item.productId}`}
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="flex-shrink-0 border-t border-white/5 px-6 pt-4 pb-6 space-y-4 bg-[#0A0A0A]">
              <div className="flex justify-between items-center">
                <span className="text-[#F6F1EB]/60 text-sm uppercase tracking-wider">Subtotal</span>
                <span className="text-[#C9A24D] text-lg font-light" data-testid="text-cart-subtotal">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-start gap-2 bg-[#C9A24D]/8 border border-[#C9A24D]/20 px-3 py-3">
                <Truck className="w-4 h-4 text-[#C9A24D] flex-shrink-0 mt-0.5" />
                <p className="text-[#F6F1EB]/60 text-xs leading-relaxed">
                  Shipping is calculated at checkout based on weight &amp; distance
                </p>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full h-12 bg-[#C9A24D] text-[#0E0E0E] uppercase tracking-widest text-sm font-bold hover:bg-[#b8913c] transition-colors"
                data-testid="button-proceed-to-checkout"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <CheckoutModal
        open={checkout.open}
        onClose={closeCheckout}
        product={checkout.product}
        onSuccess={handleCheckoutSuccess}
      />
    </>
  );
}
