import React, { useState } from 'react';
import { 
  ArrowRightLeft, ArrowDownRight, ArrowUpRight, RotateCcw, 
  AlertTriangle, CheckCircle2, History, Search, Filter, Download, 
  MapPin, PackageOpen, LayoutGrid, Clock, QrCode, ScanBarcode, ArrowLeft,
  Smartphone, User, Building2, Truck, Activity, FileText, ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data
const MOVEMENT_LOGS = [
  { id: 'MOV-10542', type: 'Purchase', product: 'iPhone 15 Pro Max', sku: 'IP15-PM-256-TI', imei: '358910123456789', source: 'Apple India (Vendor)', dest: 'Central Warehouse', qty: 50, staff: 'System', date: 'Today, 10:30 AM', status: 'Completed' },
  { id: 'MOV-10541', type: 'Transfer', product: 'Samsung Galaxy S24 Ultra', sku: 'SG-S24U-512-B', imei: 'Multiple (15)', source: 'Central Warehouse', dest: 'T Nagar Branch', qty: 15, staff: 'Ramesh K.', date: 'Today, 09:15 AM', status: 'In Transit' },
  { id: 'MOV-10540', type: 'Sale', product: 'AirPods Pro Gen 2', sku: 'AP-PRO2-WHT', imei: 'SN-X987654321', source: 'Saidapet Branch', dest: 'Customer (POS)', qty: 1, staff: 'Priya D.', date: 'Today, 09:05 AM', status: 'Completed' },
  { id: 'MOV-10539', type: 'Return', product: '20W USB-C Adapter', sku: 'AP-20W-ADPT', imei: 'N/A', source: 'Customer (POS)', dest: 'T Nagar Branch', qty: 1, staff: 'Suresh M.', date: 'Yesterday, 06:45 PM', status: 'Returned' },
  { id: 'MOV-10538', type: 'Damage', product: 'MacBook Air M2', sku: 'MBA-M2-256-SG', imei: 'C02YK123456', source: 'T Nagar Branch', dest: 'Damage Bin', qty: 1, staff: 'Karthik V.', date: 'Yesterday, 04:20 PM', status: 'Flagged' },
  { id: 'MOV-10537', type: 'Adjustment', product: 'OnePlus 12', sku: 'OP12-256-GRN', imei: 'N/A', source: 'Saidapet Branch', dest: 'System Sync', qty: -2, staff: 'Admin', date: 'Oct 25, 2026', status: 'Completed' },
];

const TIMELINE_DATA = [
  { id: 1, type: 'Purchase', title: 'Received from Apple India', location: 'Central Warehouse', date: 'Oct 20, 2026 • 10:30 AM', staff: 'Ramesh K (GRN-5542)', status: 'Completed', icon: ArrowDownRight, color: 'emerald' },
  { id: 2, type: 'Transfer', title: 'Transferred to Branch', location: 'Central WH → T Nagar', date: 'Oct 22, 2026 • 08:15 AM', staff: 'Logistics Team (TRF-004)', status: 'Completed', icon: Truck, color: 'blue' },
  { id: 3, type: 'Sale', title: 'Sold at T Nagar POS', location: 'T Nagar Branch', date: 'Oct 25, 2026 • 02:45 PM', staff: 'Suresh M (INV-12055)', status: 'Completed', icon: ArrowUpRight, color: 'purple' },
  { id: 4, type: 'Return', title: 'Customer Return (Defective)', location: 'T Nagar Branch', date: 'Today • 11:30 AM', staff: 'Suresh M (RTN-042)', status: 'Returned', icon: RotateCcw, color: 'rose' },
];

const mockChartData = [
  { name: 'Mon', in: 400, out: 240, transfer: 100 },
  { name: 'Tue', in: 300, out: 139, transfer: 120 },
  { name: 'Wed', in: 200, out: 980, transfer: 200 },
  { name: 'Thu', in: 278, out: 390, transfer: 150 },
  { name: 'Fri', in: 189, out: 480, transfer: 110 },
  { name: 'Sat', in: 239, out: 380, transfer: 90 },
  { name: 'Sun', in: 349, out: 430, transfer: 80 },
];

export function StockMovementView() {
  const [activeMovement, setActiveMovement] = useState<string | null>(null);
  
  if (activeMovement) {
    return <MovementDetailView movementId={activeMovement} onBack={() => setActiveMovement(null)} />;
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Stock Movement</h2>
          <p className="text-sm text-slate-500 mt-1">Track end-to-end operational inventory flow across all locations.</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} /> Export Logs
          </button>
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-slate-900 rounded-xl text-sm font-medium text-white hover:bg-slate-800 transition-colors shadow-sm shadow-slate-900/20 flex items-center gap-2">
            <ScanBarcode size={16} /> Track IMEI
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
               <Activity size={16} />
            </div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Today</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">4,250</h3>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Total Movements</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
               <ArrowDownRight size={16} />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">1,840</h3>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Incoming Stock</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
               <ArrowUpRight size={16} />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">2,105</h3>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Outgoing Sales</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
               <ArrowRightLeft size={16} />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">245</h3>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Transfers</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
               <RotateCcw size={16} />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">42</h3>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Returns</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
               <AlertTriangle size={16} />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">18</h3>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Damaged / Missing</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
         {/* Main Table */}
         <div className="xl:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[600px]">
               <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
                  <div className="flex gap-2 w-full sm:w-auto overflow-x-auto custom-scrollbar pb-1 sm:pb-0">
                     <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm shrink-0">All Movements</button>
                     <button className="px-3 py-1.5 bg-transparent border border-transparent rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 shrink-0">Transfers</button>
                     <button className="px-3 py-1.5 bg-transparent border border-transparent rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 shrink-0">Purchases</button>
                     <button className="px-3 py-1.5 bg-transparent border border-transparent rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 shrink-0">Returns</button>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input 
                        type="text" 
                        placeholder="Search IMEI, ID or Product..." 
                        className="w-full sm:w-64 h-9 pl-9 pr-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                    <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2 shrink-0">
                      <Filter size={14} /> <span className="hidden sm:inline">Filters</span>
                    </button>
                  </div>
               </div>

               <div className="flex-1 overflow-x-auto custom-scrollbar">
                  <table className="w-full text-sm text-left">
                     <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200 z-10">
                        <tr>
                           <th className="px-4 py-3 font-medium whitespace-nowrap">Movement Info</th>
                           <th className="px-4 py-3 font-medium whitespace-nowrap">Product Details</th>
                           <th className="px-4 py-3 font-medium whitespace-nowrap hidden md:table-cell">Route (Source → Dest)</th>
                           <th className="px-4 py-3 font-medium whitespace-nowrap text-right">Qty</th>
                           <th className="px-4 py-3 font-medium whitespace-nowrap">Status</th>
                           <th className="px-4 py-3 font-medium whitespace-nowrap text-right">Action</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100 flex-1">
                        {MOVEMENT_LOGS.map(log => (
                           <tr key={log.id} className="hover:bg-slate-50/80 transition-colors cursor-pointer group" onClick={() => setActiveMovement(log.id)}>
                              <td className="px-4 py-4">
                                 <div className="flex items-center gap-3">
                                    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white", 
                                       log.type === 'Purchase' ? 'bg-emerald-500' :
                                       log.type === 'Transfer' ? 'bg-blue-500' :
                                       log.type === 'Sale' ? 'bg-purple-500' :
                                       log.type === 'Return' ? 'bg-amber-500' :
                                       log.type === 'Damage' ? 'bg-rose-500' : 'bg-slate-500'
                                    )}>
                                       {log.type === 'Purchase' ? <ArrowDownRight size={14} /> :
                                        log.type === 'Transfer' ? <Truck size={14} /> :
                                        log.type === 'Sale' ? <ArrowUpRight size={14} /> :
                                        log.type === 'Return' ? <RotateCcw size={14} /> :
                                        log.type === 'Damage' ? <AlertTriangle size={14} /> : <FileText size={14} />}
                                    </div>
                                    <div>
                                       <p className="font-bold text-slate-800">{log.id}</p>
                                       <p className="text-xs text-slate-500">{log.date}</p>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-4 py-4">
                                 <p className="font-medium text-slate-800 group-hover:text-blue-600 transition-colors">{log.product}</p>
                                 <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{log.sku}</span>
                                    {log.imei !== 'N/A' && <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded">IMEI: {log.imei}</span>}
                                 </div>
                              </td>
                              <td className="px-4 py-4 hidden md:table-cell text-slate-600">
                                 <div className="flex items-center gap-2 text-xs">
                                    <span className="truncate max-w-[120px]">{log.source}</span>
                                    <ArrowRightLeft size={12} className="text-slate-300 shrink-0" />
                                    <span className="truncate max-w-[120px] font-medium text-slate-800">{log.dest}</span>
                                 </div>
                                 <p className="text-[10px] text-slate-400 mt-1">By: {log.staff}</p>
                              </td>
                              <td className="px-4 py-4 text-right">
                                 <span className={cn("font-bold text-lg", 
                                    log.type === 'Purchase' || log.type === 'Return' ? 'text-emerald-600' :
                                    log.type === 'Sale' || log.type === 'Damage' ? 'text-rose-600' : 'text-slate-700'
                                 )}>
                                    {log.qty > 0 && (log.type === 'Purchase' || log.type === 'Return') ? '+' : ''}{log.qty}
                                 </span>
                              </td>
                              <td className="px-4 py-4">
                                 <span className={cn("text-xs font-bold px-2 py-1 rounded w-max", 
                                    log.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                                    log.status === 'In Transit' ? 'bg-blue-100 text-blue-700' :
                                    log.status === 'Returned' ? 'bg-amber-100 text-amber-700' :
                                    'bg-rose-100 text-rose-700'
                                 )}>{log.status}</span>
                              </td>
                              <td className="px-4 py-4 text-right">
                                  <button className="p-1.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                                     <ChevronRight size={20} />
                                  </button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
         </div>

         {/* Side Panel */}
         <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
               <h3 className="font-semibold text-slate-800 mb-4">Stock Operations</h3>
               <div className="grid grid-cols-2 gap-3">
                  <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 hover:border-slate-200 transition-all">
                     <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><Truck size={18} /></div>
                     <span className="text-xs font-medium text-slate-700">New Transfer</span>
                  </button>
                  <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 hover:border-slate-200 transition-all">
                     <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><ArrowDownRight size={18} /></div>
                     <span className="text-xs font-medium text-slate-700">Receive Stock</span>
                  </button>
                  <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 hover:border-slate-200 transition-all">
                     <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center"><RotateCcw size={18} /></div>
                     <span className="text-xs font-medium text-slate-700">Process Return</span>
                  </button>
                  <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 hover:border-slate-200 transition-all">
                     <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center"><AlertTriangle size={18} /></div>
                     <span className="text-xs font-medium text-slate-700">Mark Damage</span>
                  </button>
               </div>
            </div>

            {/* Moving Volume Chart */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
               <h3 className="font-semibold text-slate-800 mb-6">Movement Volume</h3>
               <div className="h-48">
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={mockChartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                     <defs>
                       <linearGradient id="colorTransOut" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                         <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                       </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                     <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                     <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                     <Area type="monotone" dataKey="out" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorTransOut)" />
                   </AreaChart>
                 </ResponsiveContainer>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function MovementDetailView({ movementId, onBack }: { movementId: string, onBack: () => void }) {
  // Use the first item from TIMELINE_DATA as the current movement context in this mock
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar flex flex-col">
       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white rounded-xl transition-colors border border-transparent hover:border-slate-300 shadow-sm shadow-transparent hover:shadow-sm shrink-0"
          >
            <ArrowLeft className="text-slate-600" size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Movement {movementId}</h2>
              <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-lg uppercase tracking-wider">Historical Record</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
         {/* Details Panel */}
         <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
               <div className="w-full aspect-square bg-slate-50 rounded-xl border border-slate-100 mb-6 flex items-center justify-center p-6">
                  <Smartphone className="w-full h-full text-slate-300" strokeWidth={1} />
               </div>
               
               <h3 className="text-lg font-bold text-slate-800">iPhone 15 Pro Max</h3>
               <p className="text-sm font-mono text-slate-500 mt-1 pb-4 border-b border-slate-100">SKU: IP15-PM-256-TI</p>
               
               <div className="py-4 space-y-4 border-b border-slate-100">
                 <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">IMEI Number</span>
                    <span className="text-sm font-bold font-mono text-slate-800 bg-slate-100 px-2 py-0.5 rounded">358910123456789</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">Current Location</span>
                    <span className="text-sm font-medium text-slate-800">T Nagar Branch (Return Bin)</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">Overall Status</span>
                    <span className="text-sm font-medium text-rose-600 bg-rose-50 px-2 py-0.5 rounded">Defective</span>
                 </div>
               </div>

               <div className="pt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-1 flex items-center gap-1"><ScanBarcode size={12}/> Barcode</p>
                    <div className="h-10 w-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/e9/UPC-A-036000291452.svg')] bg-cover bg-center bg-no-repeat opacity-50 mix-blend-multiply"></div>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-1 flex items-center gap-1"><QrCode size={12}/> QR Code</p>
                    <div className="h-10 w-10 bg-[url('https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg')] bg-cover bg-center opacity-70 mix-blend-multiply rounded-sm"></div>
                  </div>
               </div>
            </div>
         </div>

         {/* Timeline Panel */}
         <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col">
            <h3 className="font-bold text-slate-800 tracking-tight flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
               <History className="text-blue-500" size={20} /> Item Lifecycle Tracking (IMEI Level)
            </h3>

            <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
               <div className="relative pl-6">
                  {/* Timeline vertical line */}
                  <div className="absolute left-[11px] top-6 bottom-6 w-0.5 bg-slate-100"></div>

                  {TIMELINE_DATA.map((event, idx) => {
                    const Icon = event.icon;
                    return (
                      <div key={event.id} className="relative mb-8 last:mb-0 group">
                         {/* Bubble */}
                         <div className={cn("absolute -left-[31px] w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm ring-1 ring-slate-100 z-10", 
                           event.color === 'emerald' ? 'bg-emerald-100 text-emerald-600' :
                           event.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                           event.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                           'bg-rose-100 text-rose-600'
                         )}>
                            <Icon size={16} />
                         </div>

                         <div className="pl-6 pt-1">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                               <h4 className="text-base font-bold text-slate-800">{event.title}</h4>
                               <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full w-max">{event.date}</span>
                            </div>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                               <div className="flex items-start gap-3">
                                  <MapPin size={16} className="text-slate-400 mt-0.5 shrink-0" />
                                  <div>
                                     <p className="text-xs text-slate-500 font-medium mb-0.5">Location</p>
                                     <p className="text-sm font-medium text-slate-800">{event.location}</p>
                                  </div>
                               </div>
                               <div className="flex items-start gap-3">
                                  <User size={16} className="text-slate-400 mt-0.5 shrink-0" />
                                  <div>
                                     <p className="text-xs text-slate-500 font-medium mb-0.5">Operated By</p>
                                     <p className="text-sm font-medium text-slate-800">{event.staff}</p>
                                  </div>
                               </div>
                            </div>
                         </div>
                      </div>
                    );
                  })}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
