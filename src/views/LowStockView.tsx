import React, { useState } from 'react';
import { 
  AlertTriangle, Package, ExternalLink, ArrowRight, Filter, Search, Download, 
  MapPin, Clock, BatteryWarning, PhoneCall, TrendingDown
} from 'lucide-react';
import { cn } from '../lib/utils';
import { products } from '../data';

export function LowStockView() {
  const [activeTab, setActiveTab] = useState<'critical' | 'low' | 'out'>('critical');

  const lowStockItems = [
    { id: '1', product: 'iPhone 15 Pro - 256GB', sku: 'IP15P-256', branch: 'T Nagar Branch', current: 2, threshold: 5, status: 'Critical', supplier: 'Apple India Direct' },
    { id: '2', product: 'Samsung S24 Ultra - 512GB', sku: 'S24U-512', branch: 'Saidapet Branch', current: 0, threshold: 3, status: 'Out of Stock', supplier: 'Samsung Distribution' },
    { id: '3', product: 'AirPods Pro (2nd Gen)', sku: 'APP-G2', branch: 'Mettupalayam Branch', current: 4, threshold: 10, status: 'Low', supplier: 'Tech Distributors Chennai' },
    { id: '4', product: '20W USB-C Adapter', sku: '20W-USB-C', branch: 'Central Warehouse', current: 15, threshold: 50, status: 'Low', supplier: 'Apple India Direct' },
    { id: '5', product: 'OnePlus 12 - 256GB', sku: 'OP12-256', branch: 'T Nagar Branch', current: 1, threshold: 5, status: 'Critical', supplier: 'OnePlus India' }
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Low Stock Alerts</h2>
          <p className="text-sm text-slate-500 mt-1">Monitor critical inventory levels and trigger restocks.</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} /> Export Report
          </button>
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-slate-900 rounded-xl text-sm font-bold text-white hover:bg-slate-800 transition-colors shadow-sm shadow-slate-900/20 flex items-center gap-2">
            <Filter size={16} /> Threshold Settings
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 shrink-0">
        <div className="bg-rose-50 rounded-2xl p-4 border border-rose-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <BatteryWarning size={16} className="text-rose-600" />
            <p className="text-xs font-bold text-rose-800 uppercase tracking-wider">Out of Stock</p>
          </div>
          <h3 className="text-3xl font-bold text-rose-900">8</h3>
          <p className="text-xs font-medium text-rose-700 mt-1">Requires immediate action</p>
        </div>
        <div className="bg-orange-50 rounded-2xl p-4 border border-orange-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={16} className="text-orange-600" />
            <p className="text-xs font-bold text-orange-800 uppercase tracking-wider">Critical Stock</p>
          </div>
          <h3 className="text-3xl font-bold text-orange-900">12</h3>
          <p className="text-xs font-medium text-orange-700 mt-1">&lt; 2 units remaining</p>
        </div>
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown size={16} className="text-amber-600" />
            <p className="text-xs font-bold text-amber-800 uppercase tracking-wider">Low Stock</p>
          </div>
          <h3 className="text-3xl font-bold text-amber-900">34</h3>
          <p className="text-xs font-medium text-amber-700 mt-1">Below minimum threshold</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Package size={16} className="text-slate-400" />
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Restock Value</p>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">₹4.2L</h3>
          <p className="text-xs font-medium text-slate-500 mt-1">Estimated PO total</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col flex-1 min-h-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 custom-scrollbar">
            <button 
              onClick={() => setActiveTab('critical')}
              className={cn("px-4 py-2 border rounded-lg text-sm font-bold shadow-sm whitespace-nowrap transition-colors", activeTab === 'critical' ? 'bg-orange-600 text-white border-orange-600' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50')}
            >
              Critical Level
            </button>
            <button 
              onClick={() => setActiveTab('out')}
              className={cn("px-4 py-2 border rounded-lg text-sm font-bold shadow-sm whitespace-nowrap transition-colors", activeTab === 'out' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50')}
            >
              Out of Stock
            </button>
            <button 
              onClick={() => setActiveTab('low')}
              className={cn("px-4 py-2 border rounded-lg text-sm font-bold shadow-sm whitespace-nowrap transition-colors", activeTab === 'low' ? 'bg-amber-500 text-white border-amber-500' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50')}
            >
              Low Stock
            </button>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full sm:w-64 h-10 pl-9 pr-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
            <select className="h-10 px-3 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option>All Branches</option>
              <option>T Nagar Branch</option>
              <option>Central Warehouse</option>
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200 z-10 shadow-sm">
              <tr>
                <th className="px-6 py-4 font-medium">Product Details</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium text-center">Current Stock</th>
                <th className="px-6 py-4 font-medium">Supplier Info</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {lowStockItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                     <div className="font-bold text-slate-800">{item.product}</div>
                     <div className="text-xs font-mono text-slate-500 mt-1">{item.sku}</div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                       <MapPin size={14} className="text-slate-400" /> {item.branch}
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex flex-col items-center">
                        <div className="flex items-end gap-2">
                           <span className={cn(
                              "text-2xl font-bold font-mono tracking-tight",
                              item.current === 0 ? "text-rose-600" : item.current <= 2 ? "text-orange-600" : "text-amber-600"
                           )}>
                              {item.current}
                           </span>
                           <span className="text-xs font-bold text-slate-400 mb-1.5 uppercase">/ {item.threshold}</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden max-w-[80px]">
                           <div 
                              className={cn("h-full rounded-full", item.current === 0 ? "bg-rose-500" : item.current <= 2 ? "bg-orange-500" : "bg-amber-500")}
                              style={{ width: `${Math.max(5, (item.current / item.threshold) * 100)}%` }}
                           ></div>
                        </div>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <span className="text-sm font-medium text-slate-800">{item.supplier}</span>
                     <div className="flex items-center gap-1 mt-1 text-xs text-blue-600 font-medium cursor-pointer hover:underline">
                        <PhoneCall size={10} /> View Contact
                     </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                       <button className="px-3 py-1.5 bg-slate-100 text-slate-700 font-bold rounded-lg text-xs hover:bg-slate-200 transition-colors">
                          Transfer
                       </button>
                       <button className="px-4 py-1.5 bg-blue-600 text-white font-bold rounded-lg text-xs hover:bg-blue-700 shadow-sm shadow-blue-500/20 transition-all flex items-center gap-1.5">
                          Create PO <ArrowRight size={14} />
                       </button>
                    </div>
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
