import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById, products } from "@/lib/products";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.name} | Kandi Creations`,
    description: product.description,
  };
}

const categoryGradients = {
  stars: "from-purple-400 via-pink-400 to-yellow-300",
  bracelets: "from-blue-400 via-teal-400 to-green-300",
  cuffs: "from-orange-400 via-pink-400 to-purple-400",
};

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
    "neon pink": "#ff1493",
    "neon green": "#39ff14",
    "neon yellow": "#ffff00",
  };
  return colorMap[colorName.toLowerCase()] || "#d1d5db";
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const categoryLabels = {
    stars: "Kandi Star",
    bracelets: "Bracelet",
    cuffs: "Cuff",
  };

  const hasRealImage =
    product.image &&
    !product.image.includes("unsplash") &&
    !product.image.includes("placeholder");

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-purple-600">
              Home
            </Link>
            <span>/</span>
            <Link href="/gallery" className="hover:text-purple-600">
              Gallery
            </Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Image */}
            <div
              className={`aspect-square rounded-2xl overflow-hidden bg-gradient-to-br ${categoryGradients[product.category]} relative`}
            >
              {hasRealImage ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-9xl text-white/80">
                    {product.category === "stars"
                      ? "⭐"
                      : product.category === "cuffs"
                        ? "💎"
                        : "📿"}
                  </span>
                </div>
              )}
              <div className="absolute top-4 left-4">
                <span className="bg-purple-600 text-white text-sm px-4 py-1.5 rounded-full">
                  {categoryLabels[product.category]}
                </span>
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              <div className="text-3xl font-bold text-purple-600 mb-6">
                ${product.price}
              </div>

              <p className="text-gray-600 text-lg mb-8">{product.description}</p>

              {/* Colors */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-3">Colors</h3>
                <div className="flex items-center gap-3 flex-wrap">
                  {product.colors.map((color, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span
                        className="w-6 h-6 rounded-full border-2 border-gray-200"
                        style={{ backgroundColor: getColorHex(color) }}
                      />
                      <span className="text-sm text-gray-600 capitalize">
                        {color}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-3">Features</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Handcrafted with premium pony beads
                  </li>
                  <li className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Durable elastic cord construction
                  </li>
                  <li className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Custom sizing available
                  </li>
                  <li className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Made with love in the USA
                  </li>
                </ul>
              </div>

              {/* CTA */}
              <div className="mt-auto space-y-4">
                <Link
                  href={`/custom-order?product=${encodeURIComponent(product.name)}`}
                  className="block w-full bg-purple-600 text-white text-center py-4 px-6 rounded-full font-semibold text-lg hover:bg-purple-700 transition-colors"
                >
                  Order This Design
                </Link>
                <p className="text-center text-sm text-gray-500">
                  Want customizations? Colors, size, or design changes are welcome!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            More {categoryLabels[product.category]}s
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products
              .filter((p) => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/gallery/${relatedProduct.id}`}
                  className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className={`aspect-square bg-gradient-to-br ${categoryGradients[relatedProduct.category]} relative`}
                  >
                    {relatedProduct.image &&
                    !relatedProduct.image.includes("placeholder") ? (
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover"
                        sizes="25vw"
                      />
                    ) : null}
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-gray-900 text-sm truncate">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-purple-600 font-semibold">
                      ${relatedProduct.price}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
