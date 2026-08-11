import React, { useState } from "react";
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { user } = useAuth();
  const userId = user?.openId || "guest-user";
  const utils = trpc.useUtils();

  const { data: cartItems = [], isLoading } = trpc.store.getCart.useQuery({ userId });

  const updateQtyMutation = trpc.store.updateCartQuantity.useMutation({
    onSuccess: () => {
      utils.store.getCart.invalidate({ userId });
    },
  });

  const removeMutation = trpc.store.removeFromCart.useMutation({
    onSuccess: () => {
      utils.store.getCart.invalidate({ userId });
      toast.success("Item removed from cart");
    },
  });

  const createOrderMutation = trpc.store.createOrder.useMutation({
    onSuccess: (res) => {
      utils.store.getCart.invalidate({ userId });
      toast.success(`Order #${res.orderNumber} placed successfully!`);
      setIsCheckingOut(false);
      setCheckoutSuccess(res.orderNumber);
    },
  });

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState<string | null>(null);
  const [shippingForm, setShippingForm] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "Lahore",
    postalCode: "",
  });

  const subtotal = cartItems.reduce((acc, item) => acc + (Number(item.product.price) * item.quantity), 0);
  const shippingFee = subtotal > 0 ? 500 : 0;
  const total = subtotal + (subtotal > 0 ? shippingFee : 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingForm.fullName || !shippingForm.phone || !shippingForm.address) {
      toast.error("Please fill in all required shipping details.");
      return;
    }

    createOrderMutation.mutate({
      userId,
      totalAmount: total.toFixed(2),
      shippingDetails: shippingForm,
      items: cartItems,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="px-6 py-6 border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <h2 className="font-serif text-lg tracking-[0.15s] uppercase">Shopping Bag ({cartItems.length})</h2>
            </div>
            <button onClick={onClose} className="p-1 hover:opacity-60 transition-opacity">
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Checkout Success View */}
          {checkoutSuccess ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center text-black font-serif text-2xl">
                ✓
              </div>
              <h3 className="font-serif text-2xl tracking-wide">Order Placed</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Thank you for shopping with Effat Collection. Your order reference is <span className="font-semibold text-black">#{checkoutSuccess}</span>. Cash on Delivery (COD) / Bank Transfer instructions have been sent.
              </p>
              <button
                onClick={() => { setCheckoutSuccess(null); onClose(); }}
                className="w-full py-3 bg-black text-white text-xs uppercase tracking-[0.2em] font-medium"
              >
                Continue Shopping
              </button>
            </div>
          ) : isCheckingOut ? (
            /* Checkout Form */
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <h3 className="text-xs uppercase tracking-[0.2em] font-medium">Shipping Details</h3>
                <button 
                  onClick={() => setIsCheckingOut(false)}
                  className="text-xs text-neutral-500 hover:text-black underline"
                >
                  Back to Bag
                </button>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={shippingForm.fullName}
                    onChange={e => setShippingForm({...shippingForm, fullName: e.target.value})}
                    className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={shippingForm.email}
                    onChange={e => setShippingForm({...shippingForm, email: e.target.value})}
                    className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 300 1234567"
                    value={shippingForm.phone}
                    onChange={e => setShippingForm({...shippingForm, phone: e.target.value})}
                    className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Delivery Address *</label>
                  <textarea
                    required
                    rows={2}
                    value={shippingForm.address}
                    onChange={e => setShippingForm({...shippingForm, address: e.target.value})}
                    className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.city}
                      onChange={e => setShippingForm({...shippingForm, city: e.target.value})}
                      className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Postal Code</label>
                    <input
                      type="text"
                      value={shippingForm.postalCode}
                      onChange={e => setShippingForm({...shippingForm, postalCode: e.target.value})}
                      className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-200 space-y-2">
                  <div className="flex justify-between text-xs text-neutral-600">
                    <span>Subtotal</span>
                    <span>PKR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-neutral-600">
                    <span>Shipping (Pakistan)</span>
                    <span>PKR {shippingFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium text-black pt-2 border-t border-neutral-100">
                    <span>Total</span>
                    <span>PKR {total.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={createOrderMutation.isPending}
                  className="w-full py-3.5 bg-black text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-neutral-800 transition-colors mt-4 flex items-center justify-center space-x-2"
                >
                  <span>{createOrderMutation.isPending ? "Processing..." : "Place Order (COD)"}</span>
                </button>
              </form>
            </div>
          ) : (
            /* Cart Items List */
            <>
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-neutral-500">
                    <ShoppingBag size={48} strokeWidth={1} />
                    <p className="text-xs uppercase tracking-widest">Your shopping bag is empty.</p>
                    <button
                      onClick={onClose}
                      className="px-6 py-2 bg-black text-white text-[10px] uppercase tracking-[0.2em]"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => {
                    let images: string[] = [];
                    try {
                      images = JSON.parse(item.product.images);
                    } catch {
                      images = [item.product.images];
                    }

                    return (
                      <div key={item.id} className="flex space-x-4 pb-6 border-b border-neutral-100">
                        <img
                          src={images[0]}
                          alt={item.product.name}
                          className="w-20 h-24 object-cover object-top bg-neutral-100"
                        />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="font-serif text-sm tracking-wide text-black">{item.product.name}</h4>
                              <button
                                onClick={() => removeMutation.mutate({ id: item.id })}
                                className="text-neutral-400 hover:text-black transition-colors"
                              >
                                <Trash2 size={15} strokeWidth={1.5} />
                              </button>
                            </div>
                            <div className="text-[11px] text-neutral-500 mt-1 flex space-x-3">
                              <span>Variant: <strong className="text-neutral-800">{item.variant}</strong></span>
                              <span>Size: <strong className="text-neutral-800">{item.size}</strong></span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center border border-neutral-200">
                              <button
                                onClick={() => updateQtyMutation.mutate({ id: item.id, quantity: item.quantity - 1 })}
                                className="p-1 hover:bg-neutral-100 text-neutral-600"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="px-3 text-xs font-sans">{item.quantity}</span>
                              <button
                                onClick={() => updateQtyMutation.mutate({ id: item.id, quantity: item.quantity + 1 })}
                                className="p-1 hover:bg-neutral-100 text-neutral-600"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <span className="text-xs font-medium text-black">
                              PKR {(Number(item.product.price) * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer Checkout Summary */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-neutral-200 bg-neutral-50 space-y-4">
                  <div className="flex justify-between text-xs text-neutral-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-black">PKR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-neutral-600">
                    <span>Estimated Shipping</span>
                    <span className="font-medium text-black">PKR {shippingFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium text-black pt-3 border-t border-neutral-200">
                    <span>Total</span>
                    <span>PKR {total.toLocaleString()}</span>
                  </div>
                  <button
                    onClick={() => setIsCheckingOut(true)}
                    className="w-full py-3.5 bg-black text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-neutral-800 transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
