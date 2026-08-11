import React from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Package, User as UserIcon, LogOut, Shield } from "lucide-react";
import { Link } from "wouter";
import { startLogin } from "@/const";

export default function AccountOrders() {
  const { user, isAuthenticated, logout } = useAuth();
  const userId = user?.openId || "guest-user";

  const { data: orders = [], isLoading } = trpc.store.getUserOrders.useQuery({ userId }, {
    enabled: isAuthenticated
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6 px-4 text-center">
        <UserIcon size={48} strokeWidth={1} className="text-neutral-400" />
        <h2 className="font-serif text-2xl tracking-wide">Customer Account</h2>
        <p className="text-xs text-neutral-500 uppercase tracking-widest max-w-sm">
          Please sign in with your account to view your order history and tracking details.
        </p>
        <button
          onClick={() => startLogin()}
          className="px-8 py-3.5 bg-black text-white text-xs uppercase tracking-[0.2em] font-medium"
        >
          Sign In / Register
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-24">
      <div className="bg-neutral-50 border-b border-neutral-200 py-16 px-4 text-center space-y-3">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-medium">Customer Portal</span>
        <h1 className="font-serif text-3xl sm:text-4xl text-neutral-900 tracking-wide">My Account</h1>
        <p className="text-xs text-neutral-600 max-w-md mx-auto tracking-wider">
          Welcome back, <strong className="text-black">{user?.name}</strong> ({user?.email})
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        
        {/* Quick action bar */}
        <div className="flex justify-between items-center bg-neutral-50 p-4 border border-neutral-200">
          <div className="flex items-center space-x-4">
            <span className="text-xs uppercase tracking-widest font-medium">Role: <strong className="text-black capitalize">{user?.role}</strong></span>
            {user?.role === 'admin' && (
              <Link href="/admin" className="inline-flex items-center space-x-1.5 text-xs text-black underline font-medium">
                <Shield size={14} />
                <span>Admin Panel</span>
              </Link>
            )}
          </div>
          <button
            onClick={() => logout()}
            className="flex items-center space-x-1 text-xs text-red-600 hover:text-red-800 uppercase tracking-widest font-medium"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Order History */}
        <div className="space-y-6">
          <h3 className="font-serif text-xl tracking-wide border-b border-neutral-200 pb-4 flex items-center space-x-2">
            <Package size={20} strokeWidth={1.5} />
            <span>Order History</span>
          </h3>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2].map(i => <div key={i} className="h-24 bg-neutral-100 animate-pulse" />)}
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-16 bg-neutral-50 border border-neutral-200 space-y-3">
              <p className="text-xs text-neutral-500 uppercase tracking-widest">You have not placed any orders yet.</p>
              <Link
                href="/collection"
                className="inline-block px-6 py-2.5 bg-black text-white text-[10px] uppercase tracking-[0.2em]"
              >
                Explore Collections
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map(order => {
                let shipping: any = {};
                let items: any[] = [];
                try {
                  shipping = JSON.parse(order.shippingDetails);
                  items = JSON.parse(order.items);
                } catch {}

                return (
                  <div key={order.id} className="border border-neutral-200 p-6 space-y-4 bg-white shadow-sm">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-100 pb-4 text-xs">
                      <div>
                        <span className="font-serif text-sm font-semibold">Order #{order.orderNumber}</span>
                        <p className="text-neutral-500 mt-0.5">{new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}</p>
                      </div>
                      <div className="mt-2 sm:mt-0 flex items-center space-x-4">
                        <span className="px-3 py-1 bg-neutral-100 text-black text-[10px] uppercase tracking-widest font-medium rounded-full">
                          {order.status}
                        </span>
                        <span className="font-medium text-sm">PKR {Number(order.totalAmount).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-neutral-600">
                      <div>
                        <strong className="text-black uppercase text-[10px] tracking-wider block mb-1">Shipping Address</strong>
                        <p>{shipping.fullName} · {shipping.phone}</p>
                        <p>{shipping.address}, {shipping.city}</p>
                      </div>
                      <div>
                        <strong className="text-black uppercase text-[10px] tracking-wider block mb-1">Ordered Items ({items.length})</strong>
                        <ul className="space-y-1">
                          {items.map((item: any, idx: number) => (
                            <li key={idx} className="line-clamp-1">
                              {item.quantity}x {item.product?.name} ({item.variant}, {item.size})
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
