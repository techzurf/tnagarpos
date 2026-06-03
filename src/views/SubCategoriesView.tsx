import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Layers, ArrowUpRight, Copy, 
  X, CheckCircle2, Edit, Trash2, Eye, FolderTree, Activity, 
  Smartphone, BarChart3, TrendingUp, Folder, ChevronRight, ChevronDown, List, Grid
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { cn } from '../lib/utils';

// Mock Data
const subcategoryMetrics = [
  { label: 'Total Sub-Categories', value: '45', trend: '+5', icon: Layers, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Active Sub-Categories', value: '42', trend: '93%', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { label: 'Total Products', value: '2,845', trend: '+124', icon: Smartphone, color: 'text-purple-600', bg: 'bg-purple-100' },
  { label: 'Top Performing', value: 'Android Phones', trend: '₹4.2Cr', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-100' },
];

const mockCategories = [
  { id: 'C001', name: 'Smartphones', count: 12 },
  { id: 'C002', name: 'Accessories', count: 18 },
  { id: 'C003', name: 'Wearables', count: 8 },
  { id: 'C004', name: 'Audio', count: 7 },
];

const mockSubCategories = [
  { id: 'SC001', name: 'Android Phones', parent: 'Smartphones', code: 'MOB-AND', products: 450, status: 'Active', created: '2023-01-10', rev: '₹4.2Cr', inventory: '₹1.5Cr' },
  { id: 'SC002', name: 'iPhones', parent: 'Smartphones', code: 'MOB-IOS', products: 85, status: 'Active', created: '2023-01-10', rev: '₹3.8Cr', inventory: '₹1.2Cr' },
  { id: 'SC003', name: 'Refurbished Phones', parent: 'Smartphones', code: 'MOB-RFB', products: 120, status: 'Active', created: '2023-03-15', rev: '₹45L', inventory: '₹15L' },
  { id: 'SC004', name: 'Feature Phones', parent: 'Smartphones', code: 'MOB-FTR', products: 45, status: 'Inactive', created: '2023-01-12', rev: '₹5L', inventory: '₹2L' },
  { id: 'SC005', name: 'Chargers & Adapters', parent: 'Accessories', code: 'ACC-CHG', products: 210, status: 'Active', created: '2023-02-05', rev: '₹25L', inventory: '₹8L' },
  { id: 'SC006', name: 'Phone Cases', parent: 'Accessories', code: 'ACC-CAS', products: 580, status: 'Active', created: '2023-02-05', rev: '₹45L', inventory: '₹12L' },
  { id: 'SC007', name: 'Screen Protectors', parent: 'Accessories', code: 'ACC-SCR', products: 320, status: 'Active', created: '2023-02-06', rev: '₹18L', inventory: '₹5L' },
  { id: 'SC008', name: 'Power Banks', parent: 'Accessories', code: 'ACC-PWR', products: 85, status: 'Active', created: '2023-02-10', rev: '₹35L', inventory: '₹10L' },
  { id: 'SC009', name: 'Smart Watches', parent: 'Wearables', code: 'WER-WAT', products: 110, status: 'Active', created: '2023-04-15', rev: '₹95L', inventory: '₹35L' },
  { id: 'SC010', name: 'Fitness Bands', parent: 'Wearables', code: 'WER-BND', products: 45, status: 'Active', created: '2023-04-16', rev: '₹22L', inventory: '₹8L' },
  { id: 'SC011', name: 'TWS Earbuds', parent: 'Audio', code: 'AUD-TWS', products: 165, status: 'Active', created: '2023-03-20', rev: '₹85L', inventory: '₹25L' },
  { id: 'SC012', name: 'Wired Earphones', parent: 'Audio', code: 'AUD-WRD', products: 85, status: 'Active', created: '2023-03-20', rev: '₹12L', inventory: '₹4L' },
  { id: 'SC013', name: 'Bluetooth Speakers', parent: 'Audio', code: 'AUD-SPK', products: 65, status: 'Active', created: '2023-03-22', rev: '₹45L', inventory: '₹15L' },
];

const hierarchyData = [
  {
    name: 'Smartphones',
    count: 655,
    children: ['Android Phones', 'iPhones', 'Refurbished Phones', 'Feature Phones']
  },
  {
    name: 'Accessories',
    count: 1195,
    children: ['Chargers & Adapters', 'Phone Cases', 'Screen Protectors', 'Power Banks']
  },
  {
    name: 'Wearables',
    count: 155,
    children: ['Smart Watches', 'Fitness Bands']
  },
  {
    name: 'Audio',
    count: 315,
    children: ['TWS Earbuds', 'Wired Earphones', 'Bluetooth Speakers']
  }
];

const salesData = [
  { name: 'Android Phones', value: 42000000 },
  { name: 'iPhones', value: 38000000 },
  { name: 'Smart Watches', value: 9500000 },
  { name: 'TWS Earbuds', value: 8500000 },
  { name: 'Phone Cases', value: 4500000 },
  { name: 'Others', value: 12500000 },
];

const inventoryData = [
  { name: 'Android Phones', stock: 15000000 },
  { name: 'iPhones', stock: 12000000 },
  { name: 'Smart Watches', stock: 3500000 },
  { name: 'TWS Earbuds', stock: 2500000 },
  { name: 'Phone Cases', stock: 1200000 },
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#64748B'];

export function SubCategoriesView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterParent, setFilterParent] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState<typeof mockSubCategories[0] | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'hierarchy'>('list');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({'Smartphones': true});
  const [showQuickAddCategory, setShowQuickAddCategory] = useState(false);

  const toggleCategory = (name: string) => {
    setExpandedCategories(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const filteredSubCategories = mockSubCategories.filter(sc => {
    const matchesSearch = sc.name.toLowerCase().includes(searchTerm.toLowerCase()) || sc.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesParent = filterParent === 'All' || sc.parent === filterParent;
    const matchesStatus = filterStatus === 'All' || sc.status === filterStatus;
    return matchesSearch && matchesParent && matchesStatus;
  });

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Sub Categories</h2>
          <p className="text-sm text-slate-500 mt-1">Manage product sub-categories and logical hierarchies</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setViewMode('list')}
              className={cn("p-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all", viewMode === 'list' ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700")}
            >
              <List size={16} /> <span className="hidden sm:inline">List View</span>
            </button>
            <button 
              onClick={() => setViewMode('hierarchy')}
              className={cn("p-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all", viewMode === 'hierarchy' ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700")}
            >
              <FolderTree size={16} /> <span className="hidden sm:inline">Hierarchy</span>
            </button>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-sm shadow-blue-500/20 flex items-center gap-2"
          >
            <Plus size={18} />
            Add Sub Category
          </button>
        </div>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {subcategoryMetrics.map((metric, idx) => (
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-800 tracking-tight">Inventory Value by Sub-Category</h3>
              <p className="text-xs text-slate-500 mt-0.5">Top 5 sub-categories holding the most stock value</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
               <Activity size={18} className="text-slate-400" />
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inventoryData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dx={-10} tickFormatter={(val) => `₹${val/100000}L`} />
                <Tooltip cursor={{ fill: '#F1F5F9' }} formatter={(val: number) => [`₹${(val / 100000).toFixed(2)}L`, 'Inventory Value']} />
                <Bar dataKey="stock" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <div>
              <h3 className="font-bold text-slate-800 tracking-tight">Sales Contribution</h3>
              <p className="text-xs text-slate-500 mt-0.5">Revenue breakdown</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
               <BarChart3 size={18} className="text-slate-400" />
            </div>
          </div>
          <div className="h-[250px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={salesData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {salesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: number) => [`₹${(val / 100000).toFixed(2)}L`, 'Revenue']} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600, color: '#475569' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
        <>
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm">
            <div className="relative w-full sm:w-96">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search sub-categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
              />
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-auto">
                <Folder size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  value={filterParent}
                  onChange={(e) => setFilterParent(e.target.value)}
                  className="w-full sm:w-48 h-11 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none font-medium text-slate-700"
                >
                  <option value="All">All Categories</option>
                  {mockCategories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="relative w-full sm:w-auto">
                <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full sm:w-40 h-11 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none font-medium text-slate-700"
                >
                  <option value="All">All Status</option>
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
                    <th className="font-semibold text-slate-600 px-6 py-4">Sub Category</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">Parent Category</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">Code</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">Products</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">Status</th>
                    <th className="font-semibold text-slate-600 px-6 py-4">Created Date</th>
                    <th className="font-semibold text-slate-600 px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSubCategories.map((sc) => (
                    <tr key={sc.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                             <Layers size={18} className="text-blue-500" />
                           </div>
                           <div>
                             <span className="font-bold text-slate-800">{sc.name}</span>
                             <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500 font-medium">
                                <span>{sc.rev} Rev</span>
                                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                <span>{sc.inventory} Inv.</span>
                             </div>
                           </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold border border-slate-200">
                          <Folder size={12} className="text-slate-500" />
                          {sc.parent}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/50">{sc.code}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-800">{sc.products} Items</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-xs font-bold border",
                          sc.status === 'Active' 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' 
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        )}>
                          {sc.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-medium">
                        {new Date(sc.created).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => setSelectedSubCategory(sc)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors tooltip-trigger" title="View Details">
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
              
              {filteredSubCategories.length === 0 && (
                 <div className="p-12 text-center">
                   <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
                     <Layers size={32} />
                   </div>
                   <h3 className="text-lg font-bold text-slate-800">No Sub Categories Found</h3>
                   <p className="text-slate-500 mt-1 max-w-sm mx-auto">Try adjusting your search or filter to find what you're looking for.</p>
                 </div>
              )}
            </div>
          </div>
        </>
      ) : (
        /* Hierarchy View */
        <div className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden p-6">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <FolderTree size={18} className="text-blue-600" />
            Category Hierarchy Visualizer
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {hierarchyData.map((category, idx) => (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/30">
                  <div 
                    onClick={() => toggleCategory(category.name)}
                    className="p-4 bg-white border-b border-slate-200 flex justify-between items-center cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                     <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-6 h-6 rounded flex items-center justify-center transition-colors",
                          expandedCategories[category.name] ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-600"
                        )}>
                          {expandedCategories[category.name] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </div>
                        <span className="font-bold text-slate-800">{category.name}</span>
                     </div>
                     <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-bold border border-slate-200/50">
                       {category.count} Products
                     </span>
                  </div>
                  {expandedCategories[category.name] && (
                    <div className="p-2 space-y-1">
                      {category.children.map((child, cIdx) => (
                         <div key={cIdx} className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-50/50 transition-colors group cursor-pointer border border-transparent hover:border-blue-100">
                           <div className="flex items-center gap-3 pl-2">
                             <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-blue-400 flex-shrink-0 relative">
                                <div className="absolute top-1/2 -translate-y-1/2 -left-[14px] w-3 h-[1px] bg-slate-200 group-hover:bg-blue-200"></div>
                                <div className="absolute top-1/2 -translate-y-1/2 -left-[14px] w-[1px] h-20 bg-slate-200 group-hover:bg-blue-200 -translate-y-[calc(50%+40px)]"></div>
                             </div>
                             <Layers size={14} className="text-slate-400 group-hover:text-blue-500" />
                             <span className="text-sm font-semibold text-slate-700 group-hover:text-blue-800">{child}</span>
                           </div>
                           <button className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-white rounded-md tooltip-trigger" title="View Details">
                             <ArrowUpRight size={14} />
                           </button>
                         </div>
                      ))}
                    </div>
                  )}
                </div>
             ))}
          </div>
        </div>
      )}

      {/* Add Sub Category Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-5 sm:p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Add Sub Category</h3>
                <p className="text-xs text-slate-500 mt-1">Create a new organizational tier for products</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors shrink-0">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); setShowAddModal(false); }} className="flex flex-col flex-1 overflow-hidden" id="add-subcategory-form">
               <div className="p-5 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
                 <div className="space-y-6">
                    
                    <div className="space-y-2">
                       <label className="block text-sm font-semibold text-slate-800">Parent Category <span className="text-rose-500">*</span></label>
                       <div className="flex gap-2">
                         <select className="flex-1 h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm font-medium text-slate-700" required>
                           <option value="">Select Parent Category</option>
                           {mockCategories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                         </select>
                         <button 
                           type="button" 
                           onClick={() => setShowQuickAddCategory(true)}
                           className="h-12 px-4 flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-xl hover:bg-blue-100 hover:border-blue-300 transition-colors shrink-0 font-bold text-sm shadow-sm"
                         >
                           <Plus size={18} /> <span className="hidden sm:inline">Add Category</span>
                         </button>
                       </div>
                       <p className="text-xs text-slate-500">The primary category this sub-category belongs to.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="block text-sm font-semibold text-slate-800">Sub Category Name <span className="text-rose-500">*</span></label>
                         <input 
                           type="text" 
                           placeholder="e.g. Wireless Chargers"
                           className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
                           required
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="block text-sm font-semibold text-slate-800">Sub Category Code <span className="text-rose-500">*</span></label>
                         <input 
                           type="text" 
                           placeholder="e.g. ACC-WCH"
                           className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm uppercase font-mono"
                           required
                         />
                      </div>
                    </div>

                    <div className="space-y-2">
                       <label className="block text-sm font-semibold text-slate-800">Status</label>
                       <select className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm">
                         <option>Active</option>
                         <option>Inactive</option>
                       </select>
                    </div>

                    <div className="space-y-2">
                       <label className="block text-sm font-semibold text-slate-800">Description</label>
                       <textarea 
                         rows={4}
                         placeholder="Brief description of this sub-category..."
                         className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm resize-none"
                       ></textarea>
                    </div>

                 </div>
               </div>

               <div className="p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                  <button type="button" onClick={() => setShowAddModal(false)} className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                    Cancel
                  </button>
                  <button type="submit" form="add-subcategory-form" className="px-5 py-2.5 bg-slate-100 border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-200 shadow-sm rounded-xl transition-all">
                    Save & Add Another
                  </button>
                  <button type="submit" form="add-subcategory-form" className="px-6 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all">
                    Save Sub Category
                  </button>
               </div>
            </form>
          </div>
        </div>
      )}

      {/* Quick Add Parent Category Modal */}
      {showQuickAddCategory && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowQuickAddCategory(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl">
              <div>
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                   <Folder size={18} className="text-blue-600" />
                   New Category
                </h3>
              </div>
              <button onClick={() => setShowQuickAddCategory(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors shrink-0">
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-4">
               <div className="space-y-2">
                 <label className="block text-sm font-semibold text-slate-800">Category Name</label>
                 <input type="text" autoFocus placeholder="e.g. Cables" className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium" />
               </div>
               <button onClick={() => setShowQuickAddCategory(false)} className="w-full h-11 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm flex items-center justify-center gap-2 mt-2">
                 <CheckCircle2 size={18} /> Create & Select
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Sub Category Details Modal */}
      {selectedSubCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSelectedSubCategory(null)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            
            <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50 rounded-t-2xl shrink-0">
               <div className="flex gap-5 items-center">
                 <div className="w-16 h-16 bg-blue-100 rounded-2xl border border-blue-200 shadow-sm p-3 flex items-center justify-center shrink-0">
                   <Layers size={28} className="text-blue-600" />
                 </div>
                 <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h2 className="text-2xl font-bold text-slate-800">{selectedSubCategory.name}</h2>
                      <span className={cn(
                        "px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border",
                        selectedSubCategory.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'
                      )}>
                        {selectedSubCategory.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-xs font-semibold text-slate-600">
                        <Folder size={12} className="text-slate-400" /> {selectedSubCategory.parent}
                      </span>
                      <p className="text-xs text-slate-500 font-medium">Code: <span className="font-mono text-slate-700 bg-slate-100 px-1 py-0.5 rounded border border-slate-200/50">{selectedSubCategory.code}</span></p>
                    </div>
                 </div>
               </div>
               <button onClick={() => setSelectedSubCategory(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors shrink-0">
                 <X size={20} />
               </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm">
                    <h4 className="text-sm font-bold text-slate-500 mb-4 flex items-center gap-2"><Activity size={16} /> Key Metrics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-2.5 bg-slate-50/80 rounded-lg">
                        <span className="text-sm font-semibold text-slate-600 flex items-center gap-2"><Smartphone size={16} className="text-slate-400" /> Total Products</span>
                        <span className="text-sm font-bold text-slate-800">{selectedSubCategory.products} items</span>
                      </div>
                      <div className="flex justify-between items-center p-2.5 bg-blue-50/50 rounded-lg">
                        <span className="text-sm font-semibold text-blue-700 flex items-center gap-2"><TrendingUp size={16} className="text-blue-400" /> YTD Revenue</span>
                        <span className="text-sm font-bold text-blue-800">{selectedSubCategory.rev}</span>
                      </div>
                      <div className="flex justify-between items-center p-2.5 bg-purple-50/50 rounded-lg">
                        <span className="text-sm font-semibold text-purple-700 flex items-center gap-2"><Layers size={16} className="text-purple-400" /> Inventory Value</span>
                        <span className="text-sm font-bold text-purple-800">{selectedSubCategory.inventory}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm">
                    <h4 className="text-sm font-bold text-slate-500 mb-4 items-center gap-2 hidden sm:flex"><FolderTree size={16} /> Hierarchy Path</h4>
                    <div className="flex flex-col gap-2 relative h-full justify-center">
                       <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-blue-100"></div>
                       
                       <div className="flex items-center gap-3 relative z-10 opacity-70">
                         <div className="w-12 border-t border-slate-200 border-dashed absolute left-6 -z-10"></div>
                         <div className="w-12 h-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center shadow-sm">
                           <Folder size={20} className="text-slate-400" />
                         </div>
                         <div>
                           <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Category</p>
                           <p className="text-sm font-bold text-slate-600">{selectedSubCategory.parent}</p>
                         </div>
                       </div>

                       <div className="flex items-center gap-3 relative z-10 mt-6">
                         <div className="w-12 border-t-2 border-blue-400 absolute left-6 -z-10"></div>
                         <div className="w-12 h-12 bg-white border-2 border-blue-400 rounded-xl flex items-center justify-center shadow-md">
                           <Layers size={20} className="text-blue-500" />
                         </div>
                         <div>
                           <p className="text-xs font-bold text-blue-500/80 uppercase tracking-wide">Sub Category</p>
                           <p className="text-base font-bold text-slate-800">{selectedSubCategory.name}</p>
                         </div>
                       </div>
                    </div>
                  </div>
               </div>

               <div>
                 <div className="flex justify-between items-center mb-4">
                   <h4 className="text-sm font-bold text-slate-800">Related Products</h4>
                   <button className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">Manage Products <ArrowUpRight size={14} /></button>
                 </div>
                 <div className="space-y-3">
                   {[1, 2, 3].map((_, i) => (
                     <div key={i} className="flex items-center justify-between p-3 border border-slate-100 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer">
                       <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center">
                           <Smartphone size={16} className="text-slate-400" />
                         </div>
                         <div>
                           <p className="text-sm font-bold text-slate-800">Sample Product {i+1}</p>
                           <p className="text-xs text-slate-500 font-medium mt-0.5">{selectedSubCategory.name} • SKU-00{i+1}</p>
                         </div>
                       </div>
                       <div className="text-right">
                         <p className="text-sm font-bold text-slate-800">₹{(4500 + i*500).toLocaleString()}</p>
                         <p className="text-xs font-bold mt-0.5 text-emerald-500">In Stock (42)</p>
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
                <button onClick={() => setSelectedSubCategory(null)} className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all">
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
