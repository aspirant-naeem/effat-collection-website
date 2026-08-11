import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, ShoppingBag, Menu, X, User as UserIcon, Shield } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";

interface HeaderProps {
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export function Header({ onOpenCart, onOpenSearch }: HeaderProps) {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  // Get cart count
  const userId = user?.openId || "guest-user";
  const { data: cartItems = [] } = trpc.store.getCart.useQuery({ userId });
  const { data: wishlistItems = [] } = trpc.store.getWishlist.useQuery({ userId });

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Left / Mobile menu toggle */}
          <div className="flex items-center lg:w-1/3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-black hover:opacity-75 transition-opacity"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8 text-xs tracking-[0.2em] font-medium uppercase text-neutral-800">
              <Link href="/collection?category=Luxury+Formals" className="hover:text-black transition-colors pb-1 border-b border-transparent hover:border-black">
                Luxury Formals
              </Link>
              <Link href="/collection?category=Lawn+Collection" className="hover:text-black transition-colors pb-1 border-b border-transparent hover:border-black">
                Lawn Collection
              </Link>
              <Link href="/collection?variant=Stitched" className="hover:text-black transition-colors pb-1 border-b border-transparent hover:border-black">
                Stitched
              </Link>
              <Link href="/collection?variant=Unstitched" className="hover:text-black transition-colors pb-1 border-b border-transparent hover:border-black">
                Unstitched
              </Link>
              <Link href="/about" className="hover:text-black transition-colors pb-1 border-b border-transparent hover:border-black">
                About Us
              </Link>
            </nav>
          </div>

          {/* Centered Brand Logo */}
          <div className="text-center lg:w-1/3">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl sm:text-3xl tracking-[0.25em] font-normal text-black uppercase">
                Effat Collection
              </span>
            </Link>
          </div>

          {/* Right Icon Outlines */}
          <div className="flex items-center justify-end space-x-5 lg:w-1/3 text-neutral-900">
            <button
              onClick={onOpenSearch}
              className="p-1.5 hover:opacity-60 transition-opacity"
              title="Search"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>

            <Link href="/wishlist" className="p-1.5 hover:opacity-60 transition-opacity relative" title="Wishlist">
              <Heart size={18} strokeWidth={1.5} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-sans">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <button
              onClick={onOpenCart}
              className="p-1.5 hover:opacity-60 transition-opacity relative"
              title="Cart"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-sans">
                  {totalCartCount}
                </span>
              )}
            </button>

            {isAuthenticated ? (
              <div className="hidden sm:flex items-center space-x-3 ml-2 pl-2 border-l border-neutral-200">
                {user?.role === 'admin' && (
                  <Link href="/admin" className="p-1.5 hover:opacity-60 text-black" title="Admin Panel">
                    <Shield size={18} strokeWidth={1.5} />
                  </Link>
                )}
                <Link href="/account" className="text-xs uppercase tracking-widest font-medium text-neutral-800 hover:underline">
                  Account
                </Link>
              </div>
            ) : (
              <button
                onClick={() => startLogin()}
                className="hidden sm:flex items-center space-x-1 text-xs uppercase tracking-widest font-medium text-neutral-800 hover:opacity-60 ml-2 pl-2 border-l border-neutral-200"
              >
                <UserIcon size={16} strokeWidth={1.5} />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-neutral-200 shadow-xl py-8 px-6 transition-all">
            <nav className="flex flex-col space-y-6 text-sm tracking-[0.2em] uppercase text-neutral-900 font-medium text-center">
              <Link href="/collection?category=Luxury+Formals" onClick={() => setMobileMenuOpen(false)}>
                Luxury Formals
              </Link>
              <Link href="/collection?category=Lawn+Collection" onClick={() => setMobileMenuOpen(false)}>
                Lawn Collection
              </Link>
              <Link href="/collection?variant=Stitched" onClick={() => setMobileMenuOpen(false)}>
                Stitched
              </Link>
              <Link href="/collection?variant=Unstitched" onClick={() => setMobileMenuOpen(false)}>
                Unstitched
              </Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
                About Us
              </Link>
              
              <div className="pt-6 border-t border-neutral-200 flex flex-col space-y-4 items-center">
                {isAuthenticated ? (
                  <>
                    {user?.role === 'admin' && (
                      <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 text-xs">
                        <Shield size={16} />
                        <span>Admin Panel</span>
                      </Link>
                    )}
                    <Link href="/account" onClick={() => setMobileMenuOpen(false)} className="text-xs">
                      My Account & Orders
                    </Link>
                  </>
                ) : (
                  <button
                    onClick={() => { setMobileMenuOpen(false); startLogin(); }}
                    className="text-xs uppercase tracking-widest font-medium py-2 px-6 bg-black text-white w-full"
                  >
                    Sign In / Register
                  </button>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
