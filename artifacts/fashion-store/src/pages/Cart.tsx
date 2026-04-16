import { Link } from "wouter";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart();
  const tax = cartTotal * 0.08;
  const total = cartTotal + tax;

  const handleCheckout = () => {
    toast.success("Order placed successfully! This is a demo app.");
  };

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-[70vh] flex flex-col items-center justify-center bg-background">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mb-6" />
        <h1 className="text-3xl font-serif mb-4">Your bag is empty</h1>
        <p className="text-muted-foreground mb-8">Discover our latest collections to find something you'll love.</p>
        <Link 
          href="/collections"
          className="bg-primary text-primary-foreground px-8 py-4 uppercase tracking-widest text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="text-4xl md:text-5xl font-serif mb-12 border-b border-border pb-8">Shopping Bag</h1>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* Cart Items */}
          <div className="lg:w-2/3 flex flex-col gap-8">
            {/* Headers hidden on mobile */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border uppercase tracking-widest text-xs font-medium text-muted-foreground">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {items.map((item, index) => (
              <div key={`${item.product.id}-${item.size}-${item.color}-${index}`} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:items-center pb-8 border-b border-border">
                
                {/* Product Info */}
                <div className="col-span-1 md:col-span-6 flex gap-6">
                  <Link href={`/product/${item.product.id}`} className="w-24 md:w-32 aspect-[3/4] bg-secondary flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex flex-col justify-center">
                    <Link href={`/product/${item.product.id}`} className="font-medium text-lg mb-2 hover:text-accent transition-colors">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground mb-1">Color: {item.color}</p>
                    <p className="text-sm text-muted-foreground mb-4">Size: {item.size}</p>
                    <button 
                      onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                      className="text-xs uppercase tracking-widest text-muted-foreground hover:text-destructive flex items-center gap-1 w-fit transition-colors"
                    >
                      <X className="w-3 h-3" /> Remove
                    </button>
                  </div>
                </div>

                {/* Price (Mobile & Desktop) */}
                <div className="col-span-1 md:col-span-2 md:text-center font-medium mt-4 md:mt-0">
                  <span className="md:hidden text-muted-foreground text-sm mr-2">Price:</span>
                  ${item.product.price}
                </div>

                {/* Quantity */}
                <div className="col-span-1 md:col-span-2 flex md:justify-center mt-2 md:mt-0">
                  <div className="flex items-center border border-border h-10 w-32">
                    <button 
                      className="px-3 h-full hover:bg-secondary transition-colors"
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="flex-1 text-center text-sm">{item.quantity}</span>
                    <button 
                      className="px-3 h-full hover:bg-secondary transition-colors"
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="col-span-1 md:col-span-2 md:text-right font-medium mt-2 md:mt-0">
                   <span className="md:hidden text-muted-foreground text-sm mr-2">Subtotal:</span>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>

              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-secondary/30 p-8 border border-border sticky top-32">
              <h2 className="text-xl font-serif mb-6 border-b border-border pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center text-lg font-medium border-t border-border pt-6 mb-8">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-primary text-primary-foreground py-4 uppercase tracking-widest text-sm font-medium hover:opacity-90 transition-opacity mb-4"
              >
                Proceed to Checkout
              </button>
              <Link 
                href="/collections"
                className="block text-center w-full border border-primary text-foreground py-4 uppercase tracking-widest text-sm font-medium hover:bg-secondary transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
