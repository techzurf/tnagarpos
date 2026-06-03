import React from 'react';
import { IndianRupee, ArrowUpRight, ArrowDownRight, FileText, Download, Filter, X } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { salesData } from '../data';

export function AccountsView() {
  const [showLedgerForm, setShowLedgerForm] = React.useState(false);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Financial Overview</h2>
          <p className="text-sm text-slate-400">Track revenue, expenses, and profit margins</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white/80 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50/50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} /> Export CSV
          </button>
          <button onClick={() => setShowLedgerForm(true)} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-slate-900 rounded-lg text-sm font-medium text-white hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2">
            <FileText size={16} /> New Ledger Entry
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-xl p-6 border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-slate-400 font-medium">Total Revenue (inc. GST)</h3>
            <span className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><ArrowUpRight size={18} /></span>
          </div>
          <p className="text-3xl font-bold text-slate-800 mb-2">₹142,500.00</p>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-emerald-600 font-medium">+15.2%</span>
            <span className="text-slate-400">vs last month</span>
          </div>
        </div>
        
        <div className="glass rounded-xl p-6 border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-slate-400 font-medium">Total Expenses</h3>
            <span className="p-2 bg-rose-50 text-rose-600 rounded-lg"><ArrowDownRight size={18} /></span>
          </div>
          <p className="text-3xl font-bold text-slate-800 mb-2">₹45,230.50</p>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-rose-600 font-medium">+4.1%</span>
            <span className="text-slate-400">vs last month</span>
          </div>
        </div>

        <div className="glass rounded-xl p-6 border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-24 bg-blue-500/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-white/70 font-medium">Net Profit</h3>
              <span className="p-2 bg-white/10 text-white rounded-lg backdrop-blur-md border border-white/20"><IndianRupee size={18} /></span>
            </div>
            <p className="text-3xl font-bold text-white mb-2">₹97,269.50</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-emerald-400 font-medium">+22.4%</span>
              <span className="text-white/60">vs last month</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass rounded-2xl lg:col-span-2 flex flex-col p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Income vs Expenses</h3>
          <div className="h-72 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} tickFormatter={(value) => `₹${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#F8FAFC' }}
                />
                <Bar dataKey="sales" name="Income" fill="#0F172A" radius={[4, 4, 0, 0]} barSize={32} />
                <Bar dataKey="profit" name="Expenses" fill="#38BDF8" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 flex flex-col shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Recent Transactions</h3>
            <button className="text-slate-400 hover:text-slate-700 bg-slate-50/50 p-1.5 rounded"><Filter size={16} /></button>
          </div>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {[
              { title: 'Vendor Payment - Samsung India', id: 'TXN-001', amount: -24500, date: 'Today, 14:30' },
              { title: 'Branch Sales - T Nagar', id: 'TXN-002', amount: 112450, date: 'Today, 18:00' },
              { title: 'Branch Sales - Mettupalayam', id: 'TXN-003', amount: 89000, date: 'Today, 18:00' },
              { title: 'IGST Input Tax Credit', id: 'TXN-004', amount: 18450, date: 'Yesterday, 09:15' },
              { title: 'Utility Bills & Maintenance', id: 'TXN-005', amount: -6450, date: 'Yesterday, 11:00' },
            ].map(txn => (
              <div key={txn.id} className="flex justify-between items-center p-3 rounded-lg hover:bg-slate-50/50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${txn.amount > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                    {txn.amount > 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800 group-hover:text-blue-600 transition-colors">{txn.title}</p>
                    <p className="text-xs text-slate-400">{txn.date} • {txn.id}</p>
                  </div>
                </div>
                <span className={`text-sm font-bold ${txn.amount > 0 ? 'text-emerald-600' : 'text-slate-900'}`}>
                  {txn.amount > 0 ? '+' : ''}{txn.amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
                </span>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50/50 transition-colors">
            View Complete Ledger
          </button>
        </div>
      </div>
      
      {showLedgerForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowLedgerForm(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800">New Ledger Entry</h3>
                <p className="text-xs text-slate-500 mt-0.5">Record a manual financial transaction</p>
              </div>
              <button onClick={() => setShowLedgerForm(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setShowLedgerForm(false); }} className="flex flex-col flex-1 overflow-hidden" id="ledger-form">
              <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Entry Type <span className="text-rose-500">*</span></label>
                    <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required>
                       <option>Income</option>
                       <option>Expense</option>
                       <option>Asset</option>
                       <option>Liability</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Amount (₹) <span className="text-rose-500">*</span></label>
                    <input type="number" placeholder="0.00" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Date <span className="text-rose-500">*</span></label>
                    <input type="date" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Account / Ledger Head <span className="text-rose-500">*</span></label>
                    <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required>
                       <option>Sales Account</option>
                       <option>Bank Account (HDFC)</option>
                       <option>Cash in Hand</option>
                       <option>Supplier Payables</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Particulars / Description <span className="text-rose-500">*</span></label>
                    <textarea rows={2} placeholder="Brief description of the transaction..." className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow resize-none" required></textarea>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                <button type="button" onClick={() => setShowLedgerForm(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="submit" form="ledger-form" className="px-5 py-2.5 bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 shadow-sm shadow-slate-900/20 rounded-xl transition-all flex items-center gap-2">
                  <FileText size={16} />
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
