import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div 
        className={cn(
          "fixed top-0 right-0 h-full w-full sm:w-[400px] bg-background shadow-2xl z-[70] transition-transform duration-500 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-medium uppercase tracking-widest">Shopping Bag ({items.length})</h2>
          <button onClick={onClose} className="hover:opacity-70 transition-opacity" data-testid="btn-close-cart">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <ShoppingBag className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground uppercase tracking-widest text-sm">Your bag is empty</p>
              <button 
                onClick={onClose}
                className="mt-4 bg-primary text-primary-foreground px-8 py-3 text-sm uppercase tracking-wider font-medium hover:opacity-90 transition-opacity"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item, index) => (
              <div key={`${item.product.id}-${item.size}-${item.color}-${index}`} className="flex gap-4">
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.name} 
                  className="w-24 h-32 object-cover bg-secondary"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-medium text-sm line-clamp-2">{item.product.name}</h3>
                      <button 
                        onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-muted-foreground text-xs mt-1">
                      {item.color} / {item.size}
                    </p>
                    <p className="font-medium mt-2">${item.product.price}</p>
                  </div>
                  
                  <div className="flex items-center border border-border w-fit">
                    <button 
                      className="px-2 py-1 hover:bg-secondary transition-colors"
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-4 text-sm">{item.quantity}</span>
                    <button 
                      className="px-2 py-1 hover:bg-secondary transition-colors"
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-border bg-background">
            <div className="flex justify-between items-center mb-6 font-medium">
              <span className="uppercase tracking-widest text-sm">Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="space-y-3">
              <Link 
                href="/cart"
                onClick={onClose}
                className="block w-full text-center border border-primary text-foreground py-3 text-sm uppercase tracking-wider font-medium hover:bg-secondary transition-colors"
              >
                View Bag
              </Link>
              <button 
                className="w-full bg-primary text-primary-foreground py-3 text-sm uppercase tracking-wider font-medium hover:opacity-90 transition-opacity"
                onClick={onClose}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
