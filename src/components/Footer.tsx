import React, { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thank you for subscribing to Effat Collection updates.");
    setEmail("");
  };

  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 text-neutral-900 pt-20 pb-12 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-neutral-200">
          
          {/* Brand & Editorial intro */}
          <div className="space-y-4 md:col-span-1">
            <h3 className="font-serif text-xl tracking-[0.2em] uppercase">Effat Collection</h3>
            <p className="text-xs text-neutral-600 leading-relaxed font-sans">
              Exquisite Pakistani luxury formals and lawn suits crafted with artisanal precision and timeless editorial minimalism.
            </p>
          </div>

          {/* Navigation / Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-neutral-900">Collections</h4>
            <ul className="space-y-2 text-xs text-neutral-600 tracking-wider">
              <li><Link href="/collection?category=Luxury+Formals" className="hover:text-black transition-colors">Luxury Formals</Link></li>
              <li><Link href="/collection?category=Lawn+Collection" className="hover:text-black transition-colors">Lawn Collection</Link></li>
              <li><Link href="/collection?variant=Stitched" className="hover:text-black transition-colors">Stitched</Link></li>
              <li><Link href="/collection?variant=Unstitched" className="hover:text-black transition-colors">Unstitched</Link></li>
            </ul>
          </div>

          {/* Customer Care & Policies */}
          <div className="space-y-4">
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-neutral-900">Assistance</h4>
            <ul className="space-y-2 text-xs text-neutral-600 tracking-wider">
              <li><Link href="/customer-care" className="hover:text-black transition-colors">Customer Care</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-black transition-colors">Shipping Policy</Link></li>
              <li><Link href="/about" className="hover:text-black transition-colors">About Us</Link></li>
              <li><Link href="/account" className="hover:text-black transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-neutral-900">Newsletter</h4>
            <p className="text-xs text-neutral-600 leading-relaxed font-sans">
              Enter your email for updates, private previews, and new collection releases.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email for updates"
                className="w-full px-3 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-black transition-colors text-black placeholder:text-neutral-400"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-black text-white text-[10px] tracking-[0.25em] uppercase hover:bg-neutral-800 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar with Social Media and Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 tracking-widest font-sans">
          <div className="flex space-x-6 mb-4 sm:mb-0 uppercase text-[10px]">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">Facebook</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">Pinterest</a>
          </div>
          <div>
            © {new Date().getFullYear()} Effat Collection. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
