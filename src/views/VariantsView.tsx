import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Layers, ArrowUpRight, ArrowDownRight, 
  X, CheckCircle2, Edit, Trash2, Eye, Box, Activity, 
  Smartphone, Tag, Settings, Download, LayoutGrid, List, FileSpreadsheet, MapPin
} from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

// Mock Data
const variantMetrics = [
  { label: 'Total Variant Groups', value: '45', trend: '+5', icon: Layers, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Total Variants', value: '184', trend: '+12', icon: Box, color: 'text-purple-600', bg: 'bg-purple-100' },
  { label: 'Products w/ Variants', value: '42', trend: '93%', icon: Smartphone, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { label: 'Active Variants', value: '168', trend: '91%', icon: CheckCircle2, color: 'text-amber-600', bg: 'bg-amber-100' },
];

const mockVariants = [
  { id: 'V001', product: 'iPhone 15 Pro Max', name: 'iPhone 15 Pro Max 256GB Black', sku: 'IP15PM-256-BLK', color: 'Black Titanium', storage: '256GB', ram: '8GB', price: 159900, stock: 12, status: 'Active', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=150&h=150' },
  { id: 'V002', product: 'iPhone 15 Pro Max', name: 'iPhone 15 Pro Max 512GB Blue', sku: 'IP15PM-512-BLU', color: 'Blue Titanium', storage: '512GB', ram: '8GB', price: 179900, stock: 5, status: 'Active', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=150&h=150' },
  { id: 'V003', product: 'Galaxy S24 Ultra', name: 'S24 Ultra 256GB Titanium', sku: 'S24U-256-TI', color: 'Titanium Gray', storage: '256GB', ram: '12GB', price: 129999, stock: 15, status: 'Active', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=150&h=150' },
  { id: 'V004', product: 'Galaxy S24 Ultra', name: 'S24 Ultra 512GB Titanium', sku: 'S24U-512-TI', color: 'Titanium Gray', storage: '512GB', ram: '12GB', price: 139999, stock: 8, status: 'Active', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=150&h=150' },
  { id: 'V005', product: 'Vivo X100 Pro', name: 'X100 Pro 256GB Black', sku: 'VIV-X100P-256-BLK', color: 'Asteroid Black', storage: '256GB', ram: '16GB', price: 89999, stock: 22, status: 'Active', image: 'https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&q=80&w=150&h=150' },
  { id: 'V006', product: 'Vivo X100 Pro', name: 'X100 Pro 512GB Blue', sku: 'VIV-X100P-512-BLU', color: 'Stargaze Blue', storage: '512GB', ram: '16GB', price: 96999, stock: 14, status: 'Active', image: 'https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&q=80&w=150&h=150' },
];

const mockProductsForFilter = [
  'iPhone 15 Pro Max',
  'Galaxy S24 Ultra',
  'Vivo X100 Pro'
];

const variantAttributes = {
  colors: ['Black Titanium', 'Blue Titanium', 'Titanium Gray', 'Asteroid Black', 'Stargaze Blue', 'Natural Titanium', 'White Titanium'],
  storage: ['64GB', '128GB', '256GB', '512GB', '1TB'],
  ram: ['4GB', '6GB', '8GB', '12GB', '16GB'],
  condition: ['New', 'Refurbished - Like New', 'Refurbished - Good']
};

const stockDistributionData = [
  { name: 'iPhone 15 Pro Max', total: 45 },
  { name: 'Galaxy S24 Ultra', total: 62 },
  { name: 'Vivo X100 Pro', total: 36 },
  { name: 'OnePlus 12', total: 18 },
  { name: 'Pixel 8 Pro', total: 12 },
];

export function VariantsView() {
  const [activeTab, setActiveTab] = useState<'list' | 'matrix' | 'attributes'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterProduct, setFilterProduct] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<typeof mockVariants[0] | null>(null);

  const filteredVariants = mockVariants.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) || v.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProduct = filterProduct === 'All' || v.product === filterProduct;
    const matchesStatus = filterStatus === 'All' || v.status === filterStatus;
    return matchesSearch && matchesProduct && matchesStatus;
  });

  // Group variants for matrix view
  const matrixData = mockVariants.reduce((acc, variant) => {
    if (!acc[variant.product]) acc[variant.product] = [];
    acc[variant.product].push(variant);
    return acc;
  }, {} as Record<string, typeof mockVariants>);

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Product Variants</h2>
          <p className="text-sm text-slate-500 mt-1">Manage product configurations, colors, and storage capacities</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('list')}
              className={cn("p-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all", activeTab === 'list' ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700")}
            >
              <List size={16} /> <span className="hidden sm:inline">List</span>
            </button>
            <button 
              onClick={() => setActiveTab('matrix')}
              className={cn("p-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all", activeTab === 'matrix' ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700")}
            >
              <FileSpreadsheet size={16} /> <span className="hidden sm:inline">Matrix</span>
            </button>
            <button 
              onClick={() => setActiveTab('attributes')}
              className={cn("p-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all", activeTab === 'attributes' ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700")}
            >
              <Settings size={16} /> <span className="hidden sm:inline">Attributes</span>
            </button>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-sm shadow-blue-500/20 flex items-center gap-2"
          >
            <Plus size={18} />
            Add Variant
          </button>
        </div>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {variantMetrics.map((metric, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between group hover:border-blue-200 hover:shadow-md transition-all duration-300">
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-1">{metric.label}</p>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-slate-800">{metric.value}</span>
                <span className={cn("text-xs font-bold mb-1", metric.trend.startsWith('+') ? 'text-emerald-500' : 'text-blue-500')}>
                  {metric.trend}
                </span>
              </div>
            </div>
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300", metric.bg)}>
              <metric.icon size={24} className={metric.color} />
            </div>
          </div>
        ))}
      </div>

      {activeTab === 'list' && (
        <>
          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm lg:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-slate-800 tracking-tight">Total Variant Stock by Product</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Aggregated stock count across all variants</p>
                </div>
                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                   <Activity size={18} className="text-slate-400" />
                </div>
              </div>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stockDistributionData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dx={-10} />
                    <Tooltip cursor={{ fill: '#F1F5F9' }} formatter={(val: number) => [val, 'Total Items in Stock']} />
                    <Bar dataKey="total" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-slate-800 tracking-tight">Recent Additions</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Latest variants created</p>
                </div>
              </div>
              <div className="space-y-4">
                 {mockVariants.slice(0,4).map((v, i) => (
                   <div key={i} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                      <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                        <img src={v.image} alt={v.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-800 truncate">{v.name}</p>
                        <p className="text-[11px] font-mono text-slate-500">{v.sku}</p>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm">
            <div className="relative w-full sm:w-96">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search variants or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
              />
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-auto">
                <Layers size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  value={filterProduct}
                  onChange={(e) => setFilterProduct(e.target.value)}
                  className="w-full sm:w-48 h-11 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none font-medium text-slate-700"
                >
                  <option value="All">All Products</option>
                  {mockProductsForFilter.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="relative w-full sm:w-auto">
                <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full sm:w-36 h-11 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none font-medium text-slate-700"
                >
                  <option value="All">Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="font-semibold text-slate-600 px-6 py-4">Variant Name</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">SKU</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">Attributes</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">Selling Price</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">Stock</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">Status</th>
                    <th className="font-semibold text-slate-600 px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredVariants.map((v) => (
                    <tr key={v.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                             <img src={v.image} alt={v.name} className="w-full h-full object-cover" />
                           </div>
                           <div>
                             <span className="font-bold text-slate-800 line-clamp-1">{v.name}</span>
                             <div className="text-[11px] font-medium text-slate-500 mt-0.5">{v.product}</div>
                           </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/50">{v.sku}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1.5 flex-wrap max-w-[200px]">
                            <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-[11px] font-semibold border border-slate-200">{v.color}</span>
                            <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-[11px] font-semibold border border-slate-200">{v.storage}</span>
                            <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-[11px] font-semibold border border-slate-200">{v.ram}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-800">₹{v.price.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn("font-bold", v.stock > 10 ? "text-slate-800" : "text-amber-600")}>{v.stock} units</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-xs font-bold border",
                          v.status === 'Active' 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' 
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        )}>
                          {v.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => setSelectedVariant(v)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors tooltip-trigger" title="View Details">
                            <Eye size={18} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors tooltip-trigger" title="Edit">
                            <Edit size={18} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors tooltip-trigger" title="Delete">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredVariants.length === 0 && (
                 <div className="p-12 text-center">
                   <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
                     <Layers size={32} />
                   </div>
                   <h3 className="text-lg font-bold text-slate-800">No Variants Found</h3>
                   <p className="text-slate-500 mt-1 max-w-sm mx-auto">Try adjusting your search or filter to find what you're looking for.</p>
                 </div>
              )}
            </div>
          </div>
        </>
      )}

      {activeTab === 'matrix' && (
        <div className="space-y-6">
          {Object.entries(matrixData).map(([productName, variants]) => (
            <div key={productName} className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden">
               <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                 <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <Smartphone size={18} className="text-blue-600" />
                    {productName}
                 </h3>
                 <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold border border-blue-200">
                    {variants.length} Variants
                 </span>
               </div>
               <div className="overflow-x-auto p-4">
                 <table className="w-full text-left text-sm border-collapse">
                   <thead>
                     <tr>
                       <th className="font-semibold text-slate-600 px-4 py-3 border border-slate-200 bg-slate-50 rounded-tl-xl">Color</th>
                       <th className="font-semibold text-slate-600 px-4 py-3 border border-slate-200 bg-slate-50">Storage</th>
                       <th className="font-semibold text-slate-600 px-4 py-3 border border-slate-200 bg-slate-50">RAM</th>
                       <th className="font-semibold text-slate-600 px-4 py-3 border border-slate-200 bg-slate-50">Price</th>
                       <th className="font-semibold text-slate-600 px-4 py-3 border border-slate-200 bg-slate-50 rounded-tr-xl">Stock</th>
                     </tr>
                   </thead>
                   <tbody>
                     {variants.map((v, i) => (
                       <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                         <td className="px-4 py-3 border border-slate-200 font-medium text-slate-800">{v.color}</td>
                         <td className="px-4 py-3 border border-slate-200 font-medium text-slate-600">{v.storage}</td>
                         <td className="px-4 py-3 border border-slate-200 font-medium text-slate-600">{v.ram}</td>
                         <td className="px-4 py-3 border border-slate-200 font-bold text-slate-800">₹{v.price.toLocaleString()}</td>
                         <td className="px-4 py-3 border border-slate-200">
                           <span className={cn("font-bold px-2 py-1 rounded inline-flex", v.stock > 10 ? "text-emerald-700 bg-emerald-50" : "text-amber-700 bg-amber-50")}>
                             {v.stock} in stock
                           </span>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'attributes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
           {Object.entries(variantAttributes).map(([attrName, values], i) => (
             <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
                <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                  <h3 className="font-bold text-slate-800 capitalize flex items-center gap-2">
                     <Tag size={16} className="text-blue-600" />
                     {attrName}
                  </h3>
                  <button className="text-blue-600 hover:bg-blue-50 p-1.5 rounded-lg transition-colors tooltip-trigger" title="Add Value">
                    <Plus size={16} />
                  </button>
                </div>
                <div className="p-4 space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar">
                   {values.map((v, j) => (
                     <div key={j} className="flex justify-between items-center p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors group hover:border-slate-300">
                       <span className="text-sm font-semibold text-slate-700">{v}</span>
                       <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="p-1.5 text-slate-400 hover:text-blue-600 rounded whitespace-nowrap"><Edit size={14}/></button>
                         <button className="p-1.5 text-slate-400 hover:text-rose-600 rounded whitespace-nowrap"><Trash2 size={14}/></button>
                       </div>
                     </div>
                   ))}
                </div>
             </div>
           ))}
        </div>
      )}

      {/* Add Variant Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-5 sm:p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Add New Variant</h3>
                <p className="text-xs text-slate-500 mt-1">Configure a product variation with pricing and stock</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors shrink-0">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); setShowAddModal(false); }} className="flex flex-col flex-1 overflow-hidden" id="add-variant-form">
               <div className="p-5 sm:p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                 
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-2">
                     <h4 className="text-sm font-bold text-slate-800 mb-4">1. Parent Product</h4>
                     <div className="space-y-4">
                        <select className="w-full h-12 px-4 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700" required>
                          <option value="">Select Parent Product...</option>
                          {mockProductsForFilter.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           <div className="space-y-2">
                              <label className="block text-xs font-semibold text-slate-600">Variant Name</label>
                              <input type="text" placeholder="e.g. S24 Ultra 256GB Titanium" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-lg text-sm" required />
                           </div>
                           <div className="space-y-2">
                              <label className="block text-xs font-semibold text-slate-600">Variant SKU</label>
                              <input type="text" placeholder="e.g. S24U-256-TI" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-lg text-sm font-mono uppercase" required />
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-slate-100 pb-6">
                     <div className="space-y-4">
                       <h4 className="text-sm font-bold text-slate-800">2. Configuration</h4>
                       <div className="space-y-3">
                         <div className="flex gap-3 items-center">
                           <span className="w-20 text-xs font-semibold text-slate-500">Color</span>
                           <select className="flex-1 h-11 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                             <option>Select Color...</option>
                             {variantAttributes.colors.map(c => <option key={c}>{c}</option>)}
                           </select>
                         </div>
                         <div className="flex gap-3 items-center">
                           <span className="w-20 text-xs font-semibold text-slate-500">Storage</span>
                           <select className="flex-1 h-11 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                             <option>Select Storage...</option>
                             {variantAttributes.storage.map(c => <option key={c}>{c}</option>)}
                           </select>
                         </div>
                         <div className="flex gap-3 items-center">
                           <span className="w-20 text-xs font-semibold text-slate-500">RAM</span>
                           <select className="flex-1 h-11 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                             <option>Select RAM...</option>
                             {variantAttributes.ram.map(c => <option key={c}>{c}</option>)}
                           </select>
                         </div>
                       </div>
                     </div>

                     <div className="space-y-4">
                       <h4 className="text-sm font-bold text-slate-800">3. Pricing & Stock</h4>
                       <div className="space-y-3">
                         <div className="flex gap-3 items-center">
                           <span className="w-24 text-xs font-semibold text-slate-500">MRP</span>
                           <input type="number" placeholder="₹ 0.00" className="flex-1 h-11 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm" />
                         </div>
                         <div className="flex gap-3 items-center">
                           <span className="w-24 text-xs font-bold text-blue-800">Selling Price *</span>
                           <input type="number" placeholder="₹ 0.00" className="flex-1 h-11 px-3 bg-blue-50/50 border border-blue-200 rounded-lg text-sm font-bold" required />
                         </div>
                         <div className="flex gap-3 items-center">
                           <span className="w-24 text-xs font-semibold text-slate-500">Opening Stock</span>
                           <input type="number" placeholder="0" className="flex-1 h-11 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm" />
                         </div>
                       </div>
                     </div>
                  </div>

               </div>

               <div className="p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                  <button type="button" onClick={() => setShowAddModal(false)} className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                    Cancel
                  </button>
                  <button type="submit" form="add-variant-form" className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-50 shadow-sm rounded-xl transition-all">
                    Save & Add Another
                  </button>
                  <button type="submit" form="add-variant-form" className="px-6 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all">
                    Save Variant
                  </button>
               </div>
            </form>
          </div>
        </div>
      )}

      {/* Variant Details Modal */}
      {selectedVariant && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSelectedVariant(null)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            
            <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50 rounded-t-2xl shrink-0">
               <div className="flex gap-5 items-center">
                 <div className="w-16 h-16 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden shrink-0">
                   <img src={selectedVariant.image} alt={selectedVariant.name} className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h2 className="text-xl font-bold text-slate-800">{selectedVariant.name}</h2>
                      <span className={cn(
                        "px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border",
                        selectedVariant.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'
                      )}>
                        {selectedVariant.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 font-medium">SKU: <span className="font-mono text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">{selectedVariant.sku}</span> | Parent: {selectedVariant.product}</p>
                 </div>
               </div>
               <button onClick={() => setSelectedVariant(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors shrink-0">
                 <X size={20} />
               </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 
                 <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                      <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2"><Settings size={16} className="text-slate-400"/> Variant Configuration</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <p className="text-xs text-slate-500 font-semibold mb-1">Color</p>
                          <p className="text-sm font-bold text-slate-800">{selectedVariant.color}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <p className="text-xs text-slate-500 font-semibold mb-1">Storage</p>
                          <p className="text-sm font-bold text-slate-800">{selectedVariant.storage}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <p className="text-xs text-slate-500 font-semibold mb-1">RAM</p>
                          <p className="text-sm font-bold text-slate-800">{selectedVariant.ram}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                      <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2"><MapPin size={16} className="text-slate-400"/> Branch Availability</h4>
                      <div className="space-y-3">
                         <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <div>
                               <p className="text-sm font-bold text-slate-800">T Nagar (HQ)</p>
                               <p className="text-xs text-slate-500">Primary Warehouse</p>
                            </div>
                            <div className="text-right">
                               <p className="text-sm font-bold text-emerald-600">{Math.floor(selectedVariant.stock * 0.7)} units</p>
                            </div>
                         </div>
                         <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <div>
                               <p className="text-sm font-bold text-slate-800">Saidapet Branch</p>
                               <p className="text-xs text-slate-500">Retail Store</p>
                            </div>
                            <div className="text-right">
                               <p className="text-sm font-bold text-slate-800">{Math.ceil(selectedVariant.stock * 0.3)} units</p>
                            </div>
                         </div>
                      </div>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5">
                      <h4 className="text-sm font-bold text-slate-800 mb-4">Pricing</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-600 font-medium">Selling Price</span>
                          <span className="text-lg font-black text-blue-700">₹{selectedVariant.price.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-px bg-blue-200 my-2"></div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-600 font-medium">MRP</span>
                          <span className="text-sm font-bold text-slate-800">₹{(selectedVariant.price * 1.1).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm text-center">
                      <h4 className="text-sm font-bold text-slate-800 mb-4">Tracking</h4>
                      <div className="flex justify-center mb-3">
                         <div className="w-24 h-24 bg-slate-100 p-2 rounded-lg border border-slate-200/60">
                            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=example" alt="QR" className="w-full h-full mix-blend-multiply opacity-50" />
                         </div>
                      </div>
                      <p className="text-xs text-slate-500 font-mono bg-slate-50 rounded px-2 py-1 border border-slate-100 inline-block">IMEI Tracking Enabled</p>
                      <button className="w-full mt-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                        <Download size={14}/> Download Labels
                      </button>
                    </div>
                 </div>

               </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-between gap-3 shrink-0 rounded-b-2xl">
              <button className="px-5 py-2.5 bg-white border border-slate-200 text-rose-600 text-sm font-bold hover:bg-rose-50 hover:border-rose-200 shadow-sm rounded-xl transition-all flex items-center gap-2">
                <Trash2 size={16} /> Delete
              </button>
              <div className="flex gap-3">
                <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-50 shadow-sm rounded-xl transition-all flex items-center gap-2">
                  <Edit size={16} /> Edit
                </button>
                <button onClick={() => setSelectedVariant(null)} className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all">
                  Close Details
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
