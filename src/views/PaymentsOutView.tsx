import React from 'react';
import { Plus, Search, Filter, Calendar, Building2, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

export function PaymentsOutView() {
  const payments = [
    { id: 'PAY-1001', vendor: 'Samsung India', date: '2023-10-27', amount: 245000, method: 'NEFT Transfer', ref: 'NKN2938475', status: 'Completed' },
    { id: 'PAY-1002', vendor: 'Apple Accessories Dist.', date: '2023-10-26', amount: 50000, method: 'Cheque', ref: 'CHQ-889012', status: 'Pending Clearance' },
    { id: 'PAY-1003', vendor: 'GadgetWholesale Pvt Ltd', date: '2023-10-25', amount: 15600, method: 'UPI', ref: 'UPI/32981293', status: 'Completed' },
    { id: 'PAY-1004', vendor: 'Xiaomi Tech India', date: '2023-10-24', amount: 128000, method: 'RTGS', ref: 'RTGS-0987654', status: 'Completed' },
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Payments Out</h2>
          <p className="text-sm text-slate-500 mt-1">Vendor payment history and pending clearances.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2">
          <Plus size={16} />
          Record Payment
        </button>
      </div>

      <div className="glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm flex flex-col">
        <div className="p-4 border-b border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/50">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by vendor or reference..." 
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
                <th className="px-6 py-4 font-semibold">Payment ID</th>
                <th className="px-6 py-4 font-semibold">Vendor</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Method & Ref</th>
                <th className="px-6 py-4 font-semibold text-right">Amount</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((pay, index) => (
                <tr key={index} className="border-b border-slate-100/50 last:border-0 hover:bg-blue-50/30 hover:shadow-[inset_4px_0_0_0_#3b82f6] transition-all duration-200">
                  <td className="px-6 py-4 font-medium text-blue-600 cursor-pointer hover:underline">
                    {pay.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                        <Building2 size={14} />
                      </div>
                      <span className="font-semibold text-slate-800">{pay.vendor}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-400" />
                      {new Date(pay.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-700">{pay.method}</div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">{pay.ref}</div>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900 text-right">
                    ₹{pay.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {pay.status === 'Completed' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold rounded-full">
                        <CheckCircle2 size={12} />
                        Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-100 text-amber-700 border border-amber-200 text-xs font-semibold rounded-full">
                        <Clock size={12} />
                        Pending
                      </span>
                    )}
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
