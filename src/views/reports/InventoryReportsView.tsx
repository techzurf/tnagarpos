import React from 'react';
import { Download, Filter, AlertTriangle, TrendingDown, RefreshCw } from 'lucide-react';
import { stores, products } from '../../data';

export function InventoryReportsView() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Inventory Reports</h2>
          <p className="text-sm text-slate-500 mt-1">Stock valuation, movements, and alerts.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm flex items-center gap-2">
            <Filter size={16} />
            Filter
          </button>
          <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 shadow-sm flex items-center gap-2">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
           <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Total Inventory Value</h3>
           <p className="text-3xl font-extrabold text-slate-800">₹84,50,000</p>
           <p className="text-xs text-slate-400 mt-2 font-medium">calculated at purchase price</p>
        </div>
        <div className="bg-rose-50/50 rounded-2xl p-6 border border-rose-100 shadow-sm relative overflow-hidden group">
           <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-10 group-hover:scale-110 transition-transform"><AlertTriangle size={80} className="text-rose-500" /></div>
           <h3 className="text-sm font-bold text-rose-700 uppercase tracking-wider mb-2 relative z-10">Low Stock Items</h3>
           <p className="text-3xl font-extrabold text-rose-800 relative z-10">24 <span className="text-lg font-medium text-rose-600">SKUs</span></p>
           <p className="text-xs text-rose-600/80 mt-2 font-medium relative z-10">below critical threshold</p>
        </div>
        <div className="bg-amber-50/50 rounded-2xl p-6 border border-amber-100 shadow-sm relative overflow-hidden group">
           <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-10 group-hover:scale-110 transition-transform"><TrendingDown size={80} className="text-amber-500" /></div>
           <h3 className="text-sm font-bold text-amber-700 uppercase tracking-wider mb-2 relative z-10">Dead Stock Value</h3>
           <p className="text-3xl font-extrabold text-amber-800 relative z-10">₹3,45,000</p>
           <p className="text-xs text-amber-600/80 mt-2 font-medium relative z-10">no movement in 90 days</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-6 overflow-hidden">
        <h3 className="font-bold text-slate-800 mb-4">Stock by Branch</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="pb-3 text-xs font-bold text-slate-500 uppercase">Branch Name</th>
                <th className="pb-3 text-xs font-bold text-slate-500 uppercase">Total Items</th>
                <th className="pb-3 text-xs font-bold text-slate-500 uppercase">Inventory Value</th>
                <th className="pb-3 text-xs font-bold text-slate-500 uppercase">Low Stock SKUs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {stores.map((s, i) => (
                <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 text-sm font-bold text-slate-800">{s.name}</td>
                  <td className="py-3 text-sm text-slate-600 font-medium">{4000 - i * 800} units</td>
                  <td className="py-3 text-sm text-slate-800 font-bold">₹{(2400000 - i * 500000).toLocaleString('en-IN')}</td>
                  <td className="py-3">
                     <span className="px-2 py-1 bg-rose-50 text-rose-600 rounded-md text-xs font-bold border border-rose-100">{12 - i * 2} items</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
