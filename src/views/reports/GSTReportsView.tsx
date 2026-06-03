import React from 'react';
import { Download, Filter, Hash } from 'lucide-react';

export function GSTReportsView() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">GST Reports</h2>
          <p className="text-sm text-slate-500 mt-1">Tax liability, Input Tax Credit (ITC), and filing summaries.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-emerald-600 rounded-xl text-sm font-medium text-white hover:bg-emerald-700 shadow-sm flex items-center gap-2">
            Generate GSTR-3B
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-slate-800 text-white rounded-2xl p-6 shadow-sm">
           <h3 className="text-sm font-medium text-slate-400 mb-2">Total Output GST (Collected)</h3>
           <p className="text-3xl font-extrabold text-white">₹3,45,600</p>
           <p className="text-xs text-slate-400 mt-2">from sales invoices</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
           <h3 className="text-sm font-bold text-slate-500 mb-2">Input Tax Credit (ITC)</h3>
           <p className="text-3xl font-extrabold text-emerald-600">₹2,10,400</p>
           <p className="text-xs text-slate-400 mt-2 font-medium">from purchase bills</p>
        </div>
        <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100 shadow-sm">
           <h3 className="text-sm font-bold text-blue-700 mb-2">Net GST Payable</h3>
           <p className="text-3xl font-extrabold text-blue-800">₹1,35,200</p>
           <p className="text-xs text-blue-500 mt-2 font-medium">Output - Input</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-6 overflow-hidden">
        <h3 className="font-bold text-slate-800 mb-4">Tax Head Breakdown</h3>
        <table className="w-full text-left">
           <thead>
              <tr className="border-b border-slate-100">
                 <th className="pb-3 text-xs font-bold text-slate-500 uppercase">Tax Head</th>
                 <th className="pb-3 text-xs font-bold text-slate-500 uppercase text-right">Output Tax (₹)</th>
                 <th className="pb-3 text-xs font-bold text-slate-500 uppercase text-right">Input Credit (₹)</th>
                 <th className="pb-3 text-xs font-bold text-slate-500 uppercase text-right">Payable (₹)</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-slate-50">
              <tr className="hover:bg-slate-50/50">
                 <td className="py-4 text-sm font-bold text-slate-800">CGST</td>
                 <td className="py-4 text-sm text-slate-700 font-medium text-right">1,20,000</td>
                 <td className="py-4 text-sm text-emerald-600 font-medium text-right">- 60,000</td>
                 <td className="py-4 text-sm text-blue-700 font-bold text-right">60,000</td>
              </tr>
              <tr className="hover:bg-slate-50/50">
                 <td className="py-4 text-sm font-bold text-slate-800">SGST</td>
                 <td className="py-4 text-sm text-slate-700 font-medium text-right">1,20,000</td>
                 <td className="py-4 text-sm text-emerald-600 font-medium text-right">- 60,000</td>
                 <td className="py-4 text-sm text-blue-700 font-bold text-right">60,000</td>
              </tr>
              <tr className="hover:bg-slate-50/50 border-b-2 border-slate-100">
                 <td className="py-4 text-sm font-bold text-slate-800">IGST</td>
                 <td className="py-4 text-sm text-slate-700 font-medium text-right">1,05,600</td>
                 <td className="py-4 text-sm text-emerald-600 font-medium text-right">- 90,400</td>
                 <td className="py-4 text-sm text-blue-700 font-bold text-right">15,200</td>
              </tr>
           </tbody>
        </table>
      </div>
    </div>
  );
}
