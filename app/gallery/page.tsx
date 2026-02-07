"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products, Product } from "@/lib/products";

type Category = "all" | Product["category"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const categories: { value: Category; label: string }[] = [
    { value: "all", label: "All" },
    { value: "stars", label: "Kandi Stars" },
    { value: "bracelets", label: "Bracelets" },
    { value: "cuffs", label: "Cuffs" },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Browse through my collection of handcrafted Kandi creations. Each
            piece showcases the love and creativity that goes into every order.
          </p>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  activeCategory === category.value
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Don&apos;t See What You&apos;re Looking For?
          </h2>
          <p className="text-gray-600 mb-6">
            All my pieces are custom-made. Request your own unique design!
          </p>
          <a
            href="/custom-order"
            className="inline-block bg-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors"
          >
            Request Custom Order
          </a>
        </div>
      </section>
    </>
  );
}
