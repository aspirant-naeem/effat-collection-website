import React from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { ProductCard } from "@/components/ProductCard";
import { Heart } from "lucide-react";
import { Link } from "wouter";

export default function Wishlist() {
  const { user } = useAuth();
  const userId = user?.openId || "guest-user";

  const { data: wishlistItems = [], isLoading } = trpc.store.getWishlist.useQuery({ userId });

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-24">
      <div className="bg-neutral-50 border-b border-neutral-200 py-16 px-4 text-center space-y-3">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-medium">Personal Collection</span>
        <h1 className="font-serif text-3xl sm:text-4xl text-neutral-900 tracking-wide">My Wishlist</h1>
        <p className="text-xs text-neutral-600 max-w-md mx-auto tracking-wider">
          Saved luxury formals and lawn suits awaiting your selection.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => <div key={i} className="aspect-[3/4] bg-neutral-100 animate-pulse" />)}
          </div>
        ) : wishlistItems.length === 0 ? (
          <div className="text-center py-24 space-y-6">
            <Heart size={48} strokeWidth={1} className="mx-auto text-neutral-400" />
            <h3 className="font-serif text-xl tracking-wide">Your Wishlist is Empty</h3>
            <p className="text-xs text-neutral-500 uppercase tracking-widest max-w-sm mx-auto">
              Explore our collections and click the heart icon on any product to save it to your wishlist.
            </p>
            <Link
              href="/collection"
              className="inline-block px-8 py-3 bg-black text-white text-[10px] uppercase tracking-[0.2em] font-medium"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {wishlistItems.map(item => (
              <ProductCard key={item.id} product={item.product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
