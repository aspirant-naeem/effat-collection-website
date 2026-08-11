import React, { useState } from "react";
import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Heart, ShoppingBag, Ruler, Check, Truck, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProductDetailProps {
  onOpenCart: () => void;
}

export default function ProductDetail({ onOpenCart }: ProductDetailProps) {
  const [, params] = useRoute("/product/:slug");
  const slug = params?.slug || "";

  const { data: product, isLoading } = trpc.store.getProductBySlug.useQuery({ slug });
  const { user } = useAuth();
  const userId = user?.openId || "guest-user";
  const utils = trpc.useUtils();

  const [selectedVariant, setSelectedVariant] = useState<string>("Stitched");
  const [selectedSize, setSelectedSize] = useState<string>("Medium (M)");
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const { data: wishlist = [] } = trpc.store.getWishlist.useQuery({ userId });
  const isFavorited = product ? wishlist.some(item => item.productId === product.id) : false;

  const toggleWishlistMutation = trpc.store.toggleWishlist.useMutation({
    onSuccess: (res) => {
      utils.store.getWishlist.invalidate({ userId });
      toast.success(res.favorited ? "Added to wishlist" : "Removed from wishlist");
    },
  });

  const addToCartMutation = trpc.store.addToCart.useMutation({
    onSuccess: () => {
      utils.store.getCart.invalidate({ userId });
      toast.success("Added to shopping bag successfully");
      onOpenCart();
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="font-serif text-2xl">Product Not Found</h2>
        <p className="text-xs text-neutral-500 uppercase tracking-widest">The luxury item you are looking for does not exist.</p>
      </div>
    );
  }

  let images: string[] = [];
  try {
    images = JSON.parse(product.images);
  } catch {
    images = [product.images];
  }

  const handleAddToCart = () => {
    addToCartMutation.mutate({
      userId,
      productId: product.id,
      variant: selectedVariant,
      size: selectedSize,
      quantity: 1,
    });
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Sticky Multi-Image Vertical Gallery (7 cols) */}
          <div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
            <div className="hidden md:flex flex-col space-y-3 w-24 shrink-0">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`aspect-[3/4] w-full overflow-hidden border transition-all ${
                    activeImageIndex === idx ? "border-black opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>

            <div className="flex-1 aspect-[3/4] bg-neutral-100 relative overflow-hidden">
              <img
                src={images[activeImageIndex] || images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />
              {product.status === "Sold Out" && (
                <div className="absolute top-4 left-4 bg-black text-white text-[10px] uppercase tracking-[0.2em] px-3 py-1">
                  Sold Out
                </div>
              )}
            </div>

            <div className="flex md:hidden space-x-2 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-20 shrink-0 overflow-hidden border ${
                    activeImageIndex === idx ? "border-black" : "border-neutral-200 opacity-60"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-8 lg:sticky lg:top-28 self-start">
            
            <div className="space-y-3 border-b border-neutral-200 pb-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-medium">
                  {product.category}
                </span>
                <button
                  onClick={() => toggleWishlistMutation.mutate({ userId, productId: product.id })}
                  className="flex items-center space-x-1.5 text-xs text-neutral-700 hover:text-black transition-colors"
                >
                  <Heart size={16} strokeWidth={1.5} fill={isFavorited ? "black" : "none"} />
                  <span className="uppercase tracking-widest text-[10px]">{isFavorited ? "Saved" : "Save"}</span>
                </button>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl text-neutral-900 tracking-wide">
                {product.name}
              </h1>

              <div className="flex items-center space-x-3 pt-1">
                <span className="text-lg font-medium text-black">
                  PKR {Number(product.price).toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    PKR {Number(product.originalPrice).toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {/* Variant Selector */}
            <div className="space-y-3">
              <label className="block text-xs uppercase tracking-[0.2em] font-medium text-neutral-800">
                Variant Selection
              </label>
              <div className="grid grid-cols-2 gap-3">
                {["Stitched", "Unstitched"].map((v) => (
                  <button
                    key={v}
                    onClick={() => setSelectedVariant(v)}
                    className={`py-3 text-xs uppercase tracking-[0.2em] font-medium border transition-all flex items-center justify-center space-x-2 ${
                      selectedVariant === v
                        ? "border-black bg-black text-white"
                        : "border-neutral-300 text-neutral-800 hover:border-black"
                    }`}
                  >
                    <span>{v}</span>
                    {selectedVariant === v && <Check size={14} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Dropdown / Selector */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="block text-xs uppercase tracking-[0.2em] font-medium text-neutral-800">
                  Size
                </label>
                <Dialog open={sizeGuideOpen} onOpenChange={setSizeGuideOpen}>
                  <DialogTrigger asChild>
                    <button className="text-[10px] uppercase tracking-widest text-neutral-500 hover:text-black underline flex items-center space-x-1">
                      <Ruler size={13} />
                      <span>Size Guide</span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="bg-white max-w-lg p-8">
                    <DialogHeader>
                      <DialogTitle className="font-serif text-xl tracking-wide uppercase">Effat Collection Size Guide</DialogTitle>
                    </DialogHeader>
                    <div className="mt-4 space-y-4 text-xs text-neutral-600 font-sans leading-relaxed">
                      <p>All measurements are in inches. Custom sizing is available upon request.</p>
                      <table className="w-full border-collapse border border-neutral-200 text-center">
                        <thead>
                          <tr className="bg-neutral-50 border-b border-neutral-200 text-black">
                            <th className="p-2.5 font-medium">Size</th>
                            <th className="p-2.5 font-medium">Chest</th>
                            <th className="p-2.5 font-medium">Waist</th>
                            <th className="p-2.5 font-medium">Hips</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-neutral-200">
                            <td className="p-2.5 font-medium">Small (S)</td>
                            <td className="p-2.5">34"</td>
                            <td className="p-2.5">28"</td>
                            <td className="p-2.5">38"</td>
                          </tr>
                          <tr className="border-b border-neutral-200">
                            <td className="p-2.5 font-medium">Medium (M)</td>
                            <td className="p-2.5">36"</td>
                            <td className="p-2.5">30"</td>
                            <td className="p-2.5">40"</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-medium">Large (L)</td>
                            <td className="p-2.5">38"</td>
                            <td className="p-2.5">32"</td>
                            <td className="p-2.5">42"</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {["Small (S)", "Medium (M)", "Large (L)"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`py-2.5 text-xs tracking-wider border transition-all ${
                      selectedSize === s
                        ? "border-black bg-neutral-900 text-white font-medium"
                        : "border-neutral-300 text-neutral-800 hover:border-black"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Bag CTA */}
            <button
              onClick={handleAddToCart}
              disabled={product.status === "Sold Out" || addToCartMutation.isPending}
              className={`w-full py-4 text-xs uppercase tracking-[0.25em] font-medium flex items-center justify-center space-x-2 transition-colors ${
                product.status === "Sold Out"
                  ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                  : "bg-black text-white hover:bg-neutral-800"
              }`}
            >
              <ShoppingBag size={16} />
              <span>{product.status === "Sold Out" ? "Sold Out" : "Add to Shopping Bag"}</span>
            </button>

            {/* Description & Details Accordion */}
            <div className="pt-2">
              <p className="text-xs text-neutral-600 leading-relaxed font-sans mb-6">
                {product.description}
              </p>

              <Accordion type="single" collapsible className="w-full space-y-2">
                <AccordionItem value="fabric" className="border border-neutral-200 px-4">
                  <AccordionTrigger className="text-xs uppercase tracking-widest font-medium py-3 hover:no-underline">
                    Fabric Details & Care Instructions
                  </AccordionTrigger>
                  <AccordionContent className="text-xs text-neutral-600 space-y-3 pb-4">
                    <div>
                      <strong className="text-black uppercase text-[10px] tracking-wider block mb-1">Fabric Specifications</strong>
                      <p>{product.fabricDetails}</p>
                    </div>
                    <div>
                      <strong className="text-black uppercase text-[10px] tracking-wider block mb-1">Care & Maintenance</strong>
                      <p>{product.careInstructions}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="shipping" className="border border-neutral-200 px-4">
                  <AccordionTrigger className="text-xs uppercase tracking-widest font-medium py-3 hover:no-underline">
                    Delivery & Luxury Packaging
                  </AccordionTrigger>
                  <AccordionContent className="text-xs text-neutral-600 space-y-2 pb-4">
                    <div className="flex items-center space-x-2">
                      <Truck size={14} className="text-neutral-900" />
                      <span>Complimentary delivery across Pakistan within 3-5 working days.</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <ShieldCheck size={14} className="text-neutral-900" />
                      <span>Packaged in signature Effat Collection luxury keepsake boxes.</span>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
