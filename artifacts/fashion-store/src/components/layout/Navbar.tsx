import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingBag, Heart, Menu, X, Sun, Moon } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { CartDrawer } from "./CartDrawer";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  
  const [location] = useLocation();
  const { cartCount } = useCart();
  const { items: wishlistItems } = useWishlist();

  useEffect(() => {
    const savedTheme = localStorage.getItem("maison_theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("maison_theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Collections", path: "/collections" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-background/90 backdrop-blur-md border-border py-4 shadow-sm" 
            : "bg-transparent border-transparent py-6"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
            data-testid="btn-mobile-menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link 
                key={link.path} 
                href={link.path}
                className={cn(
                  "text-sm font-medium uppercase tracking-wider hover:text-accent transition-colors",
                  location === link.path ? "text-accent" : "text-foreground"
                )}
                data-testid={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link 
            href="/" 
            className="text-2xl md:text-3xl font-serif tracking-widest font-medium text-foreground absolute left-1/2 -translate-x-1/2"
            data-testid="nav-logo"
          >
            MAISON
          </Link>

          {/* Right Icons */}
          <div className="flex items-center gap-4 md:gap-6">
            <button onClick={toggleTheme} className="text-foreground hover:text-accent transition-colors" data-testid="btn-theme-toggle">
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button className="text-foreground hover:text-accent transition-colors hidden md:block" data-testid="btn-search">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/wishlist" className="text-foreground hover:text-accent transition-colors relative" data-testid="nav-wishlist">
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <button 
              className="text-foreground hover:text-accent transition-colors relative"
              onClick={() => setIsCartOpen(true)}
              data-testid="btn-cart-toggle"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 bg-background z-50 transition-transform duration-300 md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 flex justify-end">
          <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu" data-testid="btn-close-menu">
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>
        <nav className="flex flex-col items-center gap-8 mt-12">
          {navLinks.map(link => (
            <Link 
              key={link.path} 
              href={link.path}
              className={cn(
                "text-2xl font-serif tracking-widest",
                location === link.path ? "text-accent" : "text-foreground"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
