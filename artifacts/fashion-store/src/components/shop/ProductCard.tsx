import { useState } from "react";
import { Link } from "wouter";
import { Heart, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError0, setImgError0] = useState(false);
  const [imgError1, setImgError1] = useState(false);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart, openCart } = useCart();

  const wishlisted = isWishlisted(product.id);

  const primaryImage = imgError0 ? FALLBACK_IMAGE : product.images[0];
  const secondaryImage = imgError1 ? FALLBACK_IMAGE : (product.images[1] || product.images[0]);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
    toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1, product.sizes[0], product.colors[0]);
    toast.success(`${product.name} added to bag`);
    openCart();
  };

  return (
    <Link href={`/product/${product.id}`} className="group block outline-none" data-testid={`card-product-${product.id}`}>
      <div
        className="relative aspect-[3/4] overflow-hidden bg-secondary mb-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={isHovered ? secondaryImage : primaryImage}
          alt={product.name}
          className={cn(
            "object-cover w-full h-full transition-transform duration-700 ease-out",
            isHovered && "scale-105"
          )}
          onError={() => {
            if (isHovered) setImgError1(true);
            else setImgError0(true);
          }}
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
          data-testid={`btn-wishlist-${product.id}`}
        >
          <Heart
            className={cn("w-4 h-4 transition-colors", wishlisted ? "fill-primary text-primary" : "text-foreground")}
          />
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out bg-gradient-to-t from-black/50 to-transparent">
          <button
            onClick={handleQuickAdd}
            className="w-full bg-background text-foreground py-3 text-sm font-medium uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-2"
            data-testid={`btn-quickadd-${product.id}`}
          >
            <Plus className="w-4 h-4" /> Quick Add
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-medium text-foreground truncate">{product.name}</h3>
        <div className="flex items-center gap-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={cn("w-3 h-3", i < Math.floor(product.rating) ? "text-accent fill-current" : "text-muted-foreground")}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.reviewCount})</span>
        </div>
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
