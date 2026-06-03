import React, { useState } from 'react';
import { 
  Building2, Plus, Search, Filter, Warehouse, PackageOpen, LayoutGrid, 
  MapPin, UserSquare2, ShieldAlert, ArrowRightLeft, TrendingUp, AlertTriangle, 
  Settings2, Download, LogIn, LogOut, CheckCircle2, History, X, QrCode
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function WarehousesView() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedWarehouse, setSelectedWarehouse] = useState<string | null>(null);

  // Mock Data
  const warehouses = [
    { id: 'WH-01', name: 'Central Distribution Center', branch: 'HQ', code: 'HQ-MAIN', products: 12450, capacity: '85%', maxCapacity: 15000, manager: 'Ramesh K.', phone: '+91 98765 43210', status: 'Optimal' },
    { id: 'WH-02', name: 'T Nagar Backroom', branch: 'T Nagar', code: 'TN-BR', products: 2100, capacity: '92%', maxCapacity: 2500, manager: 'Suresh M.', phone: '+91 98765 43211', status: 'Near Full' },
    { id: 'WH-03', name: 'Saidapet Stockroom', branch: 'Saidapet', code: 'SP-SR', products: 1850, capacity: '60%', maxCapacity: 3000, manager: 'Priya D.', phone: '+91 98765 43212', status: 'Optimal' },
    { id: 'WH-04', name: 'Airport Logistics Hub', branch: 'External', code: 'ALH-EXT', products: 4500, capacity: '45%', maxCapacity: 10000, manager: 'Karthik V.', phone: '+91 98765 43213', status: 'Available' },
  ];

  const recentActivity = [
    { id: 'ACT-1', type: 'in', desc: 'Received PO-2026 from Apple India', time: '10:30 AM', items: 50, warehouse: 'Central' },
    { id: 'ACT-2', type: 'transfer', desc: 'Dispatched TRF-004 to T Nagar', time: '09:15 AM', items: 15, warehouse: 'Central' },
    { id: 'ACT-3', type: 'alert', desc: 'Damaged stock flagged in A2 Rack', time: 'Yesterday', items: 2, warehouse: 'Saidapet' },
    { id: 'ACT-4', type: 'out', desc: 'Order fulfillment for B2B Client', time: 'Yesterday', items: 120, warehouse: 'Central' },
  ];

  const mockChartData = [
    { name: 'Mon', in: 400, out: 240 },
    { name: 'Tue', in: 300, out: 139 },
    { name: 'Wed', in: 200, out: 980 },
    { name: 'Thu', in: 278, out: 390 },
    { name: 'Fri', in: 189, out: 480 },
    { name: 'Sat', in: 239, out: 380 },
    { name: 'Sun', in: 349, out: 430 },
  ];

  if (selectedWarehouse) {
    return <WarehouseDetailsView warehouse={warehouses.find(w => w.id === selectedWarehouse)} onBack={() => setSelectedWarehouse(null)} />;
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Warehouse Operations</h2>
          <p className="text-sm text-slate-500 mt-1">Manage multiple warehouses, stock movement, and capacity.</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} />
            Export Data
          </button>
          <button onClick={() => setShowAddForm(true)} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2">
            <Plus size={16} />
            Add Warehouse
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Total Facilities</p>
              <h3 className="text-2xl font-bold text-slate-800">4<span className="text-sm font-normal text-slate-400 ml-1">locations</span></h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-100/50 text-blue-600 flex items-center justify-center p-2 border border-blue-100">
              <Building2 size={24} strokeWidth={1.5} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-slate-500 gap-1.5">
            <span className="flex w-2 h-2 rounded-full border border-blue-500 bg-blue-400" />
            3 Active
            <span className="flex w-2 h-2 rounded-full border border-amber-500 bg-amber-400 ml-2" />
            1 Maint.
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 bg-emerald-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Total Assortment</p>
              <h3 className="text-2xl font-bold text-slate-800">20.9k<span className="text-sm font-normal text-slate-400 ml-1">units</span></h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-100/50 text-emerald-600 flex items-center justify-center p-2 border border-emerald-100">
              <PackageOpen size={24} strokeWidth={1.5} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-emerald-600 font-medium gap-1">
            <TrendingUp size={14} /> +4.2% from last wk
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 bg-amber-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">In-Transit Stock</p>
              <h3 className="text-2xl font-bold text-slate-800">345<span className="text-sm font-normal text-slate-400 ml-1">items</span></h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-100/50 text-amber-600 flex items-center justify-center p-2 border border-amber-100">
              <ArrowRightLeft size={24} strokeWidth={1.5} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-slate-500 gap-2">
            <span>2 outgoing</span>
            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
            <span>4 incoming</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl p-5 border border-rose-600 shadow-lg shadow-rose-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-16 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-rose-100 mb-1">Critical Alerts</p>
              <h3 className="text-2xl font-bold text-white">12<span className="text-sm font-normal text-rose-200 ml-1">SKUs</span></h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/20 text-white flex items-center justify-center p-2 backdrop-blur-sm border border-white/20">
              <ShieldAlert size={24} strokeWidth={1.5} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-rose-100 font-medium gap-1.5">
            <AlertTriangle size={14} /> Extremely Low Stock
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Warehouse List */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[500px]">
            <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <Warehouse size={18} className="text-blue-500" />
                Distribution Centers
              </h3>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search warehouses..." 
                    className="w-full sm:w-64 h-9 pl-9 pr-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2 shrink-0">
                  <Filter size={14} /> <span className="hidden sm:inline">Filter</span>
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-x-auto custom-scrollbar">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Warehouse/Depot</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Location</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Stock Qty</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Capacity</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Manager</th>
                    <th className="px-4 py-3 font-medium whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {warehouses.map((wh) => (
                    <tr key={wh.id} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0", 
                            wh.status === 'Near Full' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                          )}>
                            <Warehouse size={16} />
                          </div>
                          <div>
                            <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">{wh.name}</div>
                            <div className="text-xs text-slate-500 max-w-[150px] truncate">Code: {wh.code}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} className="text-slate-400" />
                          {wh.branch}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-800">
                        {wh.products.toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={cn("h-full rounded-full", parseInt(wh.capacity) > 85 ? 'bg-amber-500' : 'bg-emerald-500')}
                              style={{ width: wh.capacity }}
                            />
                          </div>
                          <span className={cn("text-xs font-semibold", parseInt(wh.capacity) > 85 ? 'text-amber-600' : 'text-emerald-600')}>{wh.capacity}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <UserSquare2 size={14} className="text-slate-400" />
                          {wh.manager}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <button 
                          onClick={() => setSelectedWarehouse(wh.id)}
                          className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 rounded-lg text-xs font-medium transition-colors shadow-sm"
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Side Panel: Movement & Logs */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2 mb-6">
              <TrendingUp size={18} className="text-emerald-500" />
              Movement Volume (7 Days)
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="in" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorIn)" />
                  <Area type="monotone" dataKey="out" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorOut)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
               <div className="flex items-center gap-2 text-xs font-medium text-slate-600"><div className="w-3 h-3 rounded-sm bg-emerald-500/20 border border-emerald-500"></div> Stock in</div>
               <div className="flex items-center gap-2 text-xs font-medium text-slate-600"><div className="w-3 h-3 rounded-sm bg-blue-500/20 border border-blue-500"></div> Stock out</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <History size={18} className="text-slate-400" />
                Live Feed
              </h3>
              <button className="text-xs font-medium text-blue-600 hover:text-blue-700">View All</button>
             </div>
             <div className="p-4 space-y-4">
                {recentActivity.map(act => (
                  <div key={act.id} className="flex gap-4 group">
                    <div className="relative flex flex-col items-center">
                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 border-2 border-white shadow-sm ring-1 ring-slate-100", 
                        act.type === 'in' ? 'bg-emerald-100 text-emerald-600' : 
                        act.type === 'out' ? 'bg-blue-100 text-blue-600' :
                        act.type === 'alert' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                      )}>
                        {act.type === 'in' ? <LogIn size={14} /> : 
                         act.type === 'out' ? <LogOut size={14} /> : 
                         act.type === 'alert' ? <AlertTriangle size={14} /> : <ArrowRightLeft size={14} />}
                      </div>
                      <div className="w-px h-full bg-slate-100 absolute top-8 group-last:hidden"></div>
                    </div>
                    <div className="pb-3">
                      <p className="text-sm font-medium text-slate-800">{act.desc}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-medium text-slate-500">{act.warehouse} • {act.items} items</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                        <span className="text-xs text-slate-400">{act.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* Add Warehouse Modal */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddForm(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800">Add New Warehouse</h3>
                <p className="text-xs text-slate-500 mt-0.5">Register a new distribution or storage facility</p>
              </div>
              <button onClick={() => setShowAddForm(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setShowAddForm(false); }} className="flex flex-col flex-1 overflow-hidden" id="warehouse-form">
              <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">Facility Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Warehouse Name <span className="text-rose-500">*</span></label>
                        <input type="text" placeholder="e.g. Central Hub" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Warehouse Code <span className="text-rose-500">*</span></label>
                        <input type="text" placeholder="e.g. WH-CH-01" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Linked Branch <span className="text-rose-500">*</span></label>
                        <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required>
                           <option value="">Select branch...</option>
                           <option>Central HQ</option>
                           <option>T Nagar</option>
                           <option>Saidapet</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Max Stock Capacity (Units) <span className="text-rose-500">*</span></label>
                        <input type="number" placeholder="10000" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">Operational Info</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Warehouse Manager <span className="text-rose-500">*</span></label>
                        <input type="text" placeholder="Manager Name" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Contact Number <span className="text-rose-500">*</span></label>
                        <input type="tel" placeholder="+91" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                      </div>
                      <div className="sm:col-span-2 space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Complete Address <span className="text-rose-500">*</span></label>
                        <textarea rows={3} placeholder="Full warehouse address..." className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow resize-none" required></textarea>
                      </div>
                      <div className="sm:col-span-2 space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">GSTIN / Registration ID (If applicable)</label>
                        <input type="text" placeholder="22AAAAA0000A1Z5" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow uppercase" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                <button type="button" onClick={() => setShowAddForm(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="submit" form="warehouse-form" className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all flex items-center justify-center gap-2">
                  <Warehouse size={16} />
                  Save Facility
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function WarehouseDetailsView({ warehouse, onBack }: { warehouse: any, onBack: () => void }) {
  // Warehouse Detail component with Rack/Bin management
  const racks = Array.from({length: 6}).map((_, i) => ({
    id: `RACK-${String.fromCharCode(65 + i)}`,
    name: `Aisle ${String.fromCharCode(65 + i)}`,
    capacity: Math.floor(Math.random() * 40) + 40,
    bins: [
      { id: 'B1', status: 'full', sku: 'IP15-256' },
      { id: 'B2', status: 'partial', sku: 'S24-ULT' },
      { id: 'B3', status: 'empty', sku: null },
      { id: 'B4', status: 'full', sku: 'MAC-M3' }
    ]
  }));

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2 gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white rounded-xl transition-colors border border-transparent hover:border-slate-300 shadow-sm shadow-transparent hover:shadow-sm shrink-0"
          >
            <ArrowRightLeft className="text-slate-600 rotate-180" size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">{warehouse.name}</h2>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg uppercase tracking-wider">{warehouse.status}</span>
            </div>
            <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
              <MapPin size={14} /> {warehouse.branch} | Code: {warehouse.code}
            </p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <QrCode size={16} /> Print QR
          </button>
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-slate-900 rounded-xl text-sm font-medium text-white hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
            <ArrowRightLeft size={16} /> Transfer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
             <PackageOpen size={24} />
           </div>
           <div>
             <p className="text-sm text-slate-500 font-medium">Current Stock</p>
             <p className="text-xl font-bold text-slate-800">{warehouse.products.toLocaleString()}</p>
           </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
             <LayoutGrid size={24} />
           </div>
           <div>
             <p className="text-sm text-slate-500 font-medium">Capacity Utilized</p>
             <div className="flex flex-col gap-1 w-full mt-1">
               <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                 <div className="h-full bg-emerald-500 rounded-full" style={{width: warehouse.capacity}}></div>
               </div>
               <p className="text-xs font-bold text-slate-700 w-full flex justify-between">{warehouse.capacity} <span className="text-slate-400 font-normal">Max: {warehouse.maxCapacity}</span></p>
             </div>
           </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
             <UserSquare2 size={24} />
           </div>
           <div>
             <p className="text-sm text-slate-500 font-medium">Manager</p>
             <p className="text-sm font-bold text-slate-800">{warehouse.manager}</p>
             <p className="text-xs text-slate-400">{warehouse.phone}</p>
           </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
             <Settings2 size={24} />
           </div>
           <div>
             <p className="text-sm text-slate-500 font-medium">Active Racks</p>
             <p className="text-xl font-bold text-slate-800">24 <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full ml-2">120 Bins</span></p>
           </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
           <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
             <LayoutGrid className="text-blue-500" size={20} />
             Rack & Bin Organization
           </h3>
           <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-700 font-medium transition-colors">
                List View
              </button>
              <button className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 rounded-lg text-sm font-medium transition-colors">
                Map View
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {racks.map(rack => (
            <div key={rack.id} className="border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 transition-colors group">
               <div className="bg-slate-50 border-b border-slate-200 p-3 flex justify-between items-center group-hover:bg-blue-50/50 transition-colors">
                  <div className="font-bold text-slate-800">{rack.id}</div>
                  <div className="text-xs font-medium bg-white px-2 py-1 rounded shadow-sm text-slate-500">Utilization: {rack.capacity}%</div>
               </div>
               <div className="p-4 bg-slate-100/50">
                  <div className="grid grid-cols-2 gap-3">
                    {rack.bins.map(bin => (
                      <div key={bin.id} className={cn(
                        "p-3 rounded-lg border-2 flex flex-col items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-105 shadow-sm",
                        bin.status === 'full' ? 'bg-white border-emerald-200' :
                        bin.status === 'partial' ? 'bg-white border-amber-200' :
                        'bg-slate-50 border-dashed border-slate-200 opacity-60'
                      )}>
                        <div className={cn("text-xs font-bold uppercase", 
                          bin.status === 'full' ? 'text-emerald-700' :
                          bin.status === 'partial' ? 'text-amber-700' :
                          'text-slate-400'
                        )}>Bin - {bin.id}</div>
                        {bin.sku ? (
                          <div className="bg-slate-100 text-[10px] font-mono px-2 py-0.5 rounded text-slate-600 border border-slate-200 mt-1">{bin.sku}</div>
                        ) : (
                          <div className="text-[10px] text-slate-400 font-medium mt-1">Empty Vault</div>
                        )}
                      </div>
                    ))}
                  </div>
               </div>
               <div className="bg-white p-3 border-t border-slate-200 text-center">
                 <button className="text-sm font-medium text-blue-600 hover:text-blue-700">Manage Shelf Details</button>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
