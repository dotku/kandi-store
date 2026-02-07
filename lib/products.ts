export interface Product {
  id: string;
  name: string;
  description: string;
  category: "stars" | "bracelets" | "cuffs";
  image: string;
  colors: string[];
  price: number;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "3D Rainbow Star",
    description: "A stunning 12-point 3D Kandi star with rainbow gradient pony beads. Approximately 6 inches across. Takes 15+ hours to craft.",
    category: "stars",
    image: "/images/rainbow-star.png",
    colors: ["red", "orange", "yellow", "green", "blue", "purple"],
    price: 350,
    featured: true,
  },
  {
    id: "2",
    name: "Galaxy Glow Star",
    description: "Deep purple and blue 3D star with glow-in-the-dark accent beads. Glows bright under blacklight! 8-point design, 5 inches.",
    category: "stars",
    image: "/images/galaxy-star.png",
    colors: ["purple", "blue", "white"],
    price: 400,
    featured: true,
  },
  {
    id: "3",
    name: "Sunset X-Base Cuff",
    description: "Wide 6-row X-base cuff bracelet in warm sunset colors. Fits wrist sizes 6-8 inches. Sturdy construction with reinforced elastic.",
    category: "cuffs",
    image: "/images/sunset-cuff.png",
    colors: ["orange", "pink", "yellow"],
    price: 150,
    featured: true,
  },
  {
    id: "4",
    name: "PLUR Single",
    description: "Classic single-strand Kandi bracelet spelling 'PLUR' with alternating color beads. The perfect rave trading bracelet.",
    category: "bracelets",
    image: "/images/plur-bracelet.png",
    colors: ["blue", "teal", "white"],
    price: 25,
  },
  {
    id: "5",
    name: "UV Reactive Star",
    description: "Bright neon 3D star that GLOWS intensely under blacklight. Made with UV-reactive pony beads. 6-point design, 4 inches.",
    category: "stars",
    image: "/images/uv-star.png",
    colors: ["neon pink", "neon green", "neon yellow"],
    price: 300,
  },
  {
    id: "6",
    name: "Pastel Dream Cuff",
    description: "Soft pastel pink, blue, and white 8-row cuff with heart pattern weave. Comfortable fit with quality stretch cord.",
    category: "cuffs",
    image: "/images/pastel-cuff.png",
    colors: ["pink", "blue", "white"],
    price: 175,
  },
  {
    id: "7",
    name: "Rainbow Singles Set (5)",
    description: "Set of 5 single-strand rainbow bracelets. Perfect for trading at festivals or wearing stacked. Each unique pattern.",
    category: "bracelets",
    image: "/images/rainbow-set.png",
    colors: ["rainbow"],
    price: 40,
  },
  {
    id: "8",
    name: "Monochrome Star",
    description: "Elegant black and clear 3D star with silver metallic accent beads. Sophisticated design for a unique look. 8-point, 5 inches.",
    category: "stars",
    image: "/images/monochrome-star.png",
    colors: ["black", "silver", "white"],
    price: 325,
  },
];

export const getProductsByCategory = (category: Product["category"]) => {
  return products.filter((product) => product.category === category);
};

export const getFeaturedProducts = () => {
  return products.filter((product) => product.featured);
};

export const getProductById = (id: string) => {
  return products.find((product) => product.id === id);
};
