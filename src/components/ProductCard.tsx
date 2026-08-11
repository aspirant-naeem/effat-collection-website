import React, { useState } from "react";
import { Link } from "wouter";
import { Heart } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    slug: string;
    category: string;
    variant: string;
    status: string;
    price: string | number;
    originalPrice?: string | number | null;
    images: string;
    hoverImage?: string | null;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const { user } = useAuth();
  const userId = user?.openId || "guest-user";
  const utils = trpc.useUtils();

  const { data: wishlist = [] } = trpc.store.getWishlist.useQuery({ userId });
  const isFavorited = wishlist.some(item => item.productId === product.id);

  const toggleWishlistMutation = trpc.store.toggleWishlist.useMutation({
    onSuccess: (res) => {
      utils.store.getWishlist.invalidate({ userId });
      if (res.favorited) {
        toast.success("Added to wishlist");
      } else {
        toast.success("Removed from wishlist");
      }
    },
  });

  let images: string[] = [];
  try {
    images = JSON.parse(product.images);
  } catch {
    images = [product.images];
  }

  const primaryImage = images[0] || "";
  const secondaryImage = product.hoverImage || images[1] || primaryImage;

  const [currentImg, setCurrentImg] = useState(primaryImage);

  return (
    <div className="group relative flex flex-col">
      {/* Image container with 3:4 aspect ratio */}
      <div 
        className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 cursor-pointer"
        onMouseEnter={() => setCurrentImg(secondaryImage)}
        onMouseLeave={() => setCurrentImg(primaryImage)}
      >
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={currentImg}
            alt={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Status / Variant Overlays */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1 z-10">
          {product.status === "Sold Out" ? (
            <span className="bg-black text-white text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 font-medium">
              Sold Out
            </span>
          ) : (
            <span className="bg-white/90 backdrop-blur-sm text-black text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 font-medium">
              {product.variant}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlistMutation.mutate({ userId, productId: product.id });
          }}
          className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white backdrop-blur-sm text-black rounded-full shadow-sm transition-all z-10 opacity-0 group-hover:opacity-100"
          title="Wishlist"
        >
          <Heart size={15} strokeWidth={1.5} fill={isFavorited ? "black" : "none"} />
        </button>
      </div>

      {/* Product Details with generous whitespace */}
      <div className="pt-4 pb-2 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1">{product.category}</p>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-sm text-black tracking-wide hover:underline line-clamp-1">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-2 flex items-center space-x-2">
          <span className="text-xs font-medium text-black">
            PKR {Number(product.price).toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-neutral-400 line-through">
              PKR {Number(product.originalPrice).toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
