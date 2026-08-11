import React, { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Shield, Package, ShoppingCart, DollarSign, Plus, Edit, Trash2, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function AdminPanel() {
  const { user, isAuthenticated } = useAuth();
  const utils = trpc.useUtils();

  const { data: stats, isLoading: statsLoading } = trpc.store.getAdminStats.useQuery();
  const { data: products = [], isLoading: productsLoading } = trpc.store.getProducts.useQuery();
  const { data: orders = [], isLoading: ordersLoading } = trpc.store.getAllOrdersAdmin.useQuery();

  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);

  const [formState, setFormState] = useState({
    name: "",
    slug: "",
    category: "Luxury Formals",
    variant: "Stitched",
    status: "In Stock",
    price: "",
    originalPrice: "",
    description: "",
    fabricDetails: "",
    careInstructions: "",
    images: "",
    hoverImage: "",
    isFeatured: false,
  });

  const upsertMutation = trpc.store.upsertProductAdmin.useMutation({
    onSuccess: () => {
      utils.store.getProducts.invalidate();
      utils.store.getAdminStats.invalidate();
      toast.success("Product saved successfully");
      setProductModalOpen(false);
      resetForm();
    },
  });

  const deleteMutation = trpc.store.deleteProductAdmin.useMutation({
    onSuccess: () => {
      utils.store.getProducts.invalidate();
      utils.store.getAdminStats.invalidate();
      toast.success("Product deleted successfully");
    },
  });

  const updateOrderStatusMutation = trpc.store.updateOrderStatusAdmin.useMutation({
    onSuccess: () => {
      utils.store.getAllOrdersAdmin.invalidate();
      toast.success("Order status updated");
    },
  });

  const resetForm = () => {
    setEditingProduct(null);
    setFormState({
      name: "",
      slug: "",
      category: "Luxury Formals",
      variant: "Stitched",
      status: "In Stock",
      price: "",
      originalPrice: "",
      description: "",
      fabricDetails: "",
      careInstructions: "",
      images: "",
      hoverImage: "",
      isFeatured: false,
    });
  };

  const handleOpenEdit = (p: any) => {
    setEditingProduct(p);
    setFormState({
      name: p.name,
      slug: p.slug,
      category: p.category,
      variant: p.variant,
      status: p.status,
      price: p.price,
      originalPrice: p.originalPrice || "",
      description: p.description || "",
      fabricDetails: p.fabricDetails || "",
      careInstructions: p.careInstructions || "",
      images: p.images,
      hoverImage: p.hoverImage || "",
      isFeatured: p.isFeatured,
    });
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    upsertMutation.mutate({
      id: editingProduct ? editingProduct.id : undefined,
      ...formState,
      originalPrice: formState.originalPrice ? formState.originalPrice : null,
    });
  };

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4 px-4 text-center">
        <Shield size={48} strokeWidth={1} className="text-neutral-400" />
        <h2 className="font-serif text-2xl tracking-wide">Admin Access Required</h2>
        <p className="text-xs text-neutral-500 uppercase tracking-widest max-w-sm">
          You must be signed in with an administrator account to access the Effat Collection management panel.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-24">
      <div className="bg-neutral-900 text-white py-16 px-4 text-center space-y-3">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-400 font-medium">Management Portal</span>
        <h1 className="font-serif text-3xl sm:text-4xl tracking-wide">Effat Collection Admin</h1>
        <p className="text-xs text-neutral-300 max-w-md mx-auto tracking-wider">
          Manage luxury catalog inventory, variant pricing, and customer orders.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-neutral-50 border border-neutral-200 p-6 flex items-center space-x-4">
            <Package size={24} strokeWidth={1.5} className="text-neutral-700" />
            <div>
              <p className="text-[10px] uppercase tracking-widest text-neutral-500">Total Products</p>
              <h4 className="font-serif text-2xl mt-1">{stats?.totalProducts || 0}</h4>
            </div>
          </div>
          <div className="bg-neutral-50 border border-neutral-200 p-6 flex items-center space-x-4">
            <ShoppingCart size={24} strokeWidth={1.5} className="text-neutral-700" />
            <div>
              <p className="text-[10px] uppercase tracking-widest text-neutral-500">Total Orders</p>
              <h4 className="font-serif text-2xl mt-1">{stats?.totalOrders || 0}</h4>
            </div>
          </div>
          <div className="bg-neutral-50 border border-neutral-200 p-6 flex items-center space-x-4">
            <DollarSign size={24} strokeWidth={1.5} className="text-neutral-700" />
            <div>
              <p className="text-[10px] uppercase tracking-widest text-neutral-500">Total Revenue</p>
              <h4 className="font-serif text-2xl mt-1">PKR {(stats?.totalRevenue || 0).toLocaleString()}</h4>
            </div>
          </div>
        </div>

        {/* Navigation Tabs & Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center border-b border-neutral-200 pb-4 space-y-4 sm:space-y-0">
          <div className="flex space-x-6 text-xs uppercase tracking-widest font-medium">
            <button
              onClick={() => setActiveTab("products")}
              className={`pb-2 border-b-2 transition-all ${activeTab === "products" ? "border-black text-black" : "border-transparent text-neutral-400"}`}
            >
              Catalog Products ({products.length})
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`pb-2 border-b-2 transition-all ${activeTab === "orders" ? "border-black text-black" : "border-transparent text-neutral-400"}`}
            >
              Customer Orders ({orders.length})
            </button>
          </div>

          {activeTab === "products" && (
            <Dialog open={productModalOpen} onOpenChange={setProductModalOpen}>
              <DialogTrigger asChild>
                <button
                  onClick={() => { resetForm(); setProductModalOpen(true); }}
                  className="px-6 py-2.5 bg-black text-white text-xs uppercase tracking-[0.2em] font-medium flex items-center space-x-2 hover:bg-neutral-800"
                >
                  <Plus size={15} />
                  <span>Add New Product</span>
                </button>
              </DialogTrigger>
              <DialogContent className="bg-white max-w-2xl max-h-[90vh] overflow-y-auto p-8">
                <DialogHeader>
                  <DialogTitle className="font-serif text-xl uppercase tracking-wide">
                    {editingProduct ? "Edit Luxury Product" : "Add Luxury Product"}
                  </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSaveProduct} className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Product Name *</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={e => setFormState({...formState, name: e.target.value})}
                        className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Slug (URL) *</label>
                      <input
                        type="text"
                        required
                        value={formState.slug}
                        onChange={e => setFormState({...formState, slug: e.target.value})}
                        className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Category *</label>
                      <select
                        value={formState.category}
                        onChange={e => setFormState({...formState, category: e.target.value})}
                        className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none bg-white"
                      >
                        <option value="Luxury Formals">Luxury Formals</option>
                        <option value="Lawn Collection">Lawn Collection</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Variant *</label>
                      <select
                        value={formState.variant}
                        onChange={e => setFormState({...formState, variant: e.target.value})}
                        className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none bg-white"
                      >
                        <option value="Stitched">Stitched</option>
                        <option value="Unstitched">Unstitched</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Status *</label>
                      <select
                        value={formState.status}
                        onChange={e => setFormState({...formState, status: e.target.value})}
                        className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none bg-white"
                      >
                        <option value="In Stock">In Stock</option>
                        <option value="Sold Out">Sold Out</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Price (PKR) *</label>
                      <input
                        type="text"
                        required
                        placeholder="25000.00"
                        value={formState.price}
                        onChange={e => setFormState({...formState, price: e.target.value})}
                        className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Original Price (PKR)</label>
                      <input
                        type="text"
                        placeholder="30000.00"
                        value={formState.originalPrice}
                        onChange={e => setFormState({...formState, originalPrice: e.target.value})}
                        className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Images JSON Array (URLs) *</label>
                    <textarea
                      required
                      rows={2}
                      placeholder='["https://...", "https://..."]'
                      value={formState.images}
                      onChange={e => setFormState({...formState, images: e.target.value})}
                      className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Hover Image URL</label>
                    <input
                      type="text"
                      placeholder="https://..."
                      value={formState.hoverImage}
                      onChange={e => setFormState({...formState, hoverImage: e.target.value})}
                      className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={formState.description}
                      onChange={e => setFormState({...formState, description: e.target.value})}
                      className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Fabric Details</label>
                      <textarea
                        rows={2}
                        value={formState.fabricDetails}
                        onChange={e => setFormState({...formState, fabricDetails: e.target.value})}
                        className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Care Instructions</label>
                      <textarea
                        rows={2}
                        value={formState.careInstructions}
                        onChange={e => setFormState({...formState, careInstructions: e.target.value})}
                        className="w-full p-2.5 text-xs border border-neutral-300 focus:border-black outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-2">
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={formState.isFeatured}
                      onChange={e => setFormState({...formState, isFeatured: e.target.checked})}
                      className="w-4 h-4 accent-black"
                    />
                    <label htmlFor="isFeatured" className="text-xs uppercase tracking-widest">Feature on Homepage</label>
                  </div>

                  <button
                    type="submit"
                    disabled={upsertMutation.isPending}
                    className="w-full py-3.5 bg-black text-white text-xs uppercase tracking-[0.2em] font-medium mt-4 hover:bg-neutral-800"
                  >
                    {upsertMutation.isPending ? "Saving..." : "Save Product"}
                  </button>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Tab Content: Products */}
        {activeTab === "products" && (
          <div className="space-y-4">
            {products.length === 0 ? (
              <p className="text-xs text-neutral-500 uppercase tracking-widest text-center py-12">No products in catalog.</p>
            ) : (
              <div className="border border-neutral-200 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-700 uppercase tracking-wider text-[10px]">
                      <th className="p-4">Product</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Variant</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Price (PKR)</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {products.map(p => {
                      let images: string[] = [];
                      try { images = JSON.parse(p.images); } catch {}
                      return (
                        <tr key={p.id} className="hover:bg-neutral-50/50">
                          <td className="p-4 flex items-center space-x-3">
                            <img src={images[0]} alt="" className="w-10 h-12 object-cover object-top" />
                            <div>
                              <span className="font-serif font-medium text-black">{p.name}</span>
                              <p className="text-[10px] text-neutral-400 font-mono">{p.slug}</p>
                            </div>
                          </td>
                          <td className="p-4 uppercase tracking-wider text-[10px]">{p.category}</td>
                          <td className="p-4 uppercase tracking-wider text-[10px]">{p.variant}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 text-[9px] uppercase tracking-widest rounded-full ${p.status === 'Sold Out' ? 'bg-neutral-200 text-black' : 'bg-emerald-100 text-emerald-800'}`}>
                              {p.status}
                            </span>
                          </td>
                          <td className="p-4 font-medium">PKR {Number(p.price).toLocaleString()}</td>
                          <td className="p-4 text-right space-x-3">
                            <button
                              onClick={() => handleOpenEdit(p)}
                              className="text-neutral-600 hover:text-black"
                              title="Edit"
                            >
                              <Edit size={16} strokeWidth={1.5} />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm("Are you sure you want to delete this product?")) {
                                  deleteMutation.mutate({ id: p.id });
                                }
                              }}
                              className="text-red-500 hover:text-red-700"
                              title="Delete"
                            >
                              <Trash2 size={16} strokeWidth={1.5} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab Content: Orders */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            {orders.length === 0 ? (
              <p className="text-xs text-neutral-500 uppercase tracking-widest text-center py-12">No customer orders recorded yet.</p>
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
                          <p className="text-neutral-500 mt-0.5">{new Date(order.createdAt).toLocaleString()}</p>
                        </div>
                        <div className="mt-2 sm:mt-0 flex items-center space-x-4">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatusMutation.mutate({ orderId: order.id, status: e.target.value })}
                            className="text-xs bg-neutral-100 border border-neutral-300 p-1 uppercase tracking-wider font-medium outline-none"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Dispatched">Dispatched</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                          <span className="font-medium text-sm">PKR {Number(order.totalAmount).toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-neutral-600">
                        <div>
                          <strong className="text-black uppercase text-[10px] tracking-wider block mb-1">Customer & Shipping</strong>
                          <p className="font-medium text-black">{shipping.fullName} ({shipping.email})</p>
                          <p>Phone: {shipping.phone}</p>
                          <p>Address: {shipping.address}, {shipping.city}</p>
                        </div>
                        <div>
                          <strong className="text-black uppercase text-[10px] tracking-wider block mb-1">Ordered Items ({items.length})</strong>
                          <ul className="space-y-1">
                            {items.map((item: any, idx: number) => (
                              <li key={idx}>
                                {item.quantity}x {item.product?.name} ({item.variant}, {item.size}) - PKR {Number(item.product?.price).toLocaleString()}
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
        )}

      </div>
    </div>
  );
}
