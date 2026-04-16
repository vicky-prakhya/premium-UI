import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { Star, Heart, Minus, Plus, ChevronRight, Ruler } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toast } from "sonner";
import { ProductCard } from "@/components/shop/ProductCard";
import { SizeGuideModal } from "@/components/shop/SizeGuideModal";
import { cn } from "@/lib/utils";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  const [mainImage, setMainImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  const { addToCart, openCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setMainImage(0);
      setSelectedSize("");
      setSelectedColor(product.colors[0]);
      setQuantity(1);
      setImgErrors({});
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center min-h-screen">
        <h1 className="text-3xl font-serif mb-4">Product Not Found</h1>
        <Link href="/collections" className="border-b border-primary pb-1 uppercase tracking-widest text-sm font-medium">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    addToCart(product, quantity, selectedSize, selectedColor);
    toast.success(`${product.name} added to bag`);
    openCart();
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    toast.success(isWishlisted(product.id) ? "Removed from wishlist" : "Added to wishlist");
  };

  const getImageSrc = (idx: number) => {
    if (imgErrors[idx]) return FALLBACK_IMAGE;
    return product.images[idx] || product.images[0] || FALLBACK_IMAGE;
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const colorMap: Record<string, string> = {
    white: "#f8f8f8",
    camel: "#c19a6b",
    navy: "#000080",
    olive: "#808000",
    burgundy: "#800020",
    beige: "#f5f0e8",
    black: "#111111",
    grey: "#9e9e9e",
    gray: "#9e9e9e",
    blue: "#4169e1",
    brown: "#795548",
    indigo: "#3f51b5",
    yellow: "#fdd835",
    multi: "linear-gradient(135deg, #f06, #f90, #ff0, #0f0, #09f, #90f)",
  };

  return (
    <div className="pt-24 pb-24 bg-background">
      {/* Breadcrumbs */}
      <div className="container mx-auto px-4 md:px-6 mb-8">
        <div className="flex items-center text-xs text-muted-foreground uppercase tracking-wider flex-wrap gap-1">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/collections?category=${product.category}`} className="hover:text-foreground">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24">

          {/* Images */}
          <div className="lg:w-1/2 flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
              {product.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(idx)}
                  className={cn(
                    "w-20 h-24 flex-shrink-0 border-2 transition-all",
                    mainImage === idx ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                  )}
                  data-testid={`btn-thumb-${idx}`}
                >
                  <img
                    src={getImageSrc(idx)}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover bg-secondary"
                    onError={() => setImgErrors(prev => ({ ...prev, [idx]: true }))}
                  />
                </button>
              ))}
            </div>
            <div className="flex-1 aspect-[3/4] bg-secondary overflow-hidden">
              <img
                src={getImageSrc(mainImage)}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
                onError={() => setImgErrors(prev => ({ ...prev, [mainImage]: true }))}
              />
            </div>
          </div>

          {/* Details */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            {product.isNew && (
              <span className="text-accent text-xs font-medium uppercase tracking-widest mb-4 block">New Arrival</span>
            )}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-4 leading-tight" data-testid="text-product-name">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-0.5 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4", i < Math.floor(product.rating) ? "fill-current" : "")} />
                ))}
                <span className="text-sm ml-1 font-medium">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground underline decoration-border underline-offset-4 cursor-pointer hover:text-foreground">
                {product.reviewCount} Reviews
              </span>
            </div>

            <div className="flex items-center gap-3 mb-8 text-xl">
              <span className={cn(product.originalPrice ? "text-destructive font-medium" : "font-medium")} data-testid="text-price">
                ${product.price}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-muted-foreground line-through text-lg">
                    ${product.originalPrice}
                  </span>
                  <span className="text-xs bg-destructive text-destructive-foreground px-2 py-1 font-medium uppercase tracking-wider">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% Off
                  </span>
                </>
              )}
            </div>

            <p className="text-muted-foreground mb-10 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Colors */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="uppercase tracking-widest text-sm font-medium">
                  Color: <span className="text-muted-foreground ml-1 font-normal">{selectedColor}</span>
                </span>
              </div>
              <div className="flex gap-3">
                {product.colors.map(color => {
                  const colorKey = color.toLowerCase();
                  const bg = colorMap[colorKey] || color.toLowerCase();
                  return (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "w-8 h-8 rounded-full border-2 transition-all hover:scale-110",
                        selectedColor === color ? "border-primary scale-110 ring-2 ring-primary ring-offset-2" : "border-border"
                      )}
                      style={{ background: bg }}
                      title={color}
                      data-testid={`btn-color-${color}`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="uppercase tracking-widest text-sm font-medium">Size</span>
                <button
                  className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 underline underline-offset-4 transition-colors"
                  onClick={() => setIsSizeGuideOpen(true)}
                  data-testid="btn-size-guide"
                >
                  <Ruler className="w-3 h-3" />
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "py-3 border text-sm font-medium transition-colors text-center",
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary"
                    )}
                    data-testid={`btn-size-${size}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <div className="flex items-center border border-border h-14 w-full sm:w-32">
                <button
                  className="px-4 h-full hover:bg-secondary transition-colors"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  data-testid="btn-qty-decrease"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center font-medium" data-testid="text-quantity">{quantity}</span>
                <button
                  className="px-4 h-full hover:bg-secondary transition-colors"
                  onClick={() => setQuantity(q => q + 1)}
                  data-testid="btn-qty-increase"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 h-14 bg-primary text-primary-foreground uppercase tracking-widest text-sm font-medium hover:opacity-90 transition-opacity"
                data-testid="btn-add-to-cart"
              >
                Add to Bag
              </button>

              <button
                onClick={handleWishlist}
                className="h-14 w-14 border border-border flex items-center justify-center hover:border-primary transition-colors flex-shrink-0"
                title="Wishlist"
                data-testid="btn-wishlist"
              >
                <Heart className={cn("w-5 h-5", isWishlisted(product.id) ? "fill-primary text-primary" : "")} />
              </button>
            </div>

            {/* Tabs */}
            <div className="border-t border-border pt-8">
              <div className="flex gap-8 mb-6 border-b border-border">
                {["description", "details", "shipping"].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "pb-4 uppercase tracking-widest text-xs font-medium transition-colors relative",
                      activeTab === tab ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                    data-testid={`btn-tab-${tab}`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />
                    )}
                  </button>
                ))}
              </div>

              <div className="text-sm text-muted-foreground leading-relaxed min-h-[100px]">
                {activeTab === "description" && <p>{product.description}</p>}
                {activeTab === "details" && (
                  <ul className="list-disc pl-4 space-y-2">
                    <li>Premium materials</li>
                    <li>Designed in Paris</li>
                    <li>Dry clean only</li>
                    <li>Model is 5'10" wearing size S</li>
                  </ul>
                )}
                {activeTab === "shipping" && (
                  <p>Free standard shipping on all orders over $200. Express shipping available at checkout. 30-day return policy for unwashed, unworn items with tags attached.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-border pt-16 mt-16">
            <h2 className="text-3xl font-serif mb-10 text-center">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        category={product.category}
      />
    </div>
  );
}
