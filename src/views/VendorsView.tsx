import React from 'react';
import { Plus, Search, Filter, MoreVertical, MapPin, Phone, Mail, Building2, Download } from 'lucide-react';
import { cn } from '../lib/utils';

export function VendorsView() {
  const vendors = [
    { id: 'VEN-001', name: 'Samsung India Electronics', contact: '+91 9876543210', email: 'sales@samsung.in', city: 'Chennai', gst: '33AABCS1234N1Z5', balance: -245000, type: 'Distributor' },
    { id: 'VEN-002', name: 'Apple Accessories Dist.', contact: '+91 9988776655', email: 'orders@apple-dist.com', city: 'Chennai', gst: '33BBRPA1234M1Z4', balance: 0, type: 'Direct Partner' },
    { id: 'VEN-003', name: 'GadgetWholesale Pvt Ltd', contact: '+91 9123456789', email: 'sales@gadgetwholesale.in', city: 'Chennai', gst: '33CCXPA9876L1Z4', balance: -56000, type: 'Wholesaler' },
    { id: 'VEN-004', name: 'Xiaomi Tech India', contact: '+91 9876500000', email: 'b2b@xiaomi.com', city: 'Chennai', gst: '33AABCX1234N1Z5', balance: -128000, type: 'Distributor' },
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Vendors & Suppliers</h2>
          <p className="text-sm text-slate-500 mt-1">Manage supplier directory, outstanding balances and GST details.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white/80 border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2 backdrop-blur-xl">
            <Download size={16} />
            Export List
          </button>
          <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2">
            <Plus size={16} />
            Add Vendor
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm flex flex-col">
        <div className="p-4 border-b border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/50">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search vendor by name, GSTIN..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 shadow-sm"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
              <Filter size={16} />
              Filter
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 bg-slate-50/30">
          {vendors.map((vendor) => (
            <div key={vendor.id} className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <button className="text-slate-400 hover:text-blue-600 transition-colors opacity-0 group-hover:opacity-100">
                  <MoreVertical size={18} />
                </button>
              </div>
              
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl border border-slate-100 bg-slate-50 flex items-center justify-center text-slate-400 flex-shrink-0">
                  <Building2 size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{vendor.name}</h3>
                  <span className="inline-block mt-1 px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-full uppercase tracking-wider">{vendor.type}</span>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 flex justify-center text-slate-400"><Phone size={14} /></div>
                  {vendor.contact}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 flex justify-center text-slate-400"><MapPin size={14} /></div>
                  {vendor.city}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-6 flex justify-center text-slate-400"><span className="text-[10px] font-bold">GST</span></div>
                  <span className="font-mono text-xs">{vendor.gst}</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                <div>
                  <div className="text-xs text-slate-500 font-medium mb-1">Outstanding Balance</div>
                  <div className={cn("text-lg font-bold", vendor.balance < 0 ? "text-rose-600" : "text-emerald-600")}>
                    {vendor.balance < 0 ? `Payable: ₹${Math.abs(vendor.balance).toLocaleString('en-IN')}` : `Settled`}
                  </div>
                </div>
                <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                  View Ledger &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
