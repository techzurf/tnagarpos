import React, { useState } from 'react';
import { Plus, Search, Filter, FileText, Download, MoreVertical, Building2, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function PurchaseBillsView() {
  const bills = [
    { id: 'PB-2023-145', vendor: 'Samsung India', date: '2023-10-24', amount: 450000, gst: 81000, status: 'Paid', items: 15 },
    { id: 'PB-2023-146', vendor: 'Apple Accessories Dist.', date: '2023-10-25', amount: 125000, gst: 22500, status: 'Pending', items: 45 },
    { id: 'PB-2023-147', vendor: 'GadgetWholesale Pvt Ltd', date: '2023-10-26', amount: 56000, gst: 10080, status: 'Partial', items: 112 },
    { id: 'PB-2023-148', vendor: 'Xiaomi Regional Distributor', date: '2023-10-26', amount: 280000, gst: 50400, status: 'Paid', items: 25 },
    { id: 'PB-2023-149', vendor: 'OnePlus India', date: '2023-10-27', amount: 89000, gst: 16020, status: 'Unpaid', items: 8 },
  ];

  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Purchase Bills</h2>
          <p className="text-sm text-slate-500 mt-1">Manage vendor invoices and stock inward records.</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white/80 border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2 backdrop-blur-xl">
            <Download size={16} />
            Export Selected
          </button>
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex-1 sm:flex-none justify-center px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2"
          >
            <Plus size={16} />
            Add Purchase Bill
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Purchases', value: '₹14,25,000', change: '+12%', isPositive: true },
          { label: 'Pending Dues', value: '₹4,85,000', change: '-5%', isPositive: true },
          { label: 'Input GST', value: '₹2,56,500', change: '+12%', isPositive: true },
          { label: 'Bills This Month', value: '45', change: '+8%', isPositive: true },
        ].map((stat, i) => (
          <div key={i} className="glass rounded-2xl p-5 border border-slate-200/60">
            <div className="text-slate-500 text-sm font-medium mb-2">{stat.label}</div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className={cn("text-xs font-semibold mt-2", stat.isPositive ? "text-emerald-500" : "text-rose-500")}>
              {stat.change} from last month
            </div>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm flex flex-col">
        <div className="p-4 border-b border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/50">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search vendor, invoice no..." 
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
                <th className="px-6 py-4 font-semibold">Bill No.</th>
                <th className="px-6 py-4 font-semibold">Vendor</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold text-right">Items</th>
                <th className="px-6 py-4 font-semibold text-right">GST Amount</th>
                <th className="px-6 py-4 font-semibold text-right">Total Amount</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((bill, index) => {
                const getStatusStyle = (status: string) => {
                  switch(status) {
                    case 'Paid': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
                    case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
                    case 'Partial': return 'bg-blue-100 text-blue-700 border-blue-200';
                    case 'Unpaid': return 'bg-rose-100 text-rose-700 border-rose-200';
                    default: return 'bg-slate-100 text-slate-700 border-slate-200';
                  }
                };

                return (
                  <tr key={index} className="border-b border-slate-100/50 last:border-0 hover:bg-blue-50/30 hover:shadow-[inset_4px_0_0_0_#3b82f6] transition-all duration-200 group">
                    <td className="px-6 py-4 font-medium text-blue-600 cursor-pointer hover:underline">
                      {bill.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                          <Building2 size={14} />
                        </div>
                        <span className="font-semibold text-slate-800">{bill.vendor}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {new Date(bill.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-right">
                      {bill.items}
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-right">
                      ₹{bill.gst.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900 text-right">
                      ₹{bill.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={cn("px-2.5 py-1 text-xs font-semibold rounded-full border", getStatusStyle(bill.status))}>
                        {bill.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddForm(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800">Add Purchase Bill</h3>
                <p className="text-xs text-slate-500 mt-0.5">Record a vendor invoice or stock inward</p>
              </div>
              <button onClick={() => setShowAddForm(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors">
                <X size={18} />
              </button>
            </div>
            
            <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                     Bill Details
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700">Vendor / Supplier <span className="text-rose-500">*</span></label>
                      <input type="text" placeholder="Select or type vendor name" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700">Bill Number (Invoice #) <span className="text-rose-500">*</span></label>
                      <input type="text" placeholder="e.g. INV-10023" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700">Date <span className="text-rose-500">*</span></label>
                      <input type="date" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700">Amount (₹) <span className="text-rose-500">*</span></label>
                      <input type="number" placeholder="0.00" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
              <button type="button" onClick={() => setShowAddForm(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                Cancel
              </button>
              <button onClick={() => setShowAddForm(false)} className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all flex items-center gap-2">
                Save Purchase Bill
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
