import React from 'react';
import { Construction } from 'lucide-react';

export function PurchaseReportsView() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-in fade-in zoom-in-95 duration-300">
      <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-3xl flex items-center justify-center mb-6 shadow-sm border border-blue-100">
        <Construction size={40} />
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Purchase Reports</h2>
      <p className="text-slate-500 max-w-md mx-auto">This report is currently being generated. Check back soon for detailed insights on your branch purchases.</p>
    </div>
  );
}
