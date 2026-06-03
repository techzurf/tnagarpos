import React, { useState } from 'react';
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Upload } from 'lucide-react';
import { products } from '../data';
import { cn } from '../lib/utils';
import { AddProductForm } from './AddProductView';

interface ProductsViewProps {
  onNavigate?: (path: string) => void;
}

export function ProductsView({ onNavigate }: ProductsViewProps = {}) {
  const [isAdding, setIsAdding] = useState(false);

  if (isAdding) {
    return <AddProductForm onBack={() => setIsAdding(false)} />;
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Product Inventory</h2>
          <p className="text-sm text-slate-400">Manage your product catalog and variants</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button 
            onClick={() => onNavigate?.('bulk-import')}
            className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white/80 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50/50 transition-colors shadow-sm flex items-center gap-2"
          >
            <Upload size={16} /> Bulk Import
          </button>
          <button className="flex-1 sm:flex-none px-4 py-2 bg-white/80 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50/50 transition-colors shadow-sm">
            Export
          </button>
          <button onClick={() => setIsAdding(true)} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
            <Plus size={16} />
            Add Product
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl flex-1 flex flex-col overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/80">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full h-9 pl-9 pr-4 bg-white/80 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none justify-center px-3 py-1.5 bg-white/80 border border-slate-200 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50/50 transition-colors flex items-center gap-2">
              <Filter size={14} /> Category
            </button>
            <button className="flex-1 sm:flex-none justify-center px-3 py-1.5 bg-white/80 border border-slate-200 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50/50 transition-colors flex items-center gap-2">
              <Filter size={14} /> Status
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-x-auto custom-scrollbar">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-slate-50/80 sticky top-0 shadow-sm backdrop-blur-sm z-10">
              <tr>
                <th className="px-6 py-4 font-medium border-b border-slate-200">Product Info</th>
                <th className="px-6 py-4 font-medium border-b border-slate-200">Category</th>
                <th className="px-6 py-4 font-medium border-b border-slate-200">Price</th>
                <th className="px-6 py-4 font-medium border-b border-slate-200">Stock</th>
                <th className="px-6 py-4 font-medium border-b border-slate-200">Status</th>
                <th className="px-6 py-4 font-medium border-b border-slate-200 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 bg-white/80">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-blue-50/50 transition-all duration-200 group">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 p-1 flex-shrink-0">
                        <img src={product.image} className="w-full h-full object-contain mix-blend-multiply" alt=""/>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">{product.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{product.sku}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-700">{product.category}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{product.brand}</div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-800">
                    ₹{product.price.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full rounded-full", product.stock > 20 ? "bg-emerald-500" : product.stock > 0 ? "bg-amber-500" : "bg-rose-500")} 
                          style={{ width: `${Math.min((product.stock / 100) * 100, 100)}%` }}
                        />
                      </div>
                      <span className="text-slate-600 font-medium">{product.stock}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium border",
                      product.status === 'In Stock' && "bg-emerald-50 border-emerald-200 text-emerald-600",
                      product.status === 'Low Stock' && "bg-amber-50 border-amber-200 text-amber-600",
                      product.status === 'Out of Stock' && "bg-rose-50 border-rose-200 text-rose-600"
                    )}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"><Edit size={16} /></button>
                      <button className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"><Trash2 size={16} /></button>
                      <button className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors"><MoreHorizontal size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100/50 bg-slate-50/50 flex items-center justify-between">
          <p className="text-sm text-slate-400">Showing 1 to {products.length} of {products.length} entries</p>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-slate-200 rounded bg-white/80 text-slate-400 text-sm cursor-not-allowed">Prev</button>
            <button className="px-3 py-1 border border-blue-500 rounded bg-blue-50 text-blue-600 text-sm font-medium">1</button>
            <button className="px-3 py-1 border border-slate-200 rounded bg-white/80 text-slate-600 hover:bg-slate-50/50 text-sm">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
