import React from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const { data: products = [], isLoading } = trpc.store.getProducts.useQuery();

  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      
      {/* Dual-Category Hero Split Layout */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] grid grid-cols-1 lg:grid-cols-2 border-b border-neutral-200">
        
        {/* Left Column: The Formal Wear Edit */}
        <div className="relative group overflow-hidden flex flex-col justify-end p-8 sm:p-16 border-b lg:border-b-0 lg:border-r border-neutral-200 bg-neutral-900">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1400&q=80"
              alt="The Formal Wear Edit"
              className="w-full h-full object-cover object-top opacity-75 transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          </div>

          <div className="relative z-10 space-y-4 max-w-lg text-white">
            <span className="text-[10px] tracking-[0.3em] uppercase font-medium text-neutral-300">
              Couture Edit
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl tracking-[0.05em] font-normal leading-tight">
              The Formal Wear Edit
            </h1>
            <p className="text-xs sm:text-sm text-neutral-300 font-sans tracking-wide leading-relaxed font-light">
              Opulent raw silks, intricate zardozi, and hand-embellished organza crafted for majestic celebrations.
            </p>
            <div className="pt-4">
              <Link
                href="/collection?category=Luxury+Formals"
                className="inline-flex items-center space-x-3 text-xs uppercase tracking-[0.25em] font-medium text-white pb-1 border-b border-white hover:opacity-75 transition-opacity"
              >
                <span>Explore Formals</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: The Lawn Suit Collection */}
        <div className="relative group overflow-hidden flex flex-col justify-end p-8 sm:p-16 bg-neutral-100">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80"
              alt="The Lawn Suit Collection"
              className="w-full h-full object-cover object-top opacity-85 transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </div>

          <div className="relative z-10 space-y-4 max-w-lg text-white">
            <span className="text-[10px] tracking-[0.3em] uppercase font-medium text-neutral-200">
              Summer Luxury
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-[0.05em] font-normal leading-tight">
              The Lawn Suit Collection
            </h2>
            <p className="text-xs sm:text-sm text-neutral-200 font-sans tracking-wide leading-relaxed font-light">
              Breathable Pima lawn adorned with delicate schiffli embroidery and ethereal printed silk dupattas.
            </p>
            <div className="pt-4">
              <Link
                href="/collection?category=Lawn+Collection"
                className="inline-flex items-center space-x-3 text-xs uppercase tracking-[0.25em] font-medium text-white pb-1 border-b border-white hover:opacity-75 transition-opacity"
              >
                <span>Explore Lawn</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* Brand Ethos / Statement Banner */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center space-y-6">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-medium">
          Editorial Philosophy
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl text-neutral-900 leading-snug font-normal tracking-wide">
          "Effat Collection embodies the pinnacle of Pakistani luxury couture, merging heritage craftsmanship with uncompromising minimalist elegance."
        </h2>
        <div className="pt-2">
          <Link
            href="/about"
            className="text-xs uppercase tracking-[0.25em] font-medium text-black pb-1 border-b border-black hover:opacity-60 transition-opacity"
          >
            Discover Our Story
          </Link>
        </div>
      </section>

      {/* Featured Products Grid (4-column desktop, 2-column mobile) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-neutral-200">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
          <div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-medium">Curated Selection</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-neutral-900 mt-1">Featured Masterpieces</h3>
          </div>
          <Link
            href="/collection"
            className="mt-4 sm:mt-0 text-xs uppercase tracking-[0.2em] font-medium text-black pb-1 border-b border-black hover:opacity-60 transition-opacity"
          >
            View All Collections
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[3/4] bg-neutral-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Editorial Banner Section */}
      <section className="relative py-32 my-12 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-45">
          <img
            src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1600&q=80"
            alt="Editorial Campaign"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center space-y-6">
          <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-300 font-medium">
            SS '26 Lookbook
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-wide">
            The Stitched & Unstitched Edit
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 font-sans tracking-wider max-w-xl mx-auto">
            Experience bespoke tailoring or customize your own silhouette with our immaculate unstitched fabric lengths.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-6">
            <Link
              href="/collection?variant=Stitched"
              className="px-8 py-3.5 bg-white text-black text-xs uppercase tracking-[0.2em] font-medium hover:bg-neutral-100 transition-colors"
            >
              Shop Stitched
            </Link>
            <Link
              href="/collection?variant=Unstitched"
              className="px-8 py-3.5 border border-white text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-white hover:text-black transition-colors"
            >
              Shop Unstitched
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
