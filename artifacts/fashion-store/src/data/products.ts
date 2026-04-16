export type Category = "Men" | "Women" | "Kids";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  images: [string, string];
  rating: number;
  reviewCount: number;
  sizes: string[];
  colors: string[];
  shortDescription: string;
  description: string;
  isNew?: boolean;
  isTrending?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Oversized Linen Blazer",
    category: "Women",
    price: 189,
    originalPrice: 249,
    images: [
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80",
      "https://images.unsplash.com/photo-1594223274836-bbadf1ce5a9c?w=800&q=80"
    ],
    rating: 4.8,
    reviewCount: 124,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Beige", "White", "Black"],
    shortDescription: "Relaxed fit linen blazer perfect for summer layers.",
    description: "Crafted from 100% premium European linen, this oversized blazer features unstructured shoulders and a relaxed silhouette. It's the ultimate warm-weather layering piece that transitions effortlessly from office to evening.",
    isNew: true,
    isTrending: true
  },
  {
    id: "2",
    name: "Cashmere Ribbed Turtleneck",
    category: "Women",
    price: 245,
    images: [
      "https://images.unsplash.com/photo-1610419816001-c8a8e3290632?w=800&q=80",
      "https://images.unsplash.com/photo-1610419815779-79883f3f22da?w=800&q=80"
    ],
    rating: 4.9,
    reviewCount: 89,
    sizes: ["S", "M", "L"],
    colors: ["Camel", "Black", "Grey"],
    shortDescription: "Ultra-soft Mongolian cashmere turtleneck.",
    description: "Spun from exceptionally soft Mongolian cashmere, this ribbed turtleneck sweater offers a close yet comfortable fit. The perfect foundation for any cold-weather look.",
    isTrending: true
  },
  {
    id: "3",
    name: "Wide-Leg Tailored Trousers",
    category: "Women",
    price: 145,
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
      "https://images.unsplash.com/photo-1594633313593-cb082fa50b0e?w=800&q=80"
    ],
    rating: 4.6,
    reviewCount: 210,
    sizes: ["24", "26", "28", "30", "32"],
    colors: ["Navy", "Black", "Beige"],
    shortDescription: "High-rise wide-leg trousers in a wool blend.",
    description: "These trousers are sharply tailored with a high-rise waist and sweeping wide legs. Woven from a lightweight wool blend that drapes beautifully."
  },
  {
    id: "4",
    name: "Silk Slip Midi Dress",
    category: "Women",
    price: 195,
    originalPrice: 225,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80"
    ],
    rating: 4.7,
    reviewCount: 156,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Burgundy", "Olive"],
    shortDescription: "Bias-cut 100% silk midi dress.",
    description: "An elegant slip dress cut on the bias from liquid-like silk satin. Features a delicate V-neckline and adjustable spaghetti straps for the perfect fit.",
    isNew: true
  },
  {
    id: "5",
    name: "Classic Cotton Trench Coat",
    category: "Women",
    price: 320,
    images: [
      "https://images.unsplash.com/photo-1559582798-678dfc71ce5e?w=800&q=80",
      "https://images.unsplash.com/photo-1559582798-678dfc71ce5e?w=800&q=80"
    ],
    rating: 4.8,
    reviewCount: 67,
    sizes: ["S", "M", "L"],
    colors: ["Beige", "Navy"],
    shortDescription: "Water-resistant double-breasted trench.",
    description: "The quintessential trench coat crafted from durable, water-resistant cotton gabardine. Detailed with storm flaps, epaulettes, and a buckled belt to cinch the waist."
  },
  {
    id: "6",
    name: "Leather Biker Jacket",
    category: "Men",
    price: 495,
    originalPrice: 595,
    images: [
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80",
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80"
    ],
    rating: 4.9,
    reviewCount: 342,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    shortDescription: "Premium full-grain leather motorcycle jacket.",
    description: "Constructed from supple yet durable full-grain leather that will only get better with age. Features heavy-duty silver hardware, an asymmetric zip fastening, and multiple pockets.",
    isTrending: true
  },
  {
    id: "7",
    name: "Merino Wool Crewneck",
    category: "Men",
    price: 110,
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
      "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800&q=80"
    ],
    rating: 4.7,
    reviewCount: 189,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "Grey", "Black", "Burgundy"],
    shortDescription: "Fine-gauge merino wool sweater.",
    description: "A versatile crewneck sweater knit from extra-fine merino wool. Lightweight, breathable, and naturally temperature-regulating."
  },
  {
    id: "8",
    name: "Slim-Fit Selvedge Jeans",
    category: "Men",
    price: 165,
    images: [
      "https://images.unsplash.com/photo-1542272604-780820bb1b53?w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-780820bb1b53?w=800&q=80"
    ],
    rating: 4.5,
    reviewCount: 421,
    sizes: ["30", "32", "34", "36"],
    colors: ["Indigo", "Black"],
    shortDescription: "Raw selvedge denim woven in Japan.",
    description: "Cut from 13oz raw Japanese selvedge denim, these jeans feature a modern slim fit with a slight taper from the knee down. Built to fade uniquely to your lifestyle."
  },
  {
    id: "9",
    name: "Oxford Cloth Button-Down",
    category: "Men",
    price: 85,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80"
    ],
    rating: 4.6,
    reviewCount: 275,
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Light Blue", "Pink"],
    shortDescription: "Heavyweight cotton oxford shirt.",
    description: "The classic OCBD shirt made from durable, substantial cotton oxford cloth. Features a soft roll collar, chest pocket, and a box pleat at the back.",
    isNew: true
  },
  {
    id: "10",
    name: "Suede Chelsea Boots",
    category: "Men",
    price: 245,
    images: [
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&q=80",
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&q=80"
    ],
    rating: 4.8,
    reviewCount: 112,
    sizes: ["8", "9", "10", "11", "12"],
    colors: ["Camel", "Brown"],
    shortDescription: "Italian suede boots with crepe soles.",
    description: "Crafted in Italy from luxurious calf suede, these Chelsea boots feature elasticated side panels and comfortable, natural crepe rubber soles."
  },
  {
    id: "11",
    name: "Kids' Denim Overalls",
    category: "Kids",
    price: 45,
    images: [
      "https://images.unsplash.com/photo-1519238396265-2ee87bd4362e?w=800&q=80",
      "https://images.unsplash.com/photo-1519238396265-2ee87bd4362e?w=800&q=80"
    ],
    rating: 4.9,
    reviewCount: 88,
    sizes: ["2T", "3T", "4T", "5T"],
    colors: ["Blue"],
    shortDescription: "Durable and playful denim overalls.",
    description: "Made from soft, stretch cotton denim, these classic overalls are perfect for active kids. Features adjustable straps and plenty of pockets."
  },
  {
    id: "12",
    name: "Striped Cotton Tee",
    category: "Kids",
    price: 25,
    images: [
      "https://images.unsplash.com/photo-1522771930-78848d92871d?w=800&q=80",
      "https://images.unsplash.com/photo-1522771930-78848d92871d?w=800&q=80"
    ],
    rating: 4.6,
    reviewCount: 145,
    sizes: ["S", "M", "L"],
    colors: ["Navy/White", "Red/White"],
    shortDescription: "Soft, everyday striped t-shirt.",
    description: "A comfortable, breathable 100% organic cotton t-shirt with classic Breton stripes."
  },
  {
    id: "13",
    name: "Pleated Midi Skirt",
    category: "Women",
    price: 135,
    images: [
      "https://images.unsplash.com/photo-1583496661160-c588c4b9fb39?w=800&q=80",
      "https://images.unsplash.com/photo-1583496661160-c588c4b9fb39?w=800&q=80"
    ],
    rating: 4.4,
    reviewCount: 92,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Beige", "Black"],
    shortDescription: "Elegant accordion-pleated skirt.",
    description: "Fluid and graceful, this midi skirt features sharp accordion pleats that create beautiful movement as you walk. Sits high on the waist."
  },
  {
    id: "14",
    name: "Textured Knit Polo",
    category: "Men",
    price: 95,
    images: [
      "https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=800&q=80",
      "https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=800&q=80"
    ],
    rating: 4.7,
    reviewCount: 134,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Olive", "Navy"],
    shortDescription: "Vintage-inspired knit polo shirt.",
    description: "A mid-century inspired polo shirt knit from a textured cotton blend. Features a retro collar and a relaxed, drapey fit."
  },
  {
    id: "15",
    name: "Wool Fedora Hat",
    category: "Women",
    price: 65,
    images: [
      "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=800&q=80",
      "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=800&q=80"
    ],
    rating: 4.8,
    reviewCount: 56,
    sizes: ["One Size"],
    colors: ["Camel", "Black"],
    shortDescription: "Structured felt wool fedora.",
    description: "Add a touch of sophistication to any outfit with this classic fedora, crafted from 100% wool felt and finished with a grosgrain ribbon band."
  },
  {
    id: "16",
    name: "Tailored Chinos",
    category: "Men",
    price: 115,
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80"
    ],
    rating: 4.6,
    reviewCount: 198,
    sizes: ["30", "32", "34", "36"],
    colors: ["Beige", "Navy", "Olive"],
    shortDescription: "Versatile stretch-cotton chinos.",
    description: "A smart-casual staple. These chinos are crafted from mid-weight cotton twill with a hint of stretch for comfort."
  },
  {
    id: "17",
    name: "Kids' Rain Jacket",
    category: "Kids",
    price: 55,
    images: [
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80",
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80"
    ],
    rating: 4.7,
    reviewCount: 76,
    sizes: ["S", "M", "L"],
    colors: ["Yellow"],
    shortDescription: "Bright, waterproof rain coat.",
    description: "Keep them dry with this classic yellow raincoat. Features a soft jersey lining, snap-button closure, and deep pockets."
  },
  {
    id: "18",
    name: "Satin Camisole",
    category: "Women",
    price: 75,
    images: [
      "https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=800&q=80",
      "https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=800&q=80"
    ],
    rating: 4.5,
    reviewCount: 110,
    sizes: ["XS", "S", "M", "L"],
    colors: ["White", "Black", "Navy"],
    shortDescription: "Delicate lace-trimmed camisole.",
    description: "A versatile layering piece crafted from smooth satin with delicate eyelash lace trim at the v-neckline."
  },
  {
    id: "19",
    name: "Heavyweight Hoodie",
    category: "Men",
    price: 85,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80"
    ],
    rating: 4.9,
    reviewCount: 312,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Black", "Navy"],
    shortDescription: "Premium loopback cotton hoodie.",
    description: "Built to last from dense 450gsm French terry cotton. Features a double-lined hood, flatlock seams, and a relaxed fit."
  },
  {
    id: "20",
    name: "Cropped Cardigan",
    category: "Women",
    price: 120,
    images: [
      "https://images.unsplash.com/photo-1620956557849-052e434f0c43?w=800&q=80",
      "https://images.unsplash.com/photo-1620956557849-052e434f0c43?w=800&q=80"
    ],
    rating: 4.6,
    reviewCount: 89,
    sizes: ["XS", "S", "M"],
    colors: ["Camel", "White"],
    shortDescription: "Chunky knit cropped cardigan.",
    description: "A cozy, chunky-knit cardigan with a slightly cropped silhouette. Fastens with oversized tortoiseshell buttons."
  },
  {
    id: "21",
    name: "Linen Drawstring Shorts",
    category: "Men",
    price: 65,
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80",
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80"
    ],
    rating: 4.4,
    reviewCount: 67,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "Beige"],
    shortDescription: "Breathable linen summer shorts.",
    description: "The ideal shorts for high summer. Woven from airy 100% linen with a comfortable drawstring waistband."
  },
  {
    id: "22",
    name: "Leather Crossbody Bag",
    category: "Women",
    price: 210,
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80"
    ],
    rating: 4.8,
    reviewCount: 145,
    sizes: ["One Size"],
    colors: ["Black", "Brown"],
    shortDescription: "Minimalist structured leather bag.",
    description: "A sleek, structured crossbody bag made from smooth Italian calf leather. Surprisingly spacious interior with gold-tone hardware."
  },
  {
    id: "23",
    name: "Kids' Knit Sweater",
    category: "Kids",
    price: 40,
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80"
    ],
    rating: 4.7,
    reviewCount: 54,
    sizes: ["2T", "3T", "4T", "5T"],
    colors: ["Grey", "Navy"],
    shortDescription: "Warm and soft cotton-blend sweater.",
    description: "A cozy knit sweater featuring a classic cable knit pattern. Made from a soft, itch-free cotton blend."
  },
  {
    id: "24",
    name: "Double-Breasted Wool Coat",
    category: "Men",
    price: 395,
    originalPrice: 495,
    images: [
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80",
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?w=800&q=80"
    ],
    rating: 4.9,
    reviewCount: 88,
    sizes: ["M", "L", "XL"],
    colors: ["Navy", "Camel"],
    shortDescription: "Elegant wool-cashmere blend overcoat.",
    description: "A formidable winter coat tailored from a heavy wool-cashmere blend. Features wide peak lapels and a sharp double-breasted closure."
  },
  {
    id: "25",
    name: "Silk Scarf",
    category: "Women",
    price: 55,
    images: [
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80",
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80"
    ],
    rating: 4.6,
    reviewCount: 42,
    sizes: ["One Size"],
    colors: ["Multi"],
    shortDescription: "Printed 100% silk square scarf.",
    description: "A vibrant, printed silk scarf that can be worn around the neck, tied in the hair, or attached to your favorite handbag."
  }
];
