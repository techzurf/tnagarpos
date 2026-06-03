import React from 'react';
import { Search, Download, Filter, Eye, History } from 'lucide-react';
import { cn } from '../../lib/utils';
import { products } from '../../data';

export function QRHistoryView() {
  const history = [
    { id: 1, type: 'Scan', code: 'PRD-QR-2938', product: 'iPhone 15 Pro Max', staff: 'Sanjay Gupta', branch: 'T Nagar Branch', time: 'Today, 10:45 AM', status: 'Success' },
    { id: 2, type: 'Scan', code: 'PRD-QR-8475', product: 'Samsung Galaxy S24 Ultra', staff: 'Rahul Sharma', branch: 'Saidapet', time: 'Today, 10:30 AM', status: 'Success' },
    { id: 3, type: 'Generation', code: 'BULK-GN-50', product: 'Multiple (50 items)', staff: 'Admin', branch: 'Central Warehouse', time: 'Today, 09:30 AM', status: 'Completed' },
    { id: 4, type: 'Scan', code: 'PRD-QR-1029', product: 'Unknown', staff: 'Priya Reddy', branch: 'Mettupalayam', time: 'Today, 09:15 AM', status: 'Failed' },
    { id: 5, type: 'Print', code: 'BATCH-PR-12', product: 'Accessories Tags', staff: 'Admin', branch: 'T Nagar Branch', time: 'Yesterday, 04:20 PM', status: 'Completed' },
    { id: 6, type: 'Scan', code: 'PRD-QR-9948', product: 'AirPods Pro (2nd Gen)', staff: 'Sanjay Gupta', branch: 'T Nagar Branch', time: 'Yesterday, 02:10 PM', status: 'Success' },
    { id: 7, type: 'Scan', code: 'PRD-QR-1123', product: 'Vivo X100 Pro', staff: 'Rahul Sharma', branch: 'Saidapet', time: 'Yesterday, 11:45 AM', status: 'Success' },
    { id: 8, type: 'Generation', code: 'BULK-GN-100', product: 'Multiple (100 items)', staff: 'Admin', branch: 'Central Warehouse', time: 'May 25, 09:00 AM', status: 'Completed' },
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Scan History</h2>
          <p className="text-sm text-slate-500 mt-1">Audit log of all QR scans, generations, and prints.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} />
            Export Log
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/50">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search history by code, product, or staff..." 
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

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/60">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Action / Time</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Code</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product details</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Staff & Branch</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/80 bg-white">
              {history.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                        record.type === 'Scan' ? 'bg-blue-50 text-blue-500' :
                        record.type === 'Print' ? 'bg-indigo-50 text-indigo-500' : 'bg-emerald-50 text-emerald-500'
                      )}>
                        <History size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{record.type}</p>
                        <p className="text-xs text-slate-500 whitespace-nowrap">{record.time}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-md">{record.code}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-800 line-clamp-1">{record.product}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-800">{record.staff}</p>
                    <p className="text-xs text-slate-500">{record.branch}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold",
                      record.status === 'Success' || record.status === 'Completed' ? "bg-emerald-50 text-emerald-700 border border-emerald-100" :
                      "bg-rose-50 text-rose-700 border border-rose-100"
                    )}>
                      {record.status}
                    </span>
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
