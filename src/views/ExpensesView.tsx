import React, { useState } from 'react';
import { Plus, Search, Filter, Calendar, CreditCard, Receipt, FileText, Download, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function ExpensesView() {
  const expenseData = [
    { name: 'Mon', amount: 4500 },
    { name: 'Tue', amount: 3200 },
    { name: 'Wed', amount: 8900 },
    { name: 'Thu', amount: 2100 },
    { name: 'Fri', amount: 5600 },
    { name: 'Sat', amount: 1200 },
    { name: 'Sun', amount: 900 },
  ];

  const expensesList = [
    { id: 'EXP-101', date: '2023-10-27', category: 'Rent', description: 'Store Rent - T Nagar', amount: 45000, method: 'Bank Transfer', branch: 'T Nagar' },
    { id: 'EXP-102', date: '2023-10-27', category: 'Utilities', description: 'Electricity Bill', amount: 8450, method: 'UPI', branch: 'T Nagar' },
    { id: 'EXP-103', date: '2023-10-26', category: 'Salary', description: 'Advance Salary - Rahul', amount: 15000, method: 'Cash', branch: 'Saidapet' },
    { id: 'EXP-104', date: '2023-10-26', category: 'Maintenance', description: 'AC Repair', amount: 3500, method: 'UPI', branch: 'Mettupalayam' },
    { id: 'EXP-105', date: '2023-10-25', category: 'Marketing', description: 'Facebook Ads', amount: 12000, method: 'Credit Card', branch: 'HQ' },
  ];

  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Expenses</h2>
          <p className="text-sm text-slate-500 mt-1">Track branch-wise operational expenses and utility bills.</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white/80 border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2 backdrop-blur-xl">
            <Download size={16} />
            Export Data
          </button>
          <button onClick={() => setShowAddForm(true)} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2">
            <Plus size={16} />
            Record Expense
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-6 border border-slate-200/60 flex flex-col h-80">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-800">Expense Overview</h3>
              <p className="text-sm text-slate-500">Daily outflow tracking</p>
            </div>
            <select className="bg-slate-50 border border-slate-200 text-sm font-medium text-slate-600 rounded-lg px-3 py-1.5 focus:outline-none">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="flex-1 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expenseData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} tickFormatter={(value) => `₹${value/1000}k`} />
                <Tooltip 
                  cursor={{ fill: '#F1F5F9' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [`₹${value}`, 'Amount']}
                />
                <Bar dataKey="amount" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-2xl p-5 border border-slate-200/60">
            <div className="text-slate-500 text-sm font-medium mb-1">Total Expenses (This Month)</div>
            <div className="text-3xl font-bold text-rose-600">₹2,84,500</div>
            <div className="flex items-center gap-2 mt-2 text-sm">
              <span className="text-rose-500 font-semibold">+18.5%</span>
              <span className="text-slate-400">vs last month</span>
            </div>
          </div>
          
          <div className="glass rounded-2xl p-5 border border-slate-200/60 flex-1">
            <h3 className="font-bold text-slate-800 mb-4">By Category</h3>
            <div className="space-y-3">
              {[
                { name: 'Rent', value: '45%', amount: '₹1,28,000' },
                { name: 'Salaries', value: '35%', amount: '₹98,500' },
                { name: 'Utilities', value: '12%', amount: '₹34,000' },
                { name: 'Other', value: '8%', amount: '₹24,000' },
              ].map((cat, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-slate-700">{cat.name}</span>
                    <span className="font-semibold text-slate-900">{cat.amount}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: cat.value }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/50">
          <h3 className="font-bold text-slate-800">Recent Transactions</h3>
          <div className="flex items-center gap-3">
            <select className="bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-600 px-3 py-2 shadow-sm focus:outline-none">
              <option>All Branches</option>
              <option>T Nagar</option>
              <option>Saidapet</option>
            </select>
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
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Branch</th>
                <th className="px-6 py-4 font-semibold">Payment Method</th>
                <th className="px-6 py-4 font-semibold text-right">Amount</th>
                <th className="px-6 py-4 font-semibold text-center">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {expensesList.map((exp, index) => (
                <tr key={index} className="border-b border-slate-100/50 last:border-0 hover:bg-blue-50/30 hover:shadow-[inset_4px_0_0_0_#3b82f6] transition-all duration-200">
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-400" />
                      {new Date(exp.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-slate-800">{exp.description}</span>
                    <div className="text-xs text-slate-400 mt-0.5">{exp.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">
                      {exp.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {exp.branch}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-2">
                      <CreditCard size={14} className="text-slate-400" />
                      {exp.method}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-rose-600 text-right">
                    -₹{exp.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors inline-block">
                      <FileText size={16} />
                    </button>
                  </td>
                </tr>
              ))}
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
                <h3 className="font-bold text-slate-800">Record Expense</h3>
                <p className="text-xs text-slate-500 mt-0.5">Add a new operational expense</p>
              </div>
              <button onClick={() => setShowAddForm(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors">
                <X size={18} />
              </button>
            </div>
            
            <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                     Expense Details
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700">Category <span className="text-rose-500">*</span></label>
                      <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow">
                         <option value="">Select Category</option>
                         <option>Rent</option>
                         <option>Utilities</option>
                         <option>Salary</option>
                         <option>Maintenance</option>
                         <option>Marketing</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700">Date <span className="text-rose-500">*</span></label>
                      <input type="date" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700">Amount (₹) <span className="text-rose-500">*</span></label>
                      <input type="number" placeholder="0.00" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700">Branch <span className="text-rose-500">*</span></label>
                      <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow">
                         <option>T Nagar</option>
                         <option>Saidapet</option>
                         <option>Mettupalayam</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700">Description <span className="text-rose-500">*</span></label>
                      <textarea rows={3} placeholder="Describe this expense..." className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow resize-none" required></textarea>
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
                Save Expense
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
