import React from 'react';
import { Plus, Search, Filter, RotateCcw, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export function PurchaseReturnsView() {
  const returns = [
    { id: 'PR-2023-042', vendor: 'Apple Accessories Dist.', items: 'AirPods Pro (Diminished audio)', date: '2023-10-26', qty: 2, amount: 49800, status: 'Approved' },
    { id: 'PR-2023-043', vendor: 'Samsung India', items: 'Galaxy S24 Ultra (Display issue)', date: '2023-10-25', qty: 1, amount: 129999, status: 'Pending Pickup' },
    { id: 'PR-2023-044', vendor: 'GadgetWholesale Pvt Ltd', items: 'Generic Cables (DOA)', date: '2023-10-20', qty: 15, amount: 4500, status: 'Refunded' },
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Purchase Returns (RTV)</h2>
          <p className="text-sm text-slate-500 mt-1">Manage return-to-vendor requests and credit notes.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2">
          <RotateCcw size={16} />
          Create RTV
        </button>
      </div>

      <div className="glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm flex flex-col">
        <div className="p-4 border-b border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/50">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by vendor or RTV number..." 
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

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-200/60">
              <tr>
                <th className="px-6 py-4 font-semibold">RTV No.</th>
                <th className="px-6 py-4 font-semibold">Vendor</th>
                <th className="px-6 py-4 font-semibold">Items</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold text-right">Qty</th>
                <th className="px-6 py-4 font-semibold text-right">Amount</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {returns.map((ret, index) => {
                const getStatusStyle = (status: string) => {
                  switch(status) {
                    case 'Approved': return 'bg-blue-100 text-blue-700 border-blue-200';
                    case 'Refunded': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
                    case 'Pending Pickup': return 'bg-amber-100 text-amber-700 border-amber-200';
                    default: return 'bg-slate-100 text-slate-700 border-slate-200';
                  }
                };

                return (
                  <tr key={index} className="border-b border-slate-100/50 last:border-0 hover:bg-blue-50/30 hover:shadow-[inset_4px_0_0_0_#3b82f6] transition-all duration-200">
                    <td className="px-6 py-4 font-medium text-blue-600 cursor-pointer hover:underline">
                      {ret.id}
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {ret.vendor}
                    </td>
                    <td className="px-6 py-4 text-slate-600 max-w-xs truncate">
                      {ret.items}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {new Date(ret.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-right">
                      {ret.qty}
                    </td>
                    <td className="px-6 py-4 font-bold text-rose-600 text-right">
                      -₹{ret.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={cn("px-2.5 py-1 text-xs font-semibold rounded-full border", getStatusStyle(ret.status))}>
                        {ret.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
