import React from 'react';
import { DollarSign, Download, Filter, PieChart, Activity } from 'lucide-react';

export function PnLReportsView() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Profit & Loss</h2>
          <p className="text-sm text-slate-500 mt-1">Financial summary and profitability metrics.</p>
        </div>
        <div className="flex gap-3">
          <select className="px-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-600 focus:outline-none shadow-sm">
            <option>This Financial Year</option>
            <option>Last Quarter</option>
            <option>This Month</option>
          </select>
          <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 shadow-sm flex items-center gap-2">
            <Download size={16} />
            Export Statement
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
           <h3 className="text-sm font-bold text-slate-500 mb-2">Total Revenue</h3>
           <p className="text-2xl font-extrabold text-blue-600">₹1,42,50,000</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
           <h3 className="text-sm font-bold text-slate-500 mb-2">Cost of Goods Sold</h3>
           <p className="text-2xl font-extrabold text-slate-800">₹98,20,000</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-emerald-500/20 shadow-sm relative overflow-hidden">
           <h3 className="text-sm font-bold text-emerald-700 mb-2">Gross Profit</h3>
           <p className="text-2xl font-extrabold text-emerald-600">₹44,30,000</p>
           <p className="text-xs font-bold text-emerald-500 mt-2">Margin: 31.08%</p>
        </div>
        <div className="bg-slate-900 rounded-2xl p-6 shadow-xl relative overflow-hidden">
           <h3 className="text-sm font-bold text-slate-400 mb-2">Net Profit</h3>
           <p className="text-2xl font-extrabold text-white">₹28,50,000</p>
           <p className="text-xs font-bold text-emerald-400 mt-2">Margin: 20.00%</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-8 max-w-4xl">
         <h3 className="font-bold text-slate-800 text-lg mb-6 border-b border-slate-100 pb-4">P&L Statement Structure</h3>
         
         <div className="space-y-4">
            <div className="flex justify-between items-center text-sm font-bold text-slate-800">
               <span>Sales Revenue</span>
               <span>₹1,42,50,000</span>
            </div>
            <div className="pl-6 space-y-2 text-sm text-slate-600">
               <div className="flex justify-between"><span>Less: Sales Returns</span><span>-₹1,50,000</span></div>
            </div>
            <div className="flex justify-between items-center text-sm font-bold text-slate-800 pt-3 border-t border-slate-100">
               <span>Net Sales</span>
               <span>₹1,41,00,000</span>
            </div>

            <div className="mt-8"></div>
            
            <div className="flex justify-between items-center text-sm font-bold text-rose-700">
               <span>Cost of Goods Sold (COGS)</span>
               <span>-₹98,20,000</span>
            </div>
            <div className="pl-6 space-y-2 text-sm text-slate-600">
               <div className="flex justify-between"><span>Opening Stock</span><span>₹20,00,000</span></div>
               <div className="flex justify-between"><span>Add: Purchases</span><span>₹1,00,00,000</span></div>
               <div className="flex justify-between"><span>Less: Closing Stock</span><span>-₹21,80,000</span></div>
            </div>

            <div className="flex justify-between items-center text-base font-extrabold text-emerald-600 pt-4 border-t-2 border-slate-200 mt-4">
               <span>Gross Profit</span>
               <span>₹42,80,000</span>
            </div>
            
            <div className="mt-8"></div>

            <div className="flex justify-between items-center text-sm font-bold text-amber-700">
               <span>Operating Expenses</span>
               <span>-₹14,30,000</span>
            </div>
            <div className="pl-6 space-y-2 text-sm text-slate-600">
               <div className="flex justify-between"><span>Rent & Utilities</span><span>₹5,50,000</span></div>
               <div className="flex justify-between"><span>Salaries & Wages</span><span>₹6,80,000</span></div>
               <div className="flex justify-between"><span>Marketing</span><span>₹1,20,000</span></div>
               <div className="flex justify-between"><span>Misc Expenses</span><span>₹80,000</span></div>
            </div>

            <div className="flex justify-between items-center text-xl font-extrabold text-slate-900 pt-6 border-t-4 border-slate-900 mt-6">
               <span>Net Profit Before Tax</span>
               <span>₹28,50,000</span>
            </div>
         </div>
      </div>
    </div>
  );
}
