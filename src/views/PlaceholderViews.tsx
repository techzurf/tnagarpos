import React from 'react';
import { Construction } from 'lucide-react';

export function StockAdjustmentsView() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white rounded-2xl border border-slate-200/60 shadow-sm">
      <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-3xl flex items-center justify-center mb-6 shadow-sm border border-blue-100">
        <Construction size={40} />
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Stock Adjustments</h2>
      <p className="text-slate-500 max-w-md mx-auto">Interface for manual inventory corrections, shrinkage logging, and stock reconciliation.</p>
    </div>
  );
}


export function PaymentsView() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white rounded-2xl border border-slate-200/60 shadow-sm">
      <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-3xl flex items-center justify-center mb-6 shadow-sm border border-blue-100">
        <Construction size={40} />
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Payments Log</h2>
      <p className="text-slate-500 max-w-md mx-auto">Track incoming settlements from payment gateways, cash deposits, and credit accounts.</p>
    </div>
  );
}
