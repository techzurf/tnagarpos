import React, { useState } from 'react';
import { QrCode, Search, Filter, Download, Plus, Printer, RefreshCw } from 'lucide-react';
import { cn } from '../../lib/utils';
import { products } from '../../data';

export function QRGeneratorView() {
  const [selectedBranch, setSelectedBranch] = useState('All Branches');

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">QR Generator</h2>
          <p className="text-sm text-slate-500 mt-1">Generate and manage unique QR codes for products.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <RefreshCw size={16} />
            Bulk Generate
          </button>
          <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2">
            <Plus size={16} />
            New Custom QR
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm flex flex-col">
        <div className="p-4 border-b border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/50">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products to generate QR..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 shadow-sm"
            />
          </div>
          <div className="flex items-center gap-3">
             <select 
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-600 px-3 py-2 shadow-sm focus:outline-none"
             >
              <option>All Branches</option>
              <option>T Nagar Branch</option>
              <option>Saidapet</option>
              <option>Mettupalayam</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
              <Filter size={16} />
              Filter
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 bg-slate-50/50">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-sm hover:shadow-md transition-all group">
              <div className="flex gap-4 items-start mb-4">
                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-xl object-cover bg-slate-50 border border-slate-100" />
                <div>
                  <h3 className="font-bold text-slate-800 text-sm line-clamp-2 leading-tight">{product.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{product.sku}</p>
                </div>
              </div>
              
              <div className="bg-slate-50 rounded-xl p-4 flex flex-col items-center justify-center border border-slate-100 mb-4 group-hover:border-blue-100 transition-colors">
                <QrCode size={100} className="text-slate-800" strokeWidth={1} />
                <span className="text-[10px] font-mono text-slate-400 mt-2 tracking-widest">{product.id}-QR-{Math.floor(Math.random() * 1000)}</span>
              </div>

              <div className="flex justify-between items-center mt-4">
                <div className="text-sm font-bold text-blue-600">₹{product.price.toLocaleString('en-IN')}</div>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" title="Download">
                    <Download size={16} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" title="Print Tag">
                    <Printer size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
