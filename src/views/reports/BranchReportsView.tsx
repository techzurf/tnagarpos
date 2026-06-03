import React from 'react';
import { Download, Building2 } from 'lucide-react';
import { stores } from '../../data';

export function BranchReportsView() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Branch Performance</h2>
          <p className="text-sm text-slate-500 mt-1">Compare sales, inventory, and KPIs across all locations.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 shadow-sm flex items-center gap-2">
          <Download size={16} /> Export
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {stores.map((s, i) => (
            <div key={s.id} className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
               <div className="flex gap-4 items-center border-b border-slate-100 pb-4 mb-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                     <Building2 size={24} />
                  </div>
                  <div>
                     <h3 className="font-bold text-lg text-slate-800">{s.name}</h3>
                     <p className="text-xs text-slate-500">{s.location}</p>
                  </div>
               </div>
               
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                     <span className="text-sm text-slate-500">Daily Sales</span>
                     <span className="text-sm font-bold text-slate-800">₹{s.todaySales.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-sm text-slate-500">Monthly Target</span>
                     <span className="text-sm font-bold text-emerald-600">85% Achieved</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-sm text-slate-500">Inventory Items</span>
                     <span className="text-sm font-bold text-slate-800">{1500 - i * 150}</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-sm text-slate-500">Active Staff</span>
                     <span className="text-sm font-bold text-slate-800">{s.activeUsers}</span>
                  </div>
               </div>
               
               <button className="w-full mt-6 py-2.5 bg-slate-50 text-slate-700 hover:bg-slate-100 rounded-lg text-sm font-bold transition-colors">
                  View Detailed Branch Report
               </button>
            </div>
         ))}
      </div>
    </div>
  );
}
