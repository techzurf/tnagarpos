import React, { useState } from 'react';
import { 
  ClipboardCheck, Search, Filter, Plus, FileText, CheckCircle2, AlertCircle, X,
  ArrowLeft, QrCode, ScanBarcode, ArrowRightLeft, LayoutGrid, Clock, ListChecks,
  CheckCircle, AlertTriangle, XCircle, Info
} from 'lucide-react';
import { cn } from '../lib/utils';

// Mock Data
const STOCK_CHECKS = [
  { id: 'SC-2023-104', date: 'Oct 27, 2023', branch: 'T Nagar', warehouse: 'Store Front', status: 'In Progress', staff: 'Ramesh K.', totalItems: 145, matched: 120, mismatched: 5, missing: 0 },
  { id: 'SC-2023-103', date: 'Oct 26, 2023', branch: 'Saidapet', warehouse: 'Backroom', status: 'Completed', staff: 'Priya D.', totalItems: 450, matched: 442, mismatched: 6, missing: 2 },
  { id: 'SC-2023-102', date: 'Oct 20, 2023', branch: 'Central Warehouse', warehouse: 'Aisle A-D', status: 'Pending Review', staff: 'Suresh M.', totalItems: 1250, matched: 1230, mismatched: 15, missing: 5 },
];

const AUDIT_DETAILS = [
  { id: 1, product: 'iPhone 15 Pro Max', sku: 'IP15-PM-256-TI', systemStock: 45, physicalStock: 45, status: 'Matched' },
  { id: 2, product: 'Samsung Galaxy S24 Ultra', sku: 'SG-S24U-512-B', systemStock: 22, physicalStock: 20, status: 'Missing' },
  { id: 3, product: 'AirPods Pro Gen 2', sku: 'AP-PRO2-WHT', systemStock: 150, physicalStock: 152, status: 'Excess' },
  { id: 4, product: 'MacBook Air M2', sku: 'MBA-M2-256-SG', systemStock: 12, physicalStock: 12, status: 'Matched' },
  { id: 5, product: 'OnePlus 12', sku: 'OP12-256-GRN', systemStock: 30, physicalStock: 29, status: 'Missing' },
  { id: 6, product: 'iPad Pro 11"', sku: 'IPP-11-128-SG', systemStock: 18, physicalStock: null, status: 'Pending' },
];

export function StockCheckDashboard({ onBack, viewMode = 'dashboard' }: { onBack: () => void, viewMode?: 'dashboard' | 'history' }) {
  const [activeTab, setActiveTab] = useState<'active'|'history'>(viewMode === 'history' ? 'history' : 'active');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [activeAudit, setActiveAudit] = useState<string | null>(null);

  if (activeAudit) {
    return <StockCheckDetail auditId={activeAudit} onBack={() => setActiveAudit(null)} />;
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white/80 rounded-xl transition-colors border border-transparent hover:border-slate-200/60 shadow-sm shadow-transparent hover:shadow-sm shrink-0"
          >
            <ArrowLeft className="text-slate-600" size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Stock Verification</h2>
            <p className="text-sm text-slate-500 mt-1">Audit physical inventory against system records</p>
          </div>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button onClick={() => setShowCreateForm(true)} className="flex-1 sm:flex-none justify-center px-5 py-2.5 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2">
            <Plus size={16} />
            Start New Audit
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 font-medium text-sm mb-1">Active Audits</h3>
          <div className="flex justify-between flex-wrap gap-2 items-end">
             <p className="text-2xl font-bold text-slate-800 tracking-tight">3</p>
             <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md">In Progress</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 font-medium text-sm mb-1">Discrepancies</h3>
          <div className="flex justify-between flex-wrap gap-2 items-end">
             <p className="text-2xl font-bold text-slate-800 tracking-tight">21</p>
             <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-md">Pending Review</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 font-medium text-sm mb-1">Missing Stock Value</h3>
          <div className="flex justify-between flex-wrap gap-2 items-end">
             <p className="text-2xl font-bold text-rose-600 tracking-tight">₹1.4L</p>
             <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2 py-1 rounded-md">Last 30 Days</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 font-medium text-sm mb-1">Audit Accuracy</h3>
          <div className="flex justify-between flex-wrap gap-2 items-end">
             <p className="text-2xl font-bold text-emerald-600 tracking-tight">98.4%</p>
             <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">+0.2% vs Prev</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
        <div className="border-b border-slate-200 bg-slate-50/50 p-4 shrink-0">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
             <div className="flex bg-white border border-slate-200 rounded-lg p-1 w-full sm:w-auto">
               <button 
                 onClick={() => setActiveTab('active')}
                 className={cn("px-4 py-1.5 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none text-center", activeTab === 'active' ? "bg-slate-100 text-slate-800" : "text-slate-500 hover:text-slate-700")}
               >
                 Active Audits
               </button>
               <button 
                 onClick={() => setActiveTab('history')}
                 className={cn("px-4 py-1.5 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none text-center", activeTab === 'history' ? "bg-slate-100 text-slate-800" : "text-slate-500 hover:text-slate-700")}
               >
                 History Logs
               </button>
             </div>
             
             <div className="flex gap-2 w-full sm:w-auto">
               <div className="relative flex-1 sm:flex-none">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                 <input type="text" placeholder="Search audits..." className="w-full sm:w-64 h-9 pl-9 pr-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
               </div>
               <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2 shrink-0">
                 <Filter size={14} /> <span className="hidden sm:inline">Filter</span>
               </button>
             </div>
          </div>
        </div>

        <div className="flex-1 overflow-x-auto custom-scrollbar">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200 z-10">
              <tr>
                <th className="px-6 py-4 font-medium">Audit ID & Date</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium">Staff Assigned</th>
                <th className="px-6 py-4 font-medium">Progress / Status</th>
                <th className="px-6 py-4 font-medium">Discrepancies</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {STOCK_CHECKS.filter(c => activeTab === 'active' ? c.status !== 'Completed' : c.status === 'Completed').map(check => (
                <tr key={check.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer" onClick={() => setActiveAudit(check.id)}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border",
                        check.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        check.status === 'In Progress' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                        'bg-amber-50 text-amber-600 border-amber-100')}
                      >
                        <ListChecks size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{check.id}</p>
                        <p className="text-xs text-slate-500">{check.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-800">{check.branch}</p>
                    <p className="text-xs text-slate-500">WH: {check.warehouse}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-slate-700 font-medium">{check.staff}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 mb-1.5">
                       <span className={cn("text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider", 
                          check.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                          check.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                          'bg-amber-100 text-amber-700'
                       )}>{check.status}</span>
                       <span className="text-xs text-slate-500 font-medium">
                          {check.matched + check.mismatched + check.missing} / {check.totalItems} items
                       </span>
                    </div>
                    <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                       <div className={cn("h-full rounded-full transition-all duration-500", 
                         check.status === 'Completed' ? 'bg-emerald-500' : 'bg-blue-500'
                       )} style={{ width: `${((check.matched + check.mismatched + check.missing) / check.totalItems) * 100}%` }}></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     {check.status === 'In Progress' && check.mismatched + check.missing === 0 ? (
                       <span className="text-xs text-slate-400">Reviewing...</span>
                     ) : (
                       <div className="flex gap-2">
                         {check.mismatched > 0 && <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded font-medium text-xs flex items-center gap-1"><AlertTriangle size={12}/> {check.mismatched} Mismatch</span>}
                         {check.missing > 0 && <span className="bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-1 rounded font-medium text-xs flex items-center gap-1"><XCircle size={12}/> {check.missing} Missing</span>}
                         {check.mismatched === 0 && check.missing === 0 && check.status === 'Completed' && <span className="text-emerald-600 text-sm font-medium flex items-center gap-1"><CheckCircle2 size={16} /> All Matched</span>}
                       </div>
                     )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 font-medium text-sm hover:text-blue-700">
                      {check.status === 'Completed' ? 'View Report' : 'Continue Audit'}
                    </button>
                  </td>
                </tr>
              ))}
              
              {STOCK_CHECKS.filter(c => activeTab === 'active' ? c.status !== 'Completed' : c.status === 'Completed').length === 0 && (
                <tr>
                   <td colSpan={6} className="px-6 py-12 text-center">
                      <ListChecks size={40} className="mx-auto text-slate-200 mb-4" />
                      <p className="text-slate-500 font-medium">No {activeTab} audits found</p>
                      <p className="text-sm text-slate-400 mt-1">Start a new stock check to begin auditing.</p>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showCreateForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowCreateForm(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800">Start New Stock Check</h3>
                <p className="text-xs text-slate-500 mt-0.5">Configure parameters for physical inventory verification</p>
              </div>
              <button onClick={() => setShowCreateForm(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors shrink-0">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setShowCreateForm(false); setActiveAudit('SC-NEW-105'); }} className="flex flex-col flex-1 overflow-hidden" id="stock-check-form">
              <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                   <div className="space-y-1.5">
                     <label className="block text-xs font-semibold text-slate-700">Branch <span className="text-rose-500">*</span></label>
                     <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow appearance-none" required>
                        <option>T Nagar</option>
                        <option>Saidapet</option>
                        <option>Mettupalayam</option>
                        <option>Central Distribution</option>
                     </select>
                   </div>
                   <div className="space-y-1.5">
                     <label className="block text-xs font-semibold text-slate-700">Warehouse / Location <span className="text-rose-500">*</span></label>
                     <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow appearance-none" required>
                        <option>Store Front Displays</option>
                        <option>Backroom Storage</option>
                        <option>Aisle A-D</option>
                     </select>
                   </div>
                   <div className="space-y-1.5">
                     <label className="block text-xs font-semibold text-slate-700">Category Filter (Optional)</label>
                     <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow appearance-none">
                        <option value="">All Categories</option>
                        <option>Smartphones</option>
                        <option>Accessories</option>
                        <option>Laptops</option>
                     </select>
                   </div>
                   <div className="space-y-1.5">
                     <label className="block text-xs font-semibold text-slate-700">Assigned Staff <span className="text-rose-500">*</span></label>
                     <input type="text" placeholder="e.g. Ramesh K." className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                   </div>
                   <div className="md:col-span-2 space-y-1.5">
                     <label className="block text-xs font-semibold text-slate-700">Audit Notes / Instructions</label>
                     <textarea rows={3} placeholder="Provide any specific instructions for the verification team..." className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow resize-none"></textarea>
                   </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                <button type="button" onClick={() => setShowCreateForm(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="button" className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 rounded-xl transition-colors">
                  Save Draft
                </button>
                <button type="submit" form="stock-check-form" className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all flex items-center gap-2">
                  <ClipboardCheck size={18} />
                  Start Audit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


function StockCheckDetail({ auditId, onBack }: { auditId: string, onBack: () => void }) {
  const isNew = auditId.includes('NEW');
  const [items, setItems] = useState(AUDIT_DETAILS);

  const handleQtyChange = (id: number, val: string) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const physicalStock = val === '' ? null : parseInt(val, 10);
        let status = 'Pending';
        if (physicalStock !== null) {
          if (physicalStock === item.systemStock) status = 'Matched';
          else if (physicalStock > item.systemStock) status = 'Excess';
          else status = 'Missing';
        }
        return { ...item, physicalStock, status };
      }
      return item;
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Matched': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Missing': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Excess': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-slate-50 text-slate-500 border-slate-200';
    }
  };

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
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Audit: {auditId}</h2>
              <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-lg uppercase tracking-wider">In Progress</span>
            </div>
            <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
              T Nagar Branch • Store Front • <span className="font-medium text-slate-700">Ramesh K.</span>
            </p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           {isNew && <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-rose-50 text-rose-600 font-medium hover:bg-rose-100 rounded-xl transition-colors text-sm">Delete</button>}
           <button className="flex-1 sm:flex-none justify-center px-6 py-2.5 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 flex items-center gap-2">
            <CheckCircle2 size={18} /> Finish & Submit Check
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
         <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
               <div className="flex bg-white border border-slate-200 rounded-lg overflow-hidden w-full sm:w-auto shadow-sm">
                  <button className="flex-1 px-4 py-2 flex justify-center items-center gap-2 text-sm font-medium bg-blue-50 text-blue-700 border-r border-slate-200 hover:bg-blue-100 transition-colors">
                     <QrCode size={16} /> Scan QR
                  </button>
                  <button className="flex-1 px-4 py-2 flex justify-center items-center gap-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                     <ScanBarcode size={16} /> Barcode
                  </button>
               </div>
               <div className="relative w-full sm:w-64">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                 <input type="text" placeholder="Search by name or SKU..." className="w-full h-10 pl-9 pr-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
               </div>
            </div>

            <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200 z-10 shadow-sm">
                  <tr>
                    <th className="px-4 py-3 font-medium">Product Listing</th>
                    <th className="px-4 py-3 font-medium text-center">System Stock</th>
                    <th className="px-4 py-3 font-medium text-center">Physical Count</th>
                    <th className="px-4 py-3 font-medium text-center">Difference</th>
                    <th className="px-4 py-3 font-medium">Status & Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                       <td className="px-4 py-3">
                         <p className="font-bold text-slate-800">{item.product}</p>
                         <p className="text-xs text-slate-500 font-mono mt-0.5">{item.sku}</p>
                       </td>
                       <td className="px-4 py-3 text-center">
                         <span className="font-bold text-slate-700 text-lg">{item.systemStock}</span>
                       </td>
                       <td className="px-4 py-3 text-center">
                         <input 
                           type="number" 
                           value={item.physicalStock === null ? '' : item.physicalStock}
                           onChange={(e) => handleQtyChange(item.id, e.target.value)}
                           className={cn("w-20 text-center font-bold text-lg h-10 border rounded-lg focus:outline-none focus:ring-2 transition-all", 
                             item.status === 'Matched' ? 'border-emerald-300 ring-emerald-500/20 focus:border-emerald-500 bg-emerald-50/30' :
                             item.status === 'Missing' ? 'border-rose-300 ring-rose-500/20 focus:border-rose-500 bg-rose-50/30 text-rose-700' :
                             item.status === 'Excess' ? 'border-amber-300 ring-amber-500/20 focus:border-amber-500 bg-amber-50/30 text-amber-700' :
                             'border-slate-300 ring-blue-500/20 focus:border-blue-500 bg-white'
                           )}
                           placeholder="-"
                         />
                       </td>
                       <td className="px-4 py-3 text-center">
                          {item.physicalStock !== null && item.physicalStock !== item.systemStock ? (
                            <span className={cn("text-lg font-bold", item.physicalStock > item.systemStock ? 'text-amber-600' : 'text-rose-600')}>
                               {item.physicalStock > item.systemStock ? '+' : ''}{item.physicalStock - item.systemStock}
                            </span>
                          ) : item.physicalStock === item.systemStock ? (
                            <span className="text-slate-300">-</span>
                          ) : (
                            <span className="text-slate-300">-</span>
                          )}
                       </td>
                       <td className="px-4 py-3">
                         <div className="flex flex-col gap-2">
                           <span className={cn("text-xs font-bold px-2.5 py-1 rounded w-max border", getStatusColor(item.status))}>
                             {item.status}
                           </span>
                           {item.status !== 'Matched' && item.status !== 'Pending' && (
                             <input type="text" placeholder="Add remark..." className="text-xs px-2 py-1.5 border border-slate-200 rounded bg-white w-full max-w-[180px] focus:outline-none focus:border-blue-400" />
                           )}
                         </div>
                       </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
         </div>

         <div className="space-y-6">
            <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-sm">
               <h3 className="font-bold text-slate-800 tracking-tight flex items-center gap-2 mb-4">
                 <LayoutGrid className="text-blue-500" size={18} /> Audit Summary
               </h3>
               
               <div className="mb-6">
                 <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-600">Verification Progress</span>
                    <span className="font-bold text-slate-800">83%</span>
                 </div>
                 <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden w-full">
                    <div className="h-full bg-blue-500 rounded-full transition-all duration-1000" style={{ width: '83%' }}></div>
                 </div>
                 <p className="text-xs text-slate-400 mt-2 text-center">5 of 6 items checked</p>
               </div>

               <div className="space-y-3">
                 <div className="flex justify-between items-center p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                    <span className="text-sm font-medium text-emerald-800 flex items-center gap-2">
                       <CheckCircle size={16} className="text-emerald-500" /> Matched
                    </span>
                    <span className="font-bold text-emerald-700">2 ITEMS</span>
                 </div>
                 <div className="flex justify-between items-center p-3 rounded-lg bg-rose-50 border border-rose-100">
                    <span className="text-sm font-medium text-rose-800 flex items-center gap-2">
                       <XCircle size={16} className="text-rose-500" /> Missing Shortage
                    </span>
                    <span className="font-bold text-rose-700">2 ITEMS</span>
                 </div>
                 <div className="flex justify-between items-center p-3 rounded-lg bg-amber-50 border border-amber-100">
                    <span className="text-sm font-medium text-amber-800 flex items-center gap-2">
                       <AlertCircle size={16} className="text-amber-500" /> Excess Stock
                    </span>
                    <span className="font-bold text-amber-700">1 ITEM</span>
                 </div>
               </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl shadow-sm">
               <h4 className="font-bold text-blue-900 flex items-center gap-2 mb-2 text-sm">
                 <Info size={16} className="text-blue-600" /> Next Steps
               </h4>
               <p className="text-sm text-blue-800/80 leading-relaxed">
                 Once the physical count is complete, submit the check. A manager will review the discrepancies and approve system adjustments.
               </p>
               <button className="w-full mt-4 bg-white border border-blue-200 text-blue-700 font-medium py-2 rounded-lg text-sm hover:bg-blue-50 transition-colors shadow-sm">
                 Request Re-count
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
