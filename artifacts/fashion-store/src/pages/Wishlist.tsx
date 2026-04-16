import { Link } from "wouter";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/shop/ProductCard";

export default function Wishlist() {
  const { items } = useWishlist();

  return (
    <div className="pt-32 pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="text-4xl md:text-5xl font-serif mb-4 text-center">Wishlist</h1>
        
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Heart className="w-16 h-16 text-muted-foreground mb-6" />
            <h2 className="text-2xl font-serif mb-4">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md">
              Save your favorite items here to view them later or easily add them to your shopping bag.
            </p>
            <Link 
              href="/collections"
              className="border-b border-primary pb-1 uppercase tracking-widest text-sm font-medium hover:text-accent hover:border-accent transition-colors"
            >
              Discover Collections
            </Link>
          </div>
        ) : (
          <>
            <p className="text-center text-muted-foreground mb-16">{items.length} {items.length === 1 ? 'Item' : 'Items'}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {items.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
