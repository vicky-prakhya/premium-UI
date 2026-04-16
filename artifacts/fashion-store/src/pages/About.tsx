import { Link } from "wouter";

export default function About() {
  return (
    <div className="bg-background pt-24 pb-24 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">The Art of Refinement</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            MAISON was founded on a simple principle: true luxury doesn't shout. It is felt in the weight of a fabric, the precision of a seam, and the quiet confidence it lends to the wearer.
          </p>
        </div>

        {/* Image Grid 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 items-center">
          <div className="aspect-[4/5] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80" 
              alt="Tailoring" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:pl-12 lg:pl-24">
            <span className="uppercase tracking-[0.2em] text-accent text-sm font-medium mb-4 block">Our Philosophy</span>
            <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">Intentional Design for the Modern Life</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We reject the relentless cycle of fast fashion. Instead, we focus on creating enduring pieces that form the foundation of a thoughtful wardrobe. Every garment is designed to transcend seasons and outlast trends.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our silhouettes are minimalist, our palettes restrained, and our attention to detail obsessive. We believe that when you strip away the superfluous, what remains must be flawless.
            </p>
          </div>
        </div>

        {/* Full width image quote */}
        <div className="relative h-[60vh] mb-24 flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=1600&q=80" 
            alt="Fabric" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-20 max-w-4xl px-6">
            <p className="text-3xl md:text-5xl font-serif text-white leading-snug">
              "Elegance is refusal."
            </p>
            <p className="text-white/80 mt-6 uppercase tracking-widest text-sm">— Coco Chanel</p>
          </div>
        </div>

        {/* Details section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24 text-center">
          <div>
            <h3 className="text-xl font-serif mb-4">Uncompromising Quality</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              We source our fabrics from renowned mills around the globe, prioritizing natural fibers like silk, linen, cashmere, and organic cotton that age beautifully.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-serif mb-4">Ethical Craftsmanship</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              We partner with skilled artisans and family-run factories who share our commitment to fair labor practices and exceptional craftsmanship.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-serif mb-4">Sustainable Focus</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              By designing clothes meant to be kept for years, not months, we champion a more sustainable, slow approach to fashion.
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center bg-secondary py-24">
          <h2 className="text-3xl font-serif mb-6">Discover the Collection</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">Explore our latest arrivals and timeless essentials.</p>
          <Link 
            href="/collections"
            className="inline-block bg-primary text-primary-foreground px-8 py-4 uppercase tracking-widest text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Shop Now
          </Link>
        </div>

      </div>
    </div>
  );
}
