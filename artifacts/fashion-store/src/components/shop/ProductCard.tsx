import { useState } from "react";
import { Link } from "wouter";
import { Heart, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  
  const wishlisted = isWishlisted(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
    toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    // Default to first size and color for quick add
    addToCart(product, 1, product.sizes[0], product.colors[0]);
    toast.success("Added to cart");
  };

  return (
    <Link href={`/product/${product.id}`} className="group block outline-none">
      <div 
        className="relative aspect-[3/4] overflow-hidden bg-secondary mb-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={isHovered ? product.images[1] || product.images[0] : product.images[0]}
          alt={product.name}
          className={cn(
            "object-cover w-full h-full transition-transform duration-700 ease-out",
            isHovered && "scale-105"
          )}
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 uppercase tracking-wider font-medium">
              New
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-destructive text-destructive-foreground text-xs px-2 py-1 uppercase tracking-wider font-medium">
              Sale
            </span>
          )}
        </div>

        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-background"
          aria-label="Toggle wishlist"
        >
          <Heart 
            className={cn("w-4 h-4 transition-colors", wishlisted ? "fill-primary text-primary" : "text-foreground")} 
          />
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out bg-gradient-to-t from-black/50 to-transparent">
          <button 
            onClick={handleQuickAdd}
            className="w-full bg-background text-foreground py-3 text-sm font-medium uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> Quick Add
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-medium text-foreground truncate">{product.name}</h3>
        <div className="flex items-center gap-2 text-sm">
          <span className={cn(product.originalPrice ? "text-destructive font-medium" : "text-foreground")}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-muted-foreground line-through text-xs">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
