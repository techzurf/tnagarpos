import React, { useState } from 'react';
import { Package, ArrowDownRight, ArrowUpRight, History, PackageSearch, AlertTriangle, Upload } from 'lucide-react';
import { products } from '../data';
import { cn } from '../lib/utils';
import { StockCheckDashboard } from './StockCheckView';

interface InventoryViewProps {
  onNavigate?: (path: string) => void;
}

export function InventoryView({ onNavigate }: InventoryViewProps = {}) {
  const [activeView, setActiveView] = useState<'inventory' | 'stockCheck' | 'history'>('inventory');

  if (activeView === 'stockCheck') {
    return <StockCheckDashboard onBack={() => setActiveView('inventory')} viewMode="dashboard" />;
  }

  if (activeView === 'history') {
    return <StockCheckDashboard onBack={() => setActiveView('inventory')} viewMode="history" />;
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Inventory Status</h2>
          <p className="text-sm text-slate-400">Monitor stock levels across all branches</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button 
            onClick={() => onNavigate?.('bulk-import')}
            className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white/80 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50/50 transition-colors shadow-sm flex items-center gap-2"
          >
            <Upload size={16} /> Bulk Import
          </button>
          <button onClick={() => setActiveView('history')} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white/80 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50/50 transition-colors shadow-sm flex items-center gap-2">
            <History size={16} /> History Logs
          </button>
          <button onClick={() => setActiveView('stockCheck')} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
            <PackageSearch size={16} /> Stock Check
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass rounded-xl p-5 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600">
              <Package size={20} />
            </div>
          </div>
          <h3 className="text-slate-400 font-medium text-sm">Total Inventory Value</h3>
          <p className="text-2xl font-bold text-slate-800 tracking-tight mt-1">₹428,500</p>
        </div>
        <div className="glass rounded-xl p-5 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600">
              <Package size={20} />
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-600 font-medium px-2 py-1 rounded-md flex items-center gap-1">+12%</span>
          </div>
          <h3 className="text-slate-400 font-medium text-sm">Units in Stock</h3>
          <p className="text-2xl font-bold text-slate-800 tracking-tight mt-1">12,405</p>
        </div>
        <div className="glass rounded-xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-amber-100 transition-colors"></div>
          <div className="flex justify-between items-start mb-3 relative z-10">
            <div className="p-2.5 rounded-lg bg-amber-50 text-amber-600">
              <AlertTriangle size={20} />
            </div>
          </div>
          <h3 className="text-slate-400 font-medium text-sm relative z-10">Low Stock Items</h3>
          <p className="text-2xl font-bold text-slate-800 tracking-tight mt-1 relative z-10">24</p>
        </div>
        <div className="glass rounded-xl p-5 border border-rose-200 bg-rose-50/30 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div className="p-2.5 rounded-lg bg-rose-100 text-rose-600">
              <AlertTriangle size={20} />
            </div>
          </div>
          <h3 className="text-rose-600 font-medium text-sm">Out of Stock</h3>
          <p className="text-2xl font-bold text-rose-900 tracking-tight mt-1">8</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass rounded-xl p-6 border border-slate-200 shadow-sm lg:col-span-2 flex flex-col h-full">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Inventory by Store</h3>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">Detailed Report</button>
          </div>
          <div className="space-y-6 flex-1">
            {[
              { name: 'T Nagar Branch', value: 85, color: 'bg-blue-500', count: 4250, val: '₹14.5L' },
              { name: 'Mettupalayam Branch', value: 65, color: 'bg-indigo-500', count: 3200, val: '₹10.2L' },
              { name: 'Saidapet Branch', value: 45, color: 'bg-sky-500', count: 2100, val: '₹6.8L' },
              { name: 'Central Warehouse', value: 95, color: 'bg-slate-700', count: 18500, val: '₹56.4L' }
            ].map(store => (
              <div key={store.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold text-slate-700">{store.name}</span>
                  <div className="text-right">
                    <span className="text-slate-500 font-medium">{store.count.toLocaleString()} units</span>
                    <span className="text-slate-400 text-xs ml-2">({store.val})</span>
                  </div>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", store.color)} style={{ width: `${store.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col h-full">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Inventory Insights</h3>
          <div className="space-y-6 flex-1">
             <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Fast-Moving Products</h4>
                <div className="space-y-3">
                   <div className="flex justify-between items-center bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100">
                      <div>
                         <p className="text-sm font-bold text-slate-800">iPhone 15 Pro Max</p>
                         <p className="text-xs text-slate-500">24 sold today</p>
                      </div>
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded flex items-center"><ArrowUpRight size={12} className="mr-0.5" /> High Demand</span>
                   </div>
                   <div className="flex justify-between items-center bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100">
                      <div>
                         <p className="text-sm font-bold text-slate-800">20W USB-C Adapter</p>
                         <p className="text-xs text-slate-500">18 sold today</p>
                      </div>
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded flex items-center"><ArrowUpRight size={12} className="mr-0.5" /> High Demand</span>
                   </div>
                </div>
             </div>

             <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 mt-4">Dead Stock Warning</h4>
                <div className="space-y-3">
                   <div className="flex justify-between items-center bg-rose-50/50 p-2.5 rounded-lg border border-rose-100">
                      <div>
                         <p className="text-sm font-bold text-slate-800">iPhone 12 Case - Blue</p>
                         <p className="text-xs text-slate-500">0 sales in 90 days</p>
                      </div>
                      <span className="text-xs font-bold text-rose-600 bg-white px-2 py-1 rounded shadow-sm">45 Units</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
