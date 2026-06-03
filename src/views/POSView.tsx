import React, { useState } from 'react';
import { 
  Search, 
  Barcode, 
  Trash2, 
  Plus, 
  Minus,
  CreditCard,
  Banknote,
  SmartphoneNfc,
  UserPlus,
  X,
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';
import { products } from '../data';
import { Product } from '../types';
import { cn } from '../lib/utils';

export function POSView() {
  const [cart, setCart] = useState<{product: Product, qty: number}[]>([
    { product: products[0], qty: 1 },
    { product: products[3], qty: 2 }
  ]);
  const [isQuickAdding, setIsQuickAdding] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleQuickAddSave = () => {
    setIsQuickAdding(false);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  return (
    <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-100px)] lg:overflow-hidden gap-4 lg:gap-0">
      {/* Products Section */}
      <div className="flex-1 flex flex-col p-2 sm:p-4 lg:p-6 lg:overflow-hidden min-h-[500px]">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by Name, SKU, Barcode, IMEI..." 
              className="w-full h-12 pl-12 pr-4 bg-white/80 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
            />
          </div>
          <div className="relative w-full sm:w-64 group">
            <Barcode className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Scan Barcode (F2)" 
              className="w-full h-12 pl-12 pr-4 bg-white/80 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
              autoFocus
            />
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 custom-scrollbar shrink-0 items-center">
          <button 
            onClick={() => setIsQuickAdding(true)} 
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 border border-transparent rounded-lg text-sm font-semibold text-white hover:shadow-lg hover:shadow-blue-500/25 whitespace-nowrap shadow-sm transition-all focus:ring-2 focus:ring-blue-500/20 flex items-center gap-2 shrink-0"
          >
            <Plus size={16} /> Quick Add Product
          </button>
          
          <div className="w-px h-6 bg-slate-200 shrink-0 self-center mx-1"></div>

          {['All', 'Smartphones', 'Accessories', 'Wearables', 'Audio'].map(cat => (
            <button key={cat} className="px-4 py-2 bg-white/80 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50/50 hover:text-slate-900 whitespace-nowrap shadow-sm transition-colors focus:ring-2 focus:ring-blue-500/20">
              {cat}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-6 px-1">
            {products.map(product => (
              <div 
                key={product.id} 
                className="bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 group cursor-pointer flex flex-col"
              >
                <div className="h-32 bg-slate-100 relative p-4">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300" />
                  {product.stock <= 10 && (
                    <span className="absolute top-2 right-2 bg-rose-100 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {product.stock} Left
                    </span>
                  )}
                </div>
                <div className="p-3 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-400 mb-1 line-clamp-1">{product.sku}</p>
                    <h3 className="text-sm font-semibold text-slate-800 leading-tight line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="font-bold text-slate-900">₹{product.price}</span>
                    <button className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-slate-900 transition-colors">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart & Checkout Section */}
      <div className="w-full lg:w-[420px] lg:flex-shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-slate-200/60 lg:shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.05)] rounded-t-3xl lg:rounded-2xl md:mr-1 lg:mr-2 flex flex-col shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)] lg:shadow-[-4px_0_24px_-12px_rgba(0,0,0,0.1)] z-10 sticky bottom-0 lg:static lg:h-auto min-h-[400px] max-h-[80vh] lg:max-h-full">
        <div className="p-4 border-b border-slate-100/50 shrink-0">
          <button className="w-full flex items-center justify-between p-3 rounded-xl border border-dashed border-slate-300 text-slate-400 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-colors group">
            <div className="flex items-center gap-2 font-medium text-sm">
              <UserPlus size={18} className="group-hover:text-blue-500" />
              Add Mobile / Customer
            </div>
            <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-500">Walk-in</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {cart.map((item, index) => (
            <div key={index} className="flex gap-3 items-start group">
              <div className="w-12 h-12 rounded-lg bg-slate-100 p-1 flex-shrink-0 border border-slate-200">
                <img src={item.product.image} className="w-full h-full object-contain mix-blend-multiply" alt=""/>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-800 leading-tight">{item.product.name}</h4>
                <div className="text-xs text-slate-400 mt-1">₹{item.product.price} x {item.qty}</div>
                {item.product.imeiRequired && (
                  <input type="text" placeholder="Scan IMEI..." className="mt-2 w-full text-xs border border-amber-200 bg-amber-50 rounded px-2 py-1 outline-none focus:border-amber-400 placeholder:text-amber-600/70" />
                )}
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="font-bold text-sm text-slate-900">₹{((item.product.price * item.qty)).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
                <div className="flex items-center gap-1 bg-slate-100 rounded-md p-0.5 border border-slate-200">
                  <button className="p-1 text-slate-400 hover:text-slate-900 rounded hover:bg-white/80 transition-colors"><Minus size={12} /></button>
                  <span className="text-xs font-semibold w-4 text-center">{item.qty}</span>
                  <button className="p-1 text-slate-400 hover:text-slate-900 rounded hover:bg-white/80 transition-colors"><Plus size={12} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-5 border-t border-slate-100/50 bg-white/50">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm text-slate-400">
              <span>Subtotal</span>
              <span className="font-medium text-slate-700">₹{(subtotal).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-400">
              <span>Discount</span>
              <button className="font-medium text-blue-600 border-b border-dashed border-blue-300">Add</button>
            </div>
            <div className="flex justify-between text-sm text-slate-400">
              <div className="flex flex-col"><span>Total GST (18%)</span><span className="text-[10px] text-slate-400">CGST 9% | SGST 9%</span></div>
              <span className="font-medium text-slate-700">₹{(tax).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between items-center mt-2">
              <span className="text-base font-semibold text-slate-900">Total</span>
              <span className="text-2xl font-bold text-slate-900">₹{(total).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3">
            <button className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200 bg-white/80 hover:border-blue-500 hover:ring-1 hover:ring-blue-500 transition-all gap-1 text-slate-600 hover:text-blue-600">
              <Banknote size={20} />
              <span className="text-[10px] font-medium uppercase tracking-wider">Cash</span>
            </button>
            <button className="flex flex-col items-center justify-center p-3 rounded-xl border-2 border-blue-500 bg-blue-50 text-blue-600 gap-1 relative overflow-hidden">
              <CreditCard size={20} />
              <span className="text-[10px] font-medium uppercase tracking-wider">Card</span>
              <div className="absolute top-0 right-0 w-8 h-8 bg-blue-500 rounded-bl-full flex items-start justify-end p-1">
                <Check size={10} className="text-slate-900" />
              </div>
            </button>
            <button className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200 bg-white/80 hover:border-blue-500 hover:ring-1 hover:ring-blue-500 transition-all gap-1 text-slate-600 hover:text-blue-600">
              <SmartphoneNfc size={20} />
              <span className="text-[10px] font-medium uppercase tracking-wider">UPI / App</span>
            </button>
          </div>

          <button className="w-full py-4 bg-slate-900 text-white rounded-xl font-semibold text-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10 active:scale-[0.98] flex items-center justify-center gap-2">
            Pay ₹{(total).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
      {/* Quick Add Product Modal */}
      {isQuickAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsQuickAdding(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h2 className="font-bold text-slate-800">Quick Add Product</h2>
                <p className="text-xs text-slate-500 mt-0.5">Add a missing product securely without leaving checkout.</p>
              </div>
              <button onClick={() => setIsQuickAdding(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors shrink-0">
                <X size={18} />
              </button>
            </div>
            
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar space-y-6">
               {/* Basic Details */}
               <div>
                  <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">Basic Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                     <div className="sm:col-span-2 space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Product Name <span className="text-rose-500">*</span></label>
                        <input type="text" placeholder="E.g., iPhone 15 Pro Max 256GB" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow" autoFocus />
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Barcode / QR</label>
                        <div className="relative">
                          <Barcode size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input type="text" placeholder="Scan or Enter" className="w-full h-11 pl-9 pr-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow" />
                        </div>
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">SKU</label>
                        <input type="text" placeholder="Auto-generated if empty" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow" />
                     </div>
                  </div>
               </div>

               {/* Product Structure */}
               <div>
                  <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">Product Structure</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                     <div className="relative space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Brand</label>
                        <select className="w-full h-11 px-3 pr-8 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow appearance-none">
                          <option>Select Brand</option>
                          <option>Apple</option>
                          <option>Samsung</option>
                        </select>
                        <button className="absolute right-2 top-7 p-1 bg-slate-100/50 text-blue-600 rounded flex items-center justify-center hover:bg-blue-100 transition-colors"><Plus size={14} /></button>
                     </div>
                     <div className="relative space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Category</label>
                        <select className="w-full h-11 px-3 pr-8 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow appearance-none">
                          <option>Select Category</option>
                          <option>Smartphones</option>
                          <option>Accessories</option>
                        </select>
                        <button className="absolute right-2 top-7 p-1 bg-slate-100/50 text-blue-600 rounded flex items-center justify-center hover:bg-blue-100 transition-colors"><Plus size={14} /></button>
                     </div>
                     <div className="relative space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Sub Category</label>
                        <select className="w-full h-11 px-3 pr-8 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow appearance-none">
                          <option>Select Sub Category</option>
                          <option>Premium Phones</option>
                          <option>Chargers</option>
                        </select>
                        <button className="absolute right-2 top-7 p-1 bg-slate-100/50 text-blue-600 rounded flex items-center justify-center hover:bg-blue-100 transition-colors"><Plus size={14} /></button>
                     </div>
                  </div>
               </div>

               {/* Pricing */}
               <div>
                  <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">Pricing (₹)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                     <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Actual Price (MRP)</label>
                        <input type="number" placeholder="0.00" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow" />
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Branch Price</label>
                        <input type="number" placeholder="0.00" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow" />
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Selling Price <span className="text-rose-500">*</span></label>
                        <input type="number" placeholder="0.00" className="w-full h-11 px-3 bg-blue-50/50 border border-blue-200 rounded-xl text-sm font-bold text-blue-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow" />
                     </div>
                  </div>
               </div>

               {/* Inventory & Extra */}
               <div>
                  <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">Inventory & Extras</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                     <div className="grid grid-cols-2 gap-5">
                       <div className="space-y-1.5">
                          <label className="block text-xs font-semibold text-slate-700">Initial Stock</label>
                          <input type="number" defaultValue="1" className="w-full h-11 px-3 bg-emerald-50/50 border border-emerald-200 rounded-xl text-sm font-bold text-emerald-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-shadow" />
                       </div>
                       <div className="relative space-y-1.5">
                          <label className="block text-xs font-semibold text-slate-700">Warehouse</label>
                          <select className="w-full h-11 px-3 pr-8 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow appearance-none">
                            <option>T Nagar Branch</option>
                            <option>Main Warehouse</option>
                          </select>
                          <button className="absolute right-2 top-7 p-1 bg-slate-100/50 text-blue-600 rounded flex items-center justify-center hover:bg-blue-100 transition-colors"><Plus size={14} /></button>
                       </div>
                     </div>
                     <div className="flex items-end">
                       <label className="flex items-center gap-3 cursor-pointer p-2.5 h-11 bg-slate-50 border border-slate-200 rounded-xl w-full hover:bg-slate-100 transition-colors">
                         <div className="relative flex items-center">
                           <input type="checkbox" className="peer sr-only" />
                           <div className="w-5 h-5 rounded border border-slate-300 peer-checked:bg-blue-600 peer-checked:border-blue-600 flex items-center justify-center transition-colors">
                             <CheckCircle2 size={14} className="text-white opacity-0 peer-checked:opacity-100" />
                           </div>
                         </div>
                         <span className="text-sm font-semibold text-slate-700">Requires IMEI / Serial tracking</span>
                       </label>
                     </div>
                  </div>
               </div>
            </div>

            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
               <button onClick={() => setIsQuickAdding(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                  Cancel
               </button>
               <button onClick={handleQuickAddSave} className="px-5 py-2.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm shadow-slate-900/20 rounded-xl transition-all flex items-center gap-2">
                  <CheckCircle2 size={18} /> Save & Add to Cart
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
           <div className="bg-emerald-600 text-white px-5 py-3 rounded-full shadow-xl shadow-emerald-600/20 flex items-center gap-2 text-sm font-medium border border-emerald-500">
             <CheckCircle2 size={18} /> Product successfully created & added to POS!
           </div>
        </div>
      )}

    </div>
  );
}

function Check({ className, size }: { className?: string, size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}

function ArrowRight({ className, size }: { className?: string, size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
}
