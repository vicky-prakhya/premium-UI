import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Filter, SlidersHorizontal, ChevronDown } from "lucide-react";
import { products, Category } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { cn } from "@/lib/utils";

type SortOption = "featured" | "price-low" | "price-high" | "newest" | "rating";

export default function Collections() {
  const [searchParams] = useState(() => new URLSearchParams(window.location.search));
  const defaultCategory = searchParams.get("category") as Category | null;

  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(defaultCategory || "All");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(500);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const allSizes = Array.from(new Set(products.flatMap(p => p.sizes)));
  const allColors = Array.from(new Set(products.flatMap(p => p.colors)));

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedSizes, selectedColors, priceRange, sortBy]);

  const filteredProducts = products
    .filter(p => selectedCategory === "All" || p.category === selectedCategory)
    .filter(p => p.price <= priceRange)
    .filter(p => selectedSizes.length === 0 || p.sizes.some(s => selectedSizes.includes(s)))
    .filter(p => selectedColors.length === 0 || p.colors.some(c => selectedColors.includes(c)))
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low": return a.price - b.price;
        case "price-high": return b.price - a.price;
        case "newest": return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        case "rating": return b.rating - a.rating;
        default: return 0;
      }
    });

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev => prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]);
  };

  return (
    <div className="pt-24 min-h-screen bg-background">
      <div className="bg-secondary/30 py-12 mb-8 border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-serif mb-4 text-center">
            {selectedCategory === "All" ? "All Collections" : `${selectedCategory}'s Collection`}
          </h1>
          <p className="text-center text-muted-foreground max-w-xl mx-auto">
            Discover our meticulously curated selection of premium pieces, designed for the modern wardrobe.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mb-24">
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
          <button 
            className="flex items-center gap-2 uppercase tracking-widest text-sm font-medium lg:hidden"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
          
          <div className="hidden lg:flex items-center gap-8">
            <span className="text-sm text-muted-foreground">{filteredProducts.length} Products</span>
          </div>

          <div className="relative group">
            <button className="flex items-center gap-2 uppercase tracking-widest text-sm font-medium">
              Sort By <ChevronDown className="w-4 h-4" />
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              {[
                { value: "featured", label: "Featured" },
                { value: "newest", label: "Newest Arrivals" },
                { value: "price-low", label: "Price: Low to High" },
                { value: "price-high", label: "Price: High to Low" },
                { value: "rating", label: "Highest Rated" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  className={cn(
                    "block w-full text-left px-4 py-3 text-sm hover:bg-secondary transition-colors",
                    sortBy === opt.value && "font-medium bg-secondary/50"
                  )}
                  onClick={() => setSortBy(opt.value as SortOption)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className={cn(
            "lg:w-64 flex-shrink-0 transition-all duration-300 ease-in-out",
            isFilterOpen ? "block" : "hidden lg:block"
          )}>
            <div className="sticky top-24 space-y-10">
              
              {/* Category */}
              <div>
                <h3 className="uppercase tracking-widest text-sm font-medium mb-4 pb-2 border-b border-border">Category</h3>
                <ul className="space-y-3">
                  {["All", "Women", "Men", "Kids"].map((cat) => (
                    <li key={cat}>
                      <button
                        className={cn(
                          "text-sm transition-colors hover:text-foreground",
                          selectedCategory === cat ? "font-medium text-foreground" : "text-muted-foreground"
                        )}
                        onClick={() => setSelectedCategory(cat as Category | "All")}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price */}
              <div>
                <h3 className="uppercase tracking-widest text-sm font-medium mb-4 pb-2 border-b border-border">Price</h3>
                <div className="space-y-4">
                  <input 
                    type="range" 
                    min="0" 
                    max="600" 
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>$0</span>
                    <span>Up to ${priceRange}</span>
                  </div>
                </div>
              </div>

              {/* Size */}
              <div>
                <h3 className="uppercase tracking-widest text-sm font-medium mb-4 pb-2 border-b border-border">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={cn(
                        "w-10 h-10 border text-xs font-medium transition-colors flex items-center justify-center",
                        selectedSizes.includes(size)
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div>
                <h3 className="uppercase tracking-widest text-sm font-medium mb-4 pb-2 border-b border-border">Color</h3>
                <div className="flex flex-wrap gap-3">
                  {allColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => toggleColor(color)}
                      title={color}
                      className={cn(
                        "w-6 h-6 rounded-full border-2 transition-all",
                        selectedColors.includes(color) ? "border-primary scale-110" : "border-transparent hover:scale-110"
                      )}
                      style={{ 
                        backgroundColor: color.toLowerCase() === 'white' ? '#f8f8f8' : 
                                       color.toLowerCase() === 'camel' ? '#c19a6b' :
                                       color.toLowerCase() === 'navy' ? '#000080' :
                                       color.toLowerCase() === 'olive' ? '#808000' :
                                       color.toLowerCase() === 'burgundy' ? '#800020' :
                                       color.toLowerCase() 
                      }}
                    />
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-secondary aspect-[3/4] mb-4" />
                    <div className="h-4 bg-secondary w-3/4 mb-2" />
                    <div className="h-4 bg-secondary w-1/4" />
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-24">
                <SlidersHorizontal className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h2 className="text-2xl font-serif mb-2">No results found</h2>
                <p className="text-muted-foreground">Try adjusting your filters to see more products.</p>
                <button 
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedSizes([]);
                    setSelectedColors([]);
                    setPriceRange(500);
                  }}
                  className="mt-6 border-b border-primary pb-1 uppercase tracking-widest text-sm font-medium"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
