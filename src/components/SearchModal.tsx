import React, { useState } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: products = [] } = trpc.store.getProducts.useQuery();

  if (!isOpen) return null;

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.variant.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md flex items-start justify-center pt-20 px-4">
      <div className="bg-white w-full max-w-2xl shadow-2xl p-6 sm:p-8 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-neutral-500 hover:text-black transition-colors"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <div className="flex items-center space-x-3 pb-6 border-b border-neutral-200">
          <Search size={22} strokeWidth={1.5} className="text-neutral-400" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search luxury formals, lawn, stitched, unstitched..."
            className="w-full text-base sm:text-lg font-serif bg-transparent outline-none placeholder:text-neutral-400 text-black"
          />
        </div>

        <div className="mt-6 max-h-96 overflow-y-auto space-y-4">
          {searchTerm.trim() === "" ? (
            <div className="text-center py-8 text-xs text-neutral-500 uppercase tracking-widest">
              Type to search Effat Collection catalog
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-8 text-xs text-neutral-500 uppercase tracking-widest">
              No luxury items found matching "{searchTerm}"
            </div>
          ) : (
            filtered.map((product) => {
              let images: string[] = [];
              try {
                images = JSON.parse(product.images);
              } catch {
                images = [product.images];
              }

              return (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-3 hover:bg-neutral-50 transition-colors group border-b border-neutral-100"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={images[0]}
                      alt={product.name}
                      className="w-12 h-16 object-cover object-top"
                    />
                    <div>
                      <h4 className="font-serif text-sm text-black group-hover:underline">{product.name}</h4>
                      <p className="text-[11px] text-neutral-500 uppercase tracking-wider mt-0.5">
                        {product.category} · {product.variant}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-medium text-black">PKR {Number(product.price).toLocaleString()}</span>
                    <div className="flex items-center space-x-1 text-[10px] text-neutral-400 mt-1 uppercase tracking-widest group-hover:text-black">
                      <span>View</span>
                      <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
