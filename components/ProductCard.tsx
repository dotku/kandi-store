import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

const categoryGradients = {
  stars: "from-purple-400 via-pink-400 to-yellow-300",
  bracelets: "from-blue-400 via-teal-400 to-green-300",
  cuffs: "from-orange-400 via-pink-400 to-purple-400",
};

const categoryIcons = {
  stars: (
    <svg className="w-20 h-20 text-white/80" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  bracelets: (
    <svg className="w-20 h-20 text-white/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
    </svg>
  ),
  cuffs: (
    <svg className="w-20 h-20 text-white/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="8" width="18" height="8" rx="4" />
      <circle cx="7" cy="12" r="1.5" fill="currentColor" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="17" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
};

export default function ProductCard({ product }: ProductCardProps) {
  const categoryLabels = {
    stars: "Kandi Star",
    bracelets: "Bracelet",
    cuffs: "Cuff",
  };

  const hasRealImage = product.image && !product.image.includes("unsplash") && !product.image.includes("placeholder");

  return (
    <Link
      href={`/gallery/${product.id}`}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group block"
    >
      {/* Product Image */}
      <div className={`aspect-square relative overflow-hidden bg-gradient-to-br ${categoryGradients[product.category]}`}>
        {hasRealImage ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            {categoryIcons[product.category]}
          </div>
        )}
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-purple-600 text-white text-xs px-3 py-1 rounded-full">
            {categoryLabels[product.category]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-gray-900">
            {product.name}
          </h3>
          <span className="text-lg font-bold text-purple-600">
            ${product.price}
          </span>
        </div>
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
          {product.description}
        </p>

        {/* Color dots */}
        <div className="flex items-center gap-1 flex-wrap">
          {product.colors.slice(0, 5).map((color, index) => (
            <span
              key={index}
              className="w-4 h-4 rounded-full border border-gray-300"
              style={{
                backgroundColor: getColorHex(color),
              }}
              title={color}
            />
          ))}
          {product.colors.length > 5 && (
            <span className="text-xs text-gray-500">
              +{product.colors.length - 5}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function getColorHex(colorName: string): string {
  const colorMap: Record<string, string> = {
    red: "#ef4444",
    orange: "#f97316",
    yellow: "#eab308",
    green: "#22c55e",
    blue: "#3b82f6",
    purple: "#a855f7",
    pink: "#ec4899",
    teal: "#14b8a6",
    white: "#ffffff",
    black: "#1f2937",
    silver: "#9ca3af",
    rainbow: "linear-gradient(90deg, #ef4444, #f97316, #eab308, #22c55e, #3b82f6, #a855f7)",
    "neon pink": "#ff1493",
    "neon green": "#39ff14",
    "neon yellow": "#ffff00",
  };
  return colorMap[colorName.toLowerCase()] || "#d1d5db";
}
