import React from 'react';
import { Download } from 'lucide-react';
import { products } from '../../data';

export function ProductPerformanceView() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Product Performance</h2>
          <p className="text-sm text-slate-500 mt-1">Best-selling items, margins, and movement analysis.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-6 overflow-hidden">
        <h3 className="font-bold text-slate-800 mb-4">Top Selling Products</h3>
        <table className="w-full text-left">
           <thead>
              <tr className="border-b border-slate-100">
                 <th className="pb-3 text-xs font-bold text-slate-500 uppercase">Product Name</th>
                 <th className="pb-3 text-xs font-bold text-slate-500 uppercase">Category</th>
                 <th className="pb-3 text-xs font-bold text-slate-500 uppercase text-right">Units Sold</th>
                 <th className="pb-3 text-xs font-bold text-slate-500 uppercase text-right">Revenue (₹)</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-slate-50">
              {products.slice(0, 4).map((p, i) => (
                 <tr key={p.id} className="hover:bg-slate-50/50">
                    <td className="py-4 text-sm font-bold text-slate-800 flex items-center gap-3">
                       <img src={p.image} className="w-10 h-10 rounded bg-slate-50 object-cover" />
                       {p.name}
                    </td>
                    <td className="py-4 text-sm text-slate-600">{p.category}</td>
                    <td className="py-4 text-sm font-bold text-slate-800 text-right">{450 - i * 50}</td>
                    <td className="py-4 text-sm font-bold text-blue-600 text-right">{(p.price * (450 - i * 50)).toLocaleString('en-IN')}</td>
                 </tr>
              ))}
           </tbody>
        </table>
      </div>
    </div>
  );
}
