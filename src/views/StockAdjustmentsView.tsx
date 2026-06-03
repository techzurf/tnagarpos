import React, { useState } from 'react';
import { 
  ArrowRightLeft, Search, Filter, Plus, FileText, CheckCircle2, Clock, 
  MapPin, Package, Download, AlertTriangle, ScanBarcode, User,
  ChevronRight, ArrowLeft, XCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { products } from '../data';

const ADJUSTMENTS = [
  { id: 'ADJ-2024-089', product: 'iPhone 15 Pro Max', sku: 'IP15P-256', branch: 'T Nagar Branch', prevQty: 15, newQty: 14, diff: -1, reason: 'Damaged Stock', date: 'Today, 10:30 AM', user: 'Admin', status: 'Approved' },
  { id: 'ADJ-2024-088', product: 'Samsung Galaxy S24', sku: 'SGS24-128', branch: 'Central Warehouse', prevQty: 100, newQty: 105, diff: +5, reason: 'Audit Mismatch', date: 'Yesterday', user: 'Ramesh K.', status: 'Approved' },
  { id: 'ADJ-2024-087', product: 'AirPods Pro (2nd Gen)', sku: 'APP-G2', branch: 'Saidapet Branch', prevQty: 12, newQty: 11, diff: -1, reason: 'Missing Stock', date: 'Oct 25, 2026', user: 'Suresh M.', status: 'Pending Review' },
  { id: 'ADJ-2024-086', product: '20W Power Adapter', sku: '20W-PWR', branch: 'Mettupalayam Branch', prevQty: 45, newQty: 43, diff: -2, reason: 'Supplier Defect', date: 'Oct 24, 2026', user: 'Admin', status: 'Approved' },
];

export function StockAdjustmentsView() {
  const [activeView, setActiveView] = useState<'list' | 'create'>('list');

  if (activeView === 'create') {
    return <AdjustmentCreationView onBack={() => setActiveView('list')} />;
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Stock Adjustments</h2>
          <p className="text-sm text-slate-500 mt-1">Manage manual inventory corrections, damages, and audit discrepancies.</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} /> Export Logs
          </button>
          <button onClick={() => setActiveView('create')} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-slate-900 rounded-xl text-sm font-bold text-white hover:bg-slate-800 transition-colors shadow-sm shadow-slate-900/20 flex items-center gap-2">
            <Plus size={16} /> Add Adjustment
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 shrink-0">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Total Adjustments (This Month)</p>
          <h3 className="text-2xl font-bold text-slate-800">45</h3>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
           <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Value Lost (Damages)</p>
           <h3 className="text-2xl font-bold text-rose-600">-₹45,200</h3>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm bg-orange-50/30">
          <p className="text-xs font-semibold text-orange-600 uppercase tracking-wider mb-2">Pending Review</p>
          <h3 className="text-2xl font-bold text-orange-800">3</h3>
          <p className="text-xs font-medium text-orange-600/80 mt-1">Requires Admin Approval</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
           <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Most Common Reason</p>
           <h3 className="text-lg font-bold text-slate-800 mt-1 truncate">Audit Mismatch</h3>
        </div>
      </div>

      {/* Table Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col flex-1 min-h-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 custom-scrollbar">
            <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm whitespace-nowrap">All Adjustments</button>
            <button className="px-3 py-1.5 bg-transparent border border-transparent rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 whitespace-nowrap">Damages</button>
            <button className="px-3 py-1.5 bg-transparent border border-transparent rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 whitespace-nowrap">Pending Approval</button>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search ADJ ID, Product..." 
                className="w-full sm:w-64 h-9 pl-9 pr-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
            <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2 shrink-0">
              <Filter size={14} /> <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200 z-10 shadow-sm">
              <tr>
                <th className="px-6 py-4 font-medium">Adjustment ID & Date</th>
                <th className="px-6 py-4 font-medium">Product Details</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium text-center">Change</th>
                <th className="px-6 py-4 font-medium">Reason</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {ADJUSTMENTS.map((adj) => (
                <tr key={adj.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                     <div className="font-bold text-slate-800">{adj.id}</div>
                     <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                        <Clock size={12} className="shrink-0" /> {adj.date}
                     </div>
                     <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-0.5">
                        <User size={10} className="shrink-0" /> {adj.user}
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="font-bold text-slate-800">{adj.product}</div>
                     <div className="text-xs font-mono text-slate-500 mt-1">{adj.sku}</div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                       <MapPin size={14} className="text-slate-400" /> {adj.branch}
                     </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                     <div className="flex items-center justify-center gap-3">
                         <span className="text-sm font-medium text-slate-500">{adj.prevQty}</span>
                         <ArrowRightLeft size={14} className="text-slate-300" />
                         <span className="text-sm font-bold text-slate-800">{adj.newQty}</span>
                     </div>
                     <div className="mt-1">
                        <span className={cn(
                           "text-xs font-bold px-2 py-0.5 rounded",
                           adj.diff < 0 ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"
                        )}>
                           {adj.diff > 0 ? '+' : ''}{adj.diff}
                        </span>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <span className="text-sm font-medium text-slate-700">{adj.reason}</span>
                  </td>
                  <td className="px-6 py-4">
                     <span className={cn(
                        "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold w-max border",
                        adj.status === 'Approved' ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-orange-50 text-orange-700 border-orange-200"
                      )}>
                        {adj.status === 'Approved' ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                        {adj.status}
                      </span>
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

function AdjustmentCreationView({ onBack }: { onBack: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1000px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0 mb-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white border border-transparent hover:border-slate-300 rounded-xl transition-colors shadow-sm shadow-transparent hover:shadow-sm shrink-0">
            <ArrowLeft className="text-slate-600" size={20} />
          </button>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">New Stock Adjustment</h2>
            <p className="text-sm text-slate-500 mt-1">Manual inventory correction record.</p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <button onClick={onBack} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
             Cancel
           </button>
           <button onClick={onBack} className="flex-1 sm:flex-none justify-center px-6 py-2 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20 flex items-center gap-2">
             <CheckCircle2 size={16} /> Submit Adjustment
           </button>
        </div>
      </div>

      <div className="space-y-6 pb-20">
         {/* Location & Details */}
         <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50/80 rounded-bl-full -z-10"></div>
             <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">Basic Info</h3>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Date</label>
                  <input type="date" className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" defaultValue="2026-10-26" />
               </div>
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Branch / Warehouse</label>
                  <select className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                    <option>Central Warehouse</option>
                    <option>T Nagar Branch</option>
                  </select>
               </div>
               <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Adjustment Reason</label>
                  <select className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                    <option>Damaged Stock / Broken</option>
                    <option>Missing Stock</option>
                    <option>Audit Mismatch (Found Extra)</option>
                    <option>Supplier Defect</option>
                    <option>Manual Staff Correction</option>
                  </select>
               </div>
             </div>
         </div>

         {/* Product Modification */}
         <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
               <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2"><Package size={16} className="text-slate-400" /> Products to Adjust</h3>
               <div className="relative w-72">
                  <ScanBarcode className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="text" placeholder="Scan Barcode or Search SKU..." className="w-full h-9 pl-9 pr-3 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-inner" />
               </div>
             </div>

             <div className="p-6">
                {/* Example Product row that would appear after scanning/searching */}
                <div className="border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                   <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                         <h4 className="font-bold text-slate-800 text-lg">iPhone 15 Pro Max - 256GB</h4>
                         <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-mono font-bold">IP15P-256</span>
                      </div>
                      <p className="text-sm text-slate-500">Central Warehouse • Default Rack</p>
                   </div>

                   <div className="flex items-center gap-6 w-full md:w-auto p-4 md:p-0 bg-slate-50 md:bg-transparent rounded-xl md:rounded-none">
                      <div className="text-center">
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Current</p>
                         <div className="w-20 h-11 bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-600 text-lg">
                            45
                         </div>
                      </div>
                      <ArrowRightLeft className="text-slate-300" size={20} />
                      <div className="text-center">
                         <p className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1">New Qty</p>
                         <input type="number" defaultValue="44" className="w-20 h-11 px-2 text-center bg-white border border-blue-400 rounded-lg font-bold text-blue-800 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm" />
                      </div>
                      <div className="text-center pt-5 pl-2">
                         <span className="text-rose-600 font-bold text-sm bg-rose-50 px-2 py-1 rounded">-1</span>
                      </div>
                      <div className="pt-5 pl-2">
                         <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                            <XCircle size={20} />
                         </button>
                      </div>
                   </div>
                </div>
             </div>
         </div>

         {/* Notes */}
         <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2"><FileText size={16} className="text-slate-400" /> Remarks & Evidence</h3>
            <textarea rows={3} placeholder="Please provide details on why this adjustment is being made. For damages, reference the incident report..." className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 custom-scrollbar mb-4"></textarea>
            
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer">
               <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-3">
                  <Download size={20} className="rotate-180" />
               </div>
               <p className="font-bold text-slate-700 text-sm">Upload Photo Evidence</p>
               <p className="text-xs text-slate-500 mt-1">JPEG, PNG up to 10MB</p>
            </div>
         </div>
      </div>
    </div>
  );
}
