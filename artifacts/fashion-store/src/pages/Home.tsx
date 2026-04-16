import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80",
    title: "The Fall Collection",
    subtitle: "Refined silhouettes for the new season.",
    cta: "Shop Now"
  },
  {
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80",
    title: "Minimalist Essentials",
    subtitle: "Elevate your everyday wardrobe.",
    cta: "Discover"
  },
  {
    image: "https://images.unsplash.com/photo-1550614000-4b95d4ed7976?w=1600&q=80",
    title: "Timeless Tailoring",
    subtitle: "Masterfully crafted pieces designed to last.",
    cta: "Explore"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const trending = products.filter(p => p.isTrending).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/30 z-10" />
            <img 
              src={HERO_SLIDES[currentSlide].image} 
              alt={HERO_SLIDES[currentSlide].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white px-4">
              <motion.span 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="uppercase tracking-[0.3em] text-sm md:text-base mb-4 font-medium"
              >
                {HERO_SLIDES[currentSlide].subtitle}
              </motion.span>
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-wide mb-8"
              >
                {HERO_SLIDES[currentSlide].title}
              </motion.h1>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                <Link 
                  href="/collections" 
                  className="bg-white text-black px-8 py-4 uppercase tracking-widest text-sm font-medium hover:bg-black hover:text-white transition-colors duration-300"
                >
                  {HERO_SLIDES[currentSlide].cta}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-12 h-[2px] transition-all duration-300 ${
                idx === currentSlide ? "bg-white" : "bg-white/40"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Women", image: "https://images.unsplash.com/photo-1434389678232-040854144448?w=800&q=80", link: "/collections?category=Women" },
              { title: "Men", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80", link: "/collections?category=Men" },
              { title: "Kids", image: "https://images.unsplash.com/photo-1519238263530-99abad67b86e?w=800&q=80", link: "/collections?category=Kids" }
            ].map((cat, idx) => (
              <Link key={idx} href={cat.link} className="group relative h-[60vh] overflow-hidden block">
                <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/40 transition-colors duration-500" />
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                  <h3 className="text-white text-3xl font-serif tracking-widest">{cat.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-3">New Arrivals</h2>
              <p className="text-muted-foreground">Discover our latest pieces.</p>
            </div>
            <Link href="/collections" className="hidden md:flex items-center gap-2 uppercase tracking-widest text-sm font-medium hover:text-accent transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/collections" className="inline-block border border-primary px-8 py-3 uppercase tracking-widest text-sm font-medium">
              View All
            </Link>
          </div>
        </div>
      </section>

      {/* Split Banner */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="h-[50vh] lg:h-[70vh]">
              <img 
                src="https://images.unsplash.com/photo-1495385794356-15371f348c31?w=1200&q=80" 
                alt="Editorial" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-secondary p-12 lg:p-24 flex flex-col justify-center h-[50vh] lg:h-[70vh]">
              <span className="uppercase tracking-[0.2em] text-accent text-sm font-medium mb-4">The Editorial</span>
              <h2 className="text-4xl lg:text-5xl font-serif mb-6 leading-tight">Mastering the Art of Layering</h2>
              <p className="text-muted-foreground mb-10 leading-relaxed max-w-md">
                Explore our guide to transitioning your wardrobe between seasons with premium fabrics and versatile silhouettes that offer endless styling possibilities.
              </p>
              <Link href="/about" className="inline-block border-b border-primary pb-1 uppercase tracking-widest text-sm font-medium w-fit hover:text-accent hover:border-accent transition-colors">
                Read the Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-3">Trending Now</h2>
            <p className="text-muted-foreground">The pieces everyone is talking about.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {trending.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
