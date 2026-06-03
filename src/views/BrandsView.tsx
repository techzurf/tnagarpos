import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Box, ArrowUpRight, MoreVertical, 
  X, CheckCircle2, Edit, Trash2, Eye, ArrowRight, Activity, 
  Smartphone, BarChart3, TrendingUp, Image as ImageIcon, MapPin
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line 
} from 'recharts';
import { cn } from '../lib/utils';

// Mock Data
const brandMetrics = [
  { label: 'Total Brands', value: '24', trend: '+2', icon: Box, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Active Brands', value: '18', trend: '75%', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { label: 'Total Products', value: '845', trend: '+124', icon: Smartphone, color: 'text-purple-600', bg: 'bg-purple-100' },
  { label: 'Top Selling', value: 'Apple', trend: '₹2.4Cr', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-100' },
];

const mockBrands = [
  { id: 'B001', name: 'Apple', code: 'APL', products: 124, categories: ['Smartphones', 'Tablets', 'Wearables', 'Accessories'], status: 'Active', created: '2023-01-15', rev: '₹2.4Cr', inventory: '₹85L', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
  { id: 'B002', name: 'Samsung', code: 'SAM', products: 215, categories: ['Smartphones', 'Tablets', 'Wearables', 'Accessories'], status: 'Active', created: '2023-01-18', rev: '₹1.8Cr', inventory: '₹60L', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
  { id: 'B003', name: 'Vivo', code: 'VIV', products: 85, categories: ['Smartphones', 'Accessories'], status: 'Active', created: '2023-02-10', rev: '₹95L', inventory: '₹25L', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Vivo_mobile_logo.png' },
  { id: 'B004', name: 'Oppo', code: 'OPP', products: 92, categories: ['Smartphones', 'Accessories'], status: 'Active', created: '2023-02-12', rev: '₹88L', inventory: '₹22L', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/OPPO_Logo.svg' },
  { id: 'B005', name: 'Redmi', code: 'RED', products: 110, categories: ['Smartphones', 'Audio', 'Accessories'], status: 'Active', created: '2023-03-05', rev: '₹1.2Cr', inventory: '₹30L', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg' },
  { id: 'B006', name: 'Realme', code: 'RLM', products: 78, categories: ['Smartphones', 'Audio'], status: 'Active', created: '2023-03-20', rev: '₹65L', inventory: '₹15L', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Realme-realme-_logo_box-RGB-01.svg' },
  { id: 'B007', name: 'OnePlus', code: 'ONP', products: 45, categories: ['Smartphones', 'Audio', 'Accessories'], status: 'Active', created: '2023-04-15', rev: '₹1.1Cr', inventory: '₹28L', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/OnePlus_logo.svg' },
  { id: 'B008', name: 'Nokia', code: 'NOK', products: 24, categories: ['Smartphones', 'Feature Phones'], status: 'Inactive', created: '2023-06-10', rev: '₹12L', inventory: '₹5L', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Nokia_wordmark.svg' },
];

const revenueData = [
  { name: 'Apple', revenue: 24000000 },
  { name: 'Samsung', revenue: 18000000 },
  { name: 'Redmi', revenue: 12000000 },
  { name: 'OnePlus', revenue: 11000000 },
  { name: 'Vivo', revenue: 9500000 },
  { name: 'Oppo', revenue: 8800000 },
];

const trendData = [
  { month: 'Jan', Apple: 18, Samsung: 15, Redmi: 8 },
  { month: 'Feb', Apple: 20, Samsung: 16, Redmi: 9 },
  { month: 'Mar', Apple: 22, Samsung: 18, Redmi: 11 },
  { month: 'Apr', Apple: 24, Samsung: 18, Redmi: 12 },
];

export function BrandsView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<typeof mockBrands[0] | null>(null);

  const filteredBrands = mockBrands.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchTerm.toLowerCase()) || brand.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || brand.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Brands Management</h2>
          <p className="text-sm text-slate-500 mt-1">Master catalog of all product brands and manufacturers</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-sm shadow-blue-500/20 flex items-center gap-2"
        >
          <Plus size={18} />
          Add Brand
        </button>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {brandMetrics.map((metric, idx) => (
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

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-800 tracking-tight">Revenue by Brand</h3>
              <p className="text-xs text-slate-500 mt-0.5">Top performing brands by overall sales</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
               <BarChart3 size={18} className="text-slate-400" />
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} tickFormatter={(val) => `₹${val/1000000}M`} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#334155', fontWeight: 600 }} />
                <Tooltip cursor={{ fill: '#F1F5F9' }} formatter={(val: number) => [`₹${(val / 100000).toFixed(2)}L`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#3B82F6" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-800 tracking-tight">Sales Trend</h3>
              <p className="text-xs text-slate-500 mt-0.5">Monthly performance of top 3 brands</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
               <TrendingUp size={18} className="text-slate-400" />
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dx={-10} tickFormatter={(val) => `₹${val}L`} />
                <Tooltip />
                <Line type="monotone" dataKey="Apple" stroke="#000000" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Samsung" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Redmi" stroke="#f97316" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm">
        <div className="relative w-full sm:w-96">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search brands by name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
          />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full sm:w-48 h-11 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none font-medium"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Brands Table */}
      <div className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="font-semibold text-slate-600 px-6 py-4">Brand</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Code</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Products</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Categories</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Status</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Created Date</th>
                <th className="font-semibold text-slate-600 px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBrands.map((brand) => (
                <tr key={brand.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-white rounded-xl border border-slate-100 flex items-center justify-center shadow-sm p-2 overflow-hidden shrink-0">
                         {brand.logo.endsWith('.svg') || brand.logo.endsWith('.png') ? (
                           <img src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain" />
                         ) : (
                           <ImageIcon size={20} className="text-slate-300" />
                         )}
                       </div>
                       <div>
                         <span className="font-bold text-slate-800 text-base">{brand.name}</span>
                         <div className="flex items-center gap-1.5 mt-0.5 text-xs text-slate-500">
                            <span className="font-medium text-emerald-600">{brand.rev} Rev</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                            <span>{brand.inventory} Inv.</span>
                         </div>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">{brand.code}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-slate-800">{brand.products} Items</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1.5 flex-wrap max-w-[200px]">
                      {brand.categories.slice(0, 2).map((cat, i) => (
                        <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-[11px] font-semibold border border-blue-100">{cat}</span>
                      ))}
                      {brand.categories.length > 2 && (
                        <span className="px-2 py-1 bg-slate-50 text-slate-600 rounded-md text-[11px] font-semibold border border-slate-200">+{brand.categories.length - 2}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold border",
                      brand.status === 'Active' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' 
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    )}>
                      {brand.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 font-medium">
                    {new Date(brand.created).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setSelectedBrand(brand)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors tooltip-trigger" title="View Details">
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
          
          {filteredBrands.length === 0 && (
             <div className="p-12 text-center">
               <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
                 <Box size={32} />
               </div>
               <h3 className="text-lg font-bold text-slate-800">No Brands Found</h3>
               <p className="text-slate-500 mt-1 max-w-sm mx-auto">Try adjusting your search or filter to find what you're looking for.</p>
             </div>
          )}
        </div>
      </div>

      {/* Add Brand Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-5 sm:p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Add New Brand</h3>
                <p className="text-xs text-slate-500 mt-1">Create a new product brand for your catalog</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors shrink-0">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); setShowAddModal(false); }} className="flex flex-col flex-1 overflow-hidden" id="add-brand-form">
               <div className="p-5 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
                 <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="block text-sm font-semibold text-slate-800">Brand Name <span className="text-rose-500">*</span></label>
                         <input 
                           type="text" 
                           placeholder="e.g. Apple"
                           className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
                           required
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="block text-sm font-semibold text-slate-800">Brand Code <span className="text-rose-500">*</span></label>
                         <input 
                           type="text" 
                           placeholder="e.g. APL"
                           className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm uppercase font-mono"
                           required
                         />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-800">Logo URL or Upload</label>
                      <div className="flex gap-4 items-center">
                        <div className="w-20 h-20 border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center bg-slate-50 shrink-0 hover:bg-slate-100 hover:border-slate-400 cursor-pointer transition-colors">
                           <ImageIcon className="text-slate-400" size={24} />
                        </div>
                        <input 
                           type="url" 
                           placeholder="https://example.com/logo.svg"
                           className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="block text-sm font-semibold text-slate-800">Website (Optional)</label>
                         <input 
                           type="url" 
                           placeholder="https://apple.com"
                           className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="block text-sm font-semibold text-slate-800">Status</label>
                         <select className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm">
                           <option>Active</option>
                           <option>Inactive</option>
                         </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                       <label className="block text-sm font-semibold text-slate-800">Description</label>
                       <textarea 
                         rows={3}
                         placeholder="Brief description of the brand..."
                         className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm resize-none"
                       ></textarea>
                    </div>

                 </div>
               </div>

               <div className="p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                  <button type="button" onClick={() => setShowAddModal(false)} className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                    Cancel
                  </button>
                  <button type="submit" form="add-brand-form" className="px-5 py-2.5 bg-slate-100 border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-200 shadow-sm rounded-xl transition-all">
                    Save & Add Another
                  </button>
                  <button type="submit" form="add-brand-form" className="px-6 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all">
                    Save Brand
                  </button>
               </div>
            </form>
          </div>
        </div>
      )}

      {/* Brand Details Modal */}
      {selectedBrand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSelectedBrand(null)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            
            <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50 rounded-t-2xl shrink-0">
               <div className="flex gap-5 items-center">
                 <div className="w-20 h-20 bg-white rounded-2xl border border-slate-200 shadow-sm p-3 flex items-center justify-center shrink-0">
                   {selectedBrand.logo.endsWith('.svg') || selectedBrand.logo.endsWith('.png') ? (
                     <img src={selectedBrand.logo} alt={selectedBrand.name} className="max-w-full max-h-full object-contain" />
                   ) : (
                     <ImageIcon size={32} className="text-slate-300" />
                   )}
                 </div>
                 <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h2 className="text-2xl font-bold text-slate-800">{selectedBrand.name}</h2>
                      <span className={cn(
                        "px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border",
                        selectedBrand.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'
                      )}>
                        {selectedBrand.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 font-medium">Code: <span className="font-mono text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">{selectedBrand.code}</span></p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-600"><Smartphone size={14} className="text-slate-400" /> {selectedBrand.products} Products</span>
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-600"><TrendingUp size={14} className="text-slate-400" /> {selectedBrand.rev} Revenue</span>
                    </div>
                 </div>
               </div>
               <button onClick={() => setSelectedBrand(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors shrink-0">
                 <X size={20} />
               </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
               
               <div className="mb-8">
                  <h4 className="text-sm font-bold text-slate-800 mb-3">Product Categories</h4>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <div className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-bold">{selectedBrand.name}</div>
                        <ArrowRight size={16} className="text-slate-400" />
                        <div className="flex gap-2 flex-wrap">
                          {selectedBrand.categories.map((c, i) => (
                            <span key={i} className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-semibold shadow-sm">{c}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm">
                    <h4 className="text-sm font-bold text-slate-500 mb-4 flex items-center gap-2"><MapPin size={16} /> Inventory Overview</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-600">Total Stock Value</span>
                        <span className="text-sm font-bold text-slate-800">{selectedBrand.inventory}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-600">Active SKUs</span>
                        <span className="text-sm font-bold text-slate-800">{selectedBrand.products}</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-2">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                      <p className="text-[10px] text-slate-500 text-right">65% of total stock is in primary warehouse</p>
                    </div>
                  </div>
                  <div className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm">
                    <h4 className="text-sm font-bold text-slate-500 mb-4 flex items-center gap-2"><Activity size={16} /> Sales Performance</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-600">Annual Revenue</span>
                        <span className="text-sm font-bold text-emerald-600">{selectedBrand.rev}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-600">Top Category</span>
                        <span className="text-sm font-bold text-slate-800">{selectedBrand.categories[0]}</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-2">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                      <p className="text-[10px] text-slate-500 text-right">85% sales target achieved this quarter</p>
                    </div>
                  </div>
               </div>

               <div>
                 <div className="flex justify-between items-center mb-4">
                   <h4 className="text-sm font-bold text-slate-800">Recent Products</h4>
                   <button className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">View All <ArrowUpRight size={14} /></button>
                 </div>
                 <div className="space-y-3">
                   {[1, 2, 3].map((_, i) => (
                     <div key={i} className="flex items-center justify-between p-3 border border-slate-100 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer">
                       <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center">
                           <Smartphone size={16} className="text-slate-400" />
                         </div>
                         <div>
                           <p className="text-sm font-bold text-slate-800">{selectedBrand.name} Model X{i+1}</p>
                           <p className="text-xs text-slate-500 font-mono mt-0.5">SKU: {selectedBrand.code}-X{i+1}-001</p>
                         </div>
                       </div>
                       <div className="text-right">
                         <p className="text-sm font-bold text-slate-800">₹{(45000 + i*15000).toLocaleString()}</p>
                         <p className={cn("text-xs font-bold mt-0.5", i === 2 ? 'text-amber-500' : 'text-emerald-500')}>{i === 2 ? 'Low Stock (5)' : 'In Stock (42)'}</p>
                       </div>
                     </div>
                   ))}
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
                <button onClick={() => setSelectedBrand(null)} className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all">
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
