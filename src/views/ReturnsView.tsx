import React, { useState } from 'react';
import { RotateCcw, Search, Filter, Receipt, CheckCircle, AlertCircle, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function ReturnsView() {
  const returns = [
    { id: 'RTN-001', invId: 'INV-2023184', customer: 'John Doe', amount: 249.00, status: 'Approved', type: 'Refund', date: 'Today, 09:30 AM' },
    { id: 'RTN-002', invId: 'INV-2023150', customer: 'Walk-in Customer', amount: 19.00, status: 'Pending Approval', type: 'Exchange', date: 'Today, 11:45 AM' },
    { id: 'RTN-003', invId: 'INV-2023098', customer: 'Sarah Smith', amount: 1199.00, status: 'Rejected', type: 'Refund', date: 'Yesterday' },
  ];

  const [showReturnForm, setShowReturnForm] = useState(false);

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Returns & Refunds</h2>
          <p className="text-sm text-slate-400">Manage customer returns, exchanges and refund requests</p>
        </div>
        <button onClick={() => setShowReturnForm(true)} className="w-full sm:w-auto justify-center px-5 py-2.5 bg-rose-600 rounded-xl text-sm font-medium text-white hover:bg-rose-700 transition-colors shadow-lg shadow-rose-600/20 active:scale-95 flex items-center gap-2">
          <RotateCcw size={16} /> Process Return
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="glass rounded-xl p-5 border border-slate-200">
          <div className="text-slate-400 font-medium text-sm mb-1">Pending Approvals</div>
          <p className="text-2xl font-bold text-slate-800">12</p>
        </div>
        <div className="glass rounded-xl p-5 border border-slate-200">
          <div className="text-slate-400 font-medium text-sm mb-1">Today's Returns Value</div>
          <p className="text-2xl font-bold text-slate-800">₹268.00</p>
        </div>
        <div className="glass rounded-xl p-5 border border-slate-200">
          <div className="text-slate-400 font-medium text-sm mb-1">Exchange Rate</div>
          <p className="text-2xl font-bold text-slate-800">4.2%</p>
        </div>
      </div>

      <div className="glass rounded-2xl flex-1 flex flex-col overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100/50 flex justify-between items-center bg-white/80">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search by Return ID or Invoice..." 
              className="w-full h-9 pl-9 pr-4 bg-white/80 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-white/80 border border-slate-200 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50/50 transition-colors flex items-center gap-2">
              <Filter size={14} /> Status
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-slate-50/50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-medium">Return ID</th>
                <th className="px-6 py-4 font-medium">Original Invoice</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 bg-white/80">
              {returns.map((rtn) => (
                <tr key={rtn.id} className="hover:bg-blue-50/50 transition-all duration-200">
                  <td className="px-6 py-4 font-semibold text-slate-800">{rtn.id}</td>
                  <td className="px-6 py-4 text-blue-600 font-medium flex items-center gap-1.5 cursor-pointer hover:underline">
                    <Receipt size={14} /> {rtn.invId}
                  </td>
                  <td className="px-6 py-4 text-slate-700">{rtn.customer}</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">₹{(rtn.amount).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded text-xs font-medium border border-slate-200">
                      {rtn.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium w-fit border",
                      rtn.status === 'Approved' && "bg-emerald-50 text-emerald-600 border-emerald-200",
                      rtn.status === 'Pending Approval' && "bg-amber-50 text-amber-600 border-amber-200",
                      rtn.status === 'Rejected' && "bg-rose-50 text-rose-600 border-rose-200"
                    )}>
                      {rtn.status === 'Approved' && <CheckCircle size={12} />}
                      {rtn.status === 'Pending Approval' && <Clock size={12} />}
                      {rtn.status === 'Rejected' && <AlertCircle size={12} />}
                      {rtn.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-blue-600 transition-colors font-medium text-xs border border-slate-200 rounded px-3 py-1.5 hover:border-blue-200 hover:bg-blue-50">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {showReturnForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowReturnForm(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800">Process Customer Return</h3>
                <p className="text-xs text-slate-500 mt-0.5">Process refund, exchange or generate store credit</p>
              </div>
              <button onClick={() => setShowReturnForm(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setShowReturnForm(false); }} className="flex flex-col flex-1 overflow-hidden" id="return-form">
              <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Original Invoice Number <span className="text-rose-500">*</span></label>
                    <input type="text" placeholder="e.g. INV-2023184" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Customer Name / Phone <span className="text-rose-500">*</span></label>
                    <input type="text" placeholder="Search customer..." className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                  </div>
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Products to Return <span className="text-rose-500">*</span></label>
                    <select multiple className="w-full h-32 p-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow custom-scrollbar" required>
                       <option>iPhone 15 Pro Max - 256GB Titanium (x1)</option>
                       <option>AirPods Pro Gen 2 (x1)</option>
                       <option>20W USB-C Power Adapter (x2)</option>
                    </select>
                    <p className="text-[10px] text-slate-400 mt-1">Hold Ctrl/Cmd to select multiple items being returned from the invoice</p>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Condition of Item <span className="text-rose-500">*</span></label>
                    <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required>
                       <option>Sealed / Unopened</option>
                       <option>Opened - Like New</option>
                       <option>Damaged / Defective</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Return Type <span className="text-rose-500">*</span></label>
                    <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required>
                       <option>Refund</option>
                       <option>Exchange</option>
                       <option>Store Credit</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Reason for Return <span className="text-rose-500">*</span></label>
                    <textarea rows={2} placeholder="Briefly describe the reason for return/exchange..." className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow resize-none" required></textarea>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                <button type="button" onClick={() => setShowReturnForm(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="submit" form="return-form" className="px-5 py-2.5 bg-rose-600 text-white text-sm font-bold hover:bg-rose-700 shadow-sm shadow-rose-500/20 rounded-xl transition-all flex items-center justify-center gap-2">
                  <RotateCcw size={16} />
                  Confirm Return
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Clock({ className, size }: { className?: string, size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );
}
