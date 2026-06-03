import React from 'react';
import { Package, MapPin, Tag, Smartphone, Clock, ShieldCheck, RefreshCw, QrCode, Printer } from 'lucide-react';
import { cn } from '../../lib/utils';
import { products } from '../../data';

export function QRTrackingView() {
  const product = products[0];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Product Tracking</h2>
          <p className="text-sm text-slate-500 mt-1">Detailed view of scanned product, inventory and history.</p>
        </div>
      </div>

      {/* Main Profile Area */}
      <div className="glass rounded-2xl border border-slate-200/60 p-6 flex flex-col lg:flex-row gap-8 items-start shadow-sm bg-white">
        
        {/* Product Image & QR */}
        <div className="flex flex-col items-center gap-4 shrink-0 w-full lg:w-48">
          <div className="w-48 h-48 rounded-2xl border border-slate-200/60 p-2 shadow-sm bg-slate-50 relative group">
             <img src={product.image} className="w-full h-full object-cover rounded-xl" alt="Product" />
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200/60 rounded-xl">
             <QrCode size={16} className="text-slate-500" />
             <span className="font-mono text-sm font-bold text-slate-700 tracking-wider">PRD-QR-2938</span>
          </div>
        </div>

        {/* Product Core Details */}
        <div className="flex-1 w-full space-y-6">
          <div className="flex justify-between items-start">
             <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{product.name}</h1>
                <div className="flex items-center gap-3 mt-2 text-sm text-slate-500">
                   <span className="flex items-center gap-1.5"><Tag size={15} /> {product.brand} • {product.category}</span>
                   <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                   <span className="flex items-center gap-1.5 font-mono bg-slate-100 px-2 py-0.5 rounded-md text-slate-600">SKU: {product.sku}</span>
                </div>
             </div>
             <div className="px-3 py-1.5 bg-emerald-50 text-emerald-700 font-bold rounded-lg border border-emerald-100 text-sm shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                In Stock (45 pcs)
             </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
             <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/80">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Selling Price</p>
                <p className="text-xl font-bold text-blue-600">₹{product.price.toLocaleString('en-IN')}</p>
             </div>
             <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/80">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Branch Price</p>
                <p className="text-lg font-bold text-slate-800">₹1,50,000</p>
             </div>
             <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/80">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Location</p>
                <p className="text-sm font-bold text-slate-800 flex items-center gap-1.5"><MapPin size={15} className="text-blue-500" /> T Nagar Branch</p>
             </div>
             <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/80">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">IMEI/Serial</p>
                <p className="text-sm font-mono font-bold text-slate-800">3582 3901 <br/>8023 109</p>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Advanced Info */}
        <div className="lg:col-span-2 space-y-6">
           {/* Supplier & Warranty */}
           <div className="glass rounded-2xl border border-slate-200/60 p-6 bg-white shadow-sm">
             <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><ShieldCheck size={18} className="text-blue-500" /> Procurement & Warranty</h3>
             <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                <div>
                   <p className="text-xs text-slate-500 mb-1">Supplier</p>
                   <p className="text-sm font-semibold text-slate-800">Apple Accessories Dist. (Chennai)</p>
                </div>
                <div>
                   <p className="text-xs text-slate-500 mb-1">Purchase Date</p>
                   <p className="text-sm font-semibold text-slate-800">12 May 2026</p>
                </div>
                <div>
                   <p className="text-xs text-slate-500 mb-1">Warranty Status</p>
                   <p className="text-sm font-semibold text-emerald-600 block bg-emerald-50 w-fit px-2 py-0.5 rounded uppercase tracking-wider text-[10px]">Active - 1 Year</p>
                </div>
                <div>
                   <p className="text-xs text-slate-500 mb-1">Tax Bracket (GST)</p>
                   <p className="text-sm font-semibold text-slate-800">18% Standard Electronics</p>
                </div>
             </div>
           </div>

           {/* History Timeline */}
           <div className="glass rounded-2xl border border-slate-200/60 p-6 bg-white shadow-sm">
             <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2"><History size={18} className="text-blue-500" /> Tracking History</h3>
             <div className="relative pl-8 space-y-6 before:absolute before:inset-y-0 before:left-3.5 before:w-0.5 before:bg-slate-200">
                <div className="relative">
                   <div className="absolute -left-[37px] top-1 w-6 h-6 rounded-full bg-blue-100 border-4 border-white shadow-sm flex items-center justify-center z-10">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                   </div>
                   <p className="text-sm font-bold text-slate-800">Product Scanned</p>
                   <p className="text-xs text-slate-500 font-medium">Today, 10:45 AM • T Nagar Branch</p>
                   <p className="text-sm text-slate-600 mt-2">Scanned by Sanjay Gupta during inventory check.</p>
                </div>
                
                <div className="relative">
                   <div className="absolute -left-[37px] top-1 w-6 h-6 rounded-full bg-indigo-100 border-4 border-white shadow-sm flex items-center justify-center z-10">
                      <RefreshCw size={10} className="text-indigo-600" />
                   </div>
                   <p className="text-sm font-bold text-slate-800">Transferred</p>
                   <p className="text-xs text-slate-500 font-medium">15 May 2026, 02:30 PM • Central Warehouse → T Nagar</p>
                   <p className="text-sm text-slate-600 mt-2">Received via TRF-001</p>
                </div>

                <div className="relative">
                   <div className="absolute -left-[37px] top-1 w-6 h-6 rounded-full bg-slate-100 border-4 border-white shadow-sm flex items-center justify-center z-10">
                      <Package size={10} className="text-slate-600" />
                   </div>
                   <p className="text-sm font-bold text-slate-800">Added to Inventory</p>
                   <p className="text-xs text-slate-500 font-medium">12 May 2026, 09:15 AM • Central Warehouse</p>
                   <p className="text-sm text-slate-600 mt-2">Initial GRN entry directly from supplier shipment.</p>
                </div>
             </div>
           </div>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="space-y-4">
           <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium shadow-sm shadow-blue-500/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
             Edit Details
           </button>
           <button className="w-full py-3 bg-white border border-slate-200/60 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm">
             Initiate Transfer
           </button>
           <button className="w-full py-3 bg-white border border-slate-200/60 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm">
             Adjust Stock
           </button>
           <button className="w-full py-3 bg-white border border-slate-200/60 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm">
             <Printer size={16} /> Print Label
           </button>
        </div>

      </div>
    </div>
  );
}
