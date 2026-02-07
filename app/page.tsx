import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/products";
import Link from "next/link";

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <Hero />

      {/* Featured Products Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Creations
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Check out some of our most popular custom pieces. Each one is
              handcrafted with care and attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-700 transition-colors"
            >
              View All Creations
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Custom Order CTA Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Want Something Unique?
            </h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8 text-lg">
              Every piece I create is custom-made to your specifications. Tell
              me your vision, and I&apos;ll bring it to life with beads and love.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-6 text-sm">
              <div className="bg-white/20 px-4 py-2 rounded-full">
                <span className="opacity-80">Bracelets</span> <span className="font-bold">$25+</span>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-full">
                <span className="opacity-80">Cuffs</span> <span className="font-bold">$100+</span>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-full">
                <span className="opacity-80">3D Stars</span> <span className="font-bold">$300+</span>
              </div>
            </div>
            <Link
              href="/custom-order"
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 hover:text-purple-700 transition-colors"
            >
              Request Custom Order
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Getting your custom Kandi piece is easy. Here&apos;s the process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">1. Share Your Vision</h3>
              <p className="text-gray-600">
                Fill out the custom order form with your design ideas, colors,
                and size preferences.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">2. Design & Create</h3>
              <p className="text-gray-600">
                I&apos;ll work with you to finalize the design and then handcraft
                your unique piece.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">3. Receive & Shine</h3>
              <p className="text-gray-600">
                Your custom Kandi creation is shipped to you, ready to wear and
                show off!
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
