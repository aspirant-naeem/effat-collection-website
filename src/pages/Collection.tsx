import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ProductCard } from "@/components/ProductCard";
import { trpc } from "@/lib/trpc";
import { SlidersHorizontal, X } from "lucide-react";

export default function Collection() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const initialCategory = searchParams.get("category") || "All";
  const initialVariant = searchParams.get("variant") || "All";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedVariant, setSelectedVariant] = useState(initialVariant);

  // Sync state if URL search params change
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("category")) setSelectedCategory(params.get("category")!);
    if (params.get("variant")) setSelectedVariant(params.get("variant")!);
  }, [location]);

  const { data: products = [], isLoading } = trpc.store.getProducts.useQuery();

  const filteredProducts = products.filter(p => {
    if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
    if (selectedVariant !== "All" && p.variant !== selectedVariant) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-24">
      
      {/* Collection Header Banner */}
      <div className="bg-neutral-50 border-b border-neutral-200 py-16 px-4 text-center space-y-3">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-medium">Effat Collection</span>
        <h1 className="font-serif text-3xl sm:text-4xl text-neutral-900 tracking-wide">
          {selectedCategory !== "All" ? selectedCategory : "The Complete Luxury Catalog"}
        </h1>
        <p className="text-xs text-neutral-600 max-w-md mx-auto tracking-wider">
          {selectedVariant !== "All" ? `${selectedVariant} Luxury Edition` : "Immaculate formals and lawn suits in stitched and unstitched variants."}
        </p>
      </div>

      {/* Horizontal Filter Bar */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          {/* Category Filters */}
          <div className="flex items-center space-x-2 sm:space-x-6 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 text-xs tracking-widest uppercase">
            <span className="text-neutral-400 mr-2 flex items-center space-x-1">
              <SlidersHorizontal size={14} />
              <span>Category:</span>
            </span>
            {["All", "Luxury Formals", "Lawn Collection"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`pb-1 transition-colors whitespace-nowrap ${
                  selectedCategory === cat 
                    ? "font-medium text-black border-b-2 border-black" 
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Variant Filters (Stitched / Unstitched) */}
          <div className="flex items-center space-x-2 sm:space-x-6 overflow-x-auto w-full md:w-auto text-xs tracking-widest uppercase">
            <span className="text-neutral-400 mr-2">Variant:</span>
            {["All", "Stitched", "Unstitched"].map((v) => (
              <button
                key={v}
                onClick={() => setSelectedVariant(v)}
                className={`pb-1 transition-colors whitespace-nowrap ${
                  selectedVariant === v 
                    ? "font-medium text-black border-b-2 border-black" 
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                {v}
              </button>
            ))}

            {(selectedCategory !== "All" || selectedVariant !== "All") && (
              <button
                onClick={() => { setSelectedCategory("All"); setSelectedVariant("All"); }}
                className="ml-4 text-[10px] text-neutral-400 hover:text-black flex items-center space-x-1 bg-neutral-100 px-2.5 py-1 rounded"
              >
                <X size={12} />
                <span>Reset</span>
              </button>
            )}
          </div>

        </div>
      </div>

      {/* Product Grid (4 columns on desktop, 2 columns on mobile) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex justify-between items-center mb-8 text-xs text-neutral-500 uppercase tracking-widest">
          <span>Showing {filteredProducts.length} masterpieces</span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-[3/4] bg-neutral-100 animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-24 space-y-4">
            <p className="text-xs uppercase tracking-widest text-neutral-500">No products found matching your filter selection.</p>
            <button
              onClick={() => { setSelectedCategory("All"); setSelectedVariant("All"); }}
              className="px-6 py-2.5 bg-black text-white text-[10px] uppercase tracking-[0.2em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
