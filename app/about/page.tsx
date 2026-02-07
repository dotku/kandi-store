import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            The story behind Kandi Creations and the passion that drives every
            bead.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Creator Image */}
            <div className="aspect-square relative rounded-2xl overflow-hidden">
              <Image
                src="/images/about-hero.png"
                alt="Hands crafting a colorful Kandi star"
                fill
                className="object-cover"
              />
            </div>

            {/* Text */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Hello, I&apos;m the Creator!
              </h2>
              <p className="text-gray-600 mb-4">
                Welcome to Kandi Creations! I started making Kandi as a way to
                express my creativity and share the joy of rave culture with
                others.
              </p>
              <p className="text-gray-600 mb-4">
                What began as a hobby making simple bracelets for friends has
                grown into a passion for creating intricate 3D Kandi stars,
                elaborate cuffs, and unique pieces that bring smiles to faces at
                festivals and beyond.
              </p>
              <p className="text-gray-600">
                Every piece I create is made with love, patience, and attention
                to detail. I believe that Kandi is more than just jewelry—it&apos;s
                a way to connect with others and spread positive energy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            What Makes My Work Special
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎨</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">100% Custom</h3>
              <p className="text-gray-600">
                Every piece is made to order based on your vision. No two
                creations are exactly alike.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Quality Materials</h3>
              <p className="text-gray-600">
                I use high-quality pony beads, strong elastic cord, and
                premium materials for lasting durability.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">❤️</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Made With Love</h3>
              <p className="text-gray-600">
                Hours of careful work go into each piece. I take pride in every
                bead I place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div className="border-b pb-6">
              <h3 className="font-semibold text-lg mb-2">
                How long does it take to make a custom piece?
              </h3>
              <p className="text-gray-600">
                Depending on complexity, most pieces take 1-2 weeks to complete.
                Intricate 3D stars may take longer. I&apos;ll give you an estimate
                when we discuss your order.
              </p>
            </div>

            <div className="border-b pb-6">
              <h3 className="font-semibold text-lg mb-2">
                Why are custom pieces $300+?
              </h3>
              <p className="text-gray-600">
                Custom Kandi art requires significant time, skill, and
                materials. A complex 3D star can take 20+ hours of work.
                The price reflects the artistry and craftsmanship involved.
              </p>
            </div>

            <div className="border-b pb-6">
              <h3 className="font-semibold text-lg mb-2">
                Do you ship internationally?
              </h3>
              <p className="text-gray-600">
                Yes! I ship worldwide. International shipping costs vary by
                location and will be calculated when we finalize your order.
              </p>
            </div>

            <div className="border-b pb-6">
              <h3 className="font-semibold text-lg mb-2">
                Can I request specific patterns or themes?
              </h3>
              <p className="text-gray-600">
                Absolutely! That&apos;s what custom orders are all about. Share your
                ideas, reference images, or themes, and I&apos;ll work with you to
                bring your vision to life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Together?</h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Let&apos;s make something beautiful. Share your vision and I&apos;ll craft a
            unique piece just for you.
          </p>
          <Link
            href="/custom-order"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 hover:text-purple-700 transition-colors"
          >
            Start Your Custom Order
          </Link>
        </div>
      </section>
    </>
  );
}
