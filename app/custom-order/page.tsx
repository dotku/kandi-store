"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

interface FormData {
  name: string;
  email: string;
  phone: string;
  productType: string;
  colors: string;
  size: string;
  description: string;
}

export default function CustomOrderPage() {
  const searchParams = useSearchParams();
  const productFromUrl = searchParams.get("product");

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    productType: "",
    colors: "",
    size: "",
    description: productFromUrl ? `I'm interested in ordering: ${productFromUrl}` : "",
  });

  useEffect(() => {
    if (productFromUrl) {
      // Auto-detect product type from name
      const lowerName = productFromUrl.toLowerCase();
      let productType = "";
      if (lowerName.includes("star")) productType = "star";
      else if (lowerName.includes("cuff")) productType = "cuff";
      else if (lowerName.includes("bracelet") || lowerName.includes("single")) productType = "bracelet";

      setFormData((prev) => ({
        ...prev,
        productType,
        description: `I'm interested in ordering: ${productFromUrl}`,
      }));
    }
  }, [productFromUrl]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.productType) {
      newErrors.productType = "Please select a product type";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Please describe your custom design";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // In a real app, you would send this to an API
      console.log("Form submitted:", formData);
      setIsSubmitted(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-green-600"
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
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Order Request Received!
          </h2>
          <p className="text-gray-600 mb-6">
            Thank you for your interest in a custom Kandi piece! I&apos;ll review
            your request and get back to you within 24-48 hours.
          </p>
          <a
            href="/"
            className="inline-block bg-purple-600 text-white px-6 py-2 rounded-full font-medium hover:bg-purple-700 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Custom Order</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Ready to create something unique? Fill out the form below and
            I&apos;ll get back to you to discuss your custom Kandi piece.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Pricing Info */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">💎</span>
              <h3 className="font-semibold text-lg text-purple-900">
                Pricing Guide
              </h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-purple-800">
                <span>Single Bracelets</span>
                <span className="font-semibold">$25 - $50</span>
              </div>
              <div className="flex justify-between text-purple-800">
                <span>Bracelet Sets (5 pcs)</span>
                <span className="font-semibold">$40 - $75</span>
              </div>
              <div className="flex justify-between text-purple-800">
                <span>Cuffs (Wide Bracelets)</span>
                <span className="font-semibold">$100 - $200</span>
              </div>
              <div className="flex justify-between text-purple-800">
                <span>3D Kandi Stars</span>
                <span className="font-semibold">$300 - $500</span>
              </div>
            </div>
            <p className="text-purple-600 text-xs mt-4">
              Final pricing depends on complexity, size, and special materials (glow-in-dark, UV reactive, etc.)
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gray-900">
                Contact Information
              </h3>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="(123) 456-7890"
                />
              </div>
            </div>

            {/* Design Details */}
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-semibold text-lg text-gray-900">
                Design Details
              </h3>

              <div>
                <label
                  htmlFor="productType"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Product Type *
                </label>
                <select
                  id="productType"
                  name="productType"
                  value={formData.productType}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                    errors.productType ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select a product type</option>
                  <option value="star">Kandi Star</option>
                  <option value="bracelet">Bracelet (Single)</option>
                  <option value="cuff">Cuff (Wide Bracelet)</option>
                  <option value="other">Other / Custom</option>
                </select>
                {errors.productType && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.productType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="colors"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Preferred Colors
                </label>
                <input
                  type="text"
                  id="colors"
                  name="colors"
                  value={formData.colors}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="e.g., Purple, pink, and white"
                />
              </div>

              <div>
                <label
                  htmlFor="size"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Size / Measurements
                </label>
                <input
                  type="text"
                  id="size"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="e.g., 7 inch wrist"
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Describe Your Vision *
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                    errors.description ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Tell me about your dream Kandi piece! Include any themes, patterns, or inspiration you have in mind."
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.description}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-purple-600 text-white py-3 px-6 rounded-full font-semibold hover:bg-purple-700 transition-colors"
              >
                Submit Order Request
              </button>
              <p className="text-center text-sm text-gray-500 mt-3">
                I&apos;ll respond within 24-48 hours to discuss your order.
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
