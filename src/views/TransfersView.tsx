import React, { useState } from 'react';
import { 
  ArrowRightLeft, Search, Filter, Plus, FileText, CheckCircle2, Clock, XCircle, 
  X, Truck, MapPin, Package, Download, AlertTriangle, QrCode, ScanBarcode, User,
  ChevronRight, ArrowLeft, History, ShoppingCart, Send
} from 'lucide-react';
import { cn } from '../lib/utils';
import { products } from '../data';

// Mock Data
const TRANSFERS = [
  { id: 'TRF-10542', from: 'Central Warehouse', to: 'T Nagar Branch', items: 45, value: '₹4,50,000', status: 'In Transit', date: 'Today, 10:30 AM', user: 'Ramesh K.', expectedDate: 'Today, 02:00 PM' },
  { id: 'TRF-10541', from: 'T Nagar Branch', to: 'Saidapet Branch', items: 12, value: '₹1,20,500', status: 'Completed', date: 'Yesterday, 14:15 PM', user: 'Suresh M.', expectedDate: 'Yesterday, 16:00 PM' },
  { id: 'TRF-10540', from: 'Central Warehouse', to: 'Mettupalayam Branch', items: 120, value: '₹12,45,000', status: 'Pending', date: 'Oct 25, 2026', user: 'Admin', expectedDate: 'Oct 26, 2026' },
  { id: 'TRF-10539', from: 'Saidapet Branch', to: 'Central Warehouse', items: 5, value: '₹45,000', status: 'Cancelled', date: 'Oct 24, 2026', user: 'System', expectedDate: '-' },
  { id: 'TRF-10538', from: 'Central Warehouse', to: 'T Nagar Branch', items: 200, value: '₹18,00,000', status: 'Draft', date: 'Today, 11:45 AM', user: 'Admin', expectedDate: '-' },
];

export function TransfersView() {
  const [activeView, setActiveView] = useState<'dashboard' | 'create' | 'detail' | 'receive'>('dashboard');
  const [selectedTransferId, setSelectedTransferId] = useState<string | null>(null);

  const handleCreateNew = () => setActiveView('create');
  
  const handleViewDetails = (id: string) => {
    setSelectedTransferId(id);
    setActiveView('detail');
  };

  const handleReceiveStock = (id: string) => {
    setSelectedTransferId(id);
    setActiveView('receive');
  };

  const handleBack = () => {
    setActiveView('dashboard');
    setSelectedTransferId(null);
  };

  if (activeView === 'create') {
    return <TransferCreationView onBack={handleBack} />;
  }

  if (activeView === 'detail' && selectedTransferId) {
    return <TransferDetailView transferId={selectedTransferId} onBack={handleBack} onReceive={() => handleReceiveStock(selectedTransferId)} />;
  }

  if (activeView === 'receive' && selectedTransferId) {
    return <TransferReceivingView transferId={selectedTransferId} onBack={handleBack} />;
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Stock Transfers</h2>
          <p className="text-sm text-slate-500 mt-1">Manage internal inventory logistics, dispatch, and receiving.</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} /> Export
          </button>
          <button onClick={handleCreateNew} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-slate-900 rounded-xl text-sm font-bold text-white hover:bg-slate-800 transition-colors shadow-sm shadow-slate-900/20 flex items-center gap-2">
            <ArrowRightLeft size={16} /> New Transfer
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6 shrink-0">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Total Today</p>
          <h3 className="text-2xl font-bold text-slate-800">24</h3>
          <p className="text-xs font-medium text-blue-600 mt-1">+12% vs yesterday</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-blue-200 shadow-sm bg-blue-50/30">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">In Transit</p>
          <h3 className="text-2xl font-bold text-blue-800">8</h3>
          <p className="text-xs font-medium text-blue-600/80 mt-1">Awaiting receiving</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-amber-200 shadow-sm bg-amber-50/30">
          <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-2">Pending</p>
          <h3 className="text-2xl font-bold text-amber-800">12</h3>
          <p className="text-xs font-medium text-amber-600/80 mt-1">Needs approval</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-emerald-200 shadow-sm bg-emerald-50/30">
          <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-2">Completed</p>
          <h3 className="text-2xl font-bold text-emerald-800">142</h3>
          <p className="text-xs font-medium text-emerald-600/80 mt-1">This month</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Transfer Value</p>
          <h3 className="text-xl font-bold text-slate-800">₹84.5L</h3>
          <p className="text-xs font-medium text-slate-500 mt-1">Value in transit</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-rose-200 shadow-sm bg-rose-50/20">
          <p className="text-xs font-semibold text-rose-600 uppercase tracking-wider mb-2">Cancelled/Error</p>
          <h3 className="text-2xl font-bold text-rose-800">3</h3>
          <p className="text-xs font-medium text-rose-600/80 mt-1">Requires review</p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col flex-1 min-h-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 custom-scrollbar">
            <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm whitespace-nowrap">All Transfers</button>
            <button className="px-3 py-1.5 bg-transparent border border-transparent rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 whitespace-nowrap">In Transit</button>
            <button className="px-3 py-1.5 bg-transparent border border-transparent rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 whitespace-nowrap">Pending</button>
            <button className="px-3 py-1.5 bg-transparent border border-transparent rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 whitespace-nowrap">Drafts</button>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search TRF ID, Branch..." 
                className="w-full sm:w-64 h-9 pl-9 pr-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
            <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2 shrink-0">
              <Filter size={14} /> <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200 z-10 shadow-sm">
              <tr>
                <th className="px-6 py-4 font-medium">Transfer Info</th>
                <th className="px-6 py-4 font-medium">Route (From → To)</th>
                <th className="px-6 py-4 font-medium text-right">Count & Value</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {TRANSFERS.map((trf) => (
                <tr key={trf.id} className="hover:bg-slate-50/80 transition-colors group cursor-pointer" onClick={() => handleViewDetails(trf.id)}>
                  <td className="px-6 py-4">
                     <div className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{trf.id}</div>
                     <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                        <Clock size={12} className="shrink-0" /> {trf.date}
                     </div>
                     <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-0.5">
                        <User size={10} className="shrink-0" /> By {trf.user}
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 text-sm">
                           <MapPin size={14} className="text-slate-400 shrink-0" />
                           <span className="text-slate-600 font-medium truncate max-w-[150px]">{trf.from}</span>
                        </div>
                        <div className="flex items-center gap-2 pl-1">
                           <div className="w-0.5 h-3 bg-slate-200 ml-[6px]"></div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                           <MapPin size={14} className="text-blue-500 shrink-0" />
                           <span className="text-slate-800 font-bold truncate max-w-[150px]">{trf.to}</span>
                        </div>
                     </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <div className="font-bold text-slate-800 text-lg">{trf.items} Units</div>
                     <div className="font-mono text-xs text-slate-500 mt-1">{trf.value}</div>
                  </td>
                  <td className="px-6 py-4">
                     <span className={cn(
                        "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold w-max border",
                        trf.status === 'Completed' && "bg-emerald-50 text-emerald-700 border-emerald-200",
                        trf.status === 'In Transit' && "bg-blue-50 text-blue-700 border-blue-200",
                        trf.status === 'Pending' && "bg-amber-50 text-amber-700 border-amber-200",
                        trf.status === 'Cancelled' && "bg-rose-50 text-rose-700 border-rose-200",
                        trf.status === 'Draft' && "bg-slate-100 text-slate-600 border-slate-300"
                      )}>
                        {trf.status === 'Completed' && <CheckCircle2 size={12} />}
                        {trf.status === 'In Transit' && <Truck size={12} />}
                        {trf.status === 'Pending' && <Clock size={12} />}
                        {trf.status === 'Cancelled' && <XCircle size={12} />}
                        {trf.status === 'Draft' && <FileText size={12} />}
                        {trf.status}
                      </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                       {trf.status === 'In Transit' && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleReceiveStock(trf.id); }} 
                            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold rounded-lg text-xs hover:bg-emerald-100 transition-colors flex items-center gap-1"
                          >
                            Receive
                          </button>
                       )}
                       <button className="p-1.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors border border-transparent hover:border-blue-200">
                          <ChevronRight size={18} />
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

// --- SUB VIEWS --- //

function TransferCreationView({ onBack }: { onBack: () => void }) {
  const [selectedProducts, setSelectedProducts] = useState([{ id: 1, name: 'iPhone 15 Pro Max', sku: 'IP15P-256', qty: 5, max: 12 }]);

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1200px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0 mb-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white border border-transparent hover:border-slate-300 rounded-xl transition-colors shadow-sm shadow-transparent hover:shadow-sm shrink-0">
            <ArrowLeft className="text-slate-600" size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Create Stock Transfer</h2>
              <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg uppercase tracking-wider border border-slate-200">DRAFT</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <button onClick={onBack} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
             Cancel
           </button>
           <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
             Save as Draft
           </button>
           <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20 flex items-center gap-2">
             <Send size={16} /> Dispatch Transfer
           </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6 pb-20">
         {/* Source & Destination */}
         <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-bl-full -z-10"></div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2"><MapPin size={16} className="text-blue-500" /> Route Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
               <div className="md:col-span-2 space-y-1.5">
                  <label className="block text-xs font-medium text-slate-500">From (Source)</label>
                  <select className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                    <option>Central Warehouse</option>
                    <option>T Nagar Branch</option>
                  </select>
               </div>
               
               <div className="hidden md:flex justify-center -mb-5">
                  <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">
                     <ArrowRightLeft size={16} />
                  </div>
               </div>

               <div className="md:col-span-2 space-y-1.5">
                  <label className="block text-xs font-medium text-slate-500">To (Destination)</label>
                  <select className="w-full h-11 px-4 bg-blue-50 border border-blue-200 text-blue-900 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                    <option>T Nagar Branch</option>
                    <option>Saidapet Branch</option>
                  </select>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-slate-100">
               <div>
                 <label className="block text-xs font-medium text-slate-500 mb-1.5">Transfer Date</label>
                 <input type="date" className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" defaultValue="2026-10-26" />
               </div>
               <div>
                 <label className="block text-xs font-medium text-slate-500 mb-1.5">Priority Level</label>
                 <select className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                    <option>Standard</option>
                    <option>High / Urgent</option>
                 </select>
               </div>
               <div>
                 <label className="block text-xs font-medium text-slate-500 mb-1.5">Transport Ref. (Vehicle/Courier)</label>
                 <input type="text" placeholder="e.g. TN-01-AB-1234" className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
               </div>
            </div>
         </div>

         {/* Products List */}
         <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl">
               <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2"><Package size={16} className="text-blue-500" /> Products</h3>
               <div className="flex gap-2">
                 <div className="relative w-64">
                    <ScanBarcode className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input type="text" placeholder="Scan Barcode / IMEI to add..." className="w-full h-9 pl-9 pr-3 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-inner" />
                 </div>
                 <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm flex items-center gap-2">
                    <Search size={14} /> Browse Catalog
                 </button>
               </div>
            </div>
            
            <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-200">
                     <tr>
                        <th className="px-6 py-3 font-medium">Product / SKU</th>
                        <th className="px-6 py-3 font-medium">Available (Source)</th>
                        <th className="px-6 py-3 font-medium text-right">Transfer Qty</th>
                        <th className="px-6 py-3 font-medium text-right">Action</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                     {selectedProducts.map((p) => (
                        <tr key={p.id}>
                           <td className="px-6 py-4">
                              <div className="font-bold text-slate-800">{p.name}</div>
                              <div className="text-xs font-mono text-slate-500 mt-0.5">{p.sku}</div>
                           </td>
                           <td className="px-6 py-4">
                              <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-bold border border-slate-200">{p.max} Units</span>
                           </td>
                           <td className="px-6 py-4 text-right">
                              <input type="number" defaultValue={p.qty} max={p.max} min={1} className="w-20 h-9 px-2 text-right bg-white border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                           </td>
                           <td className="px-6 py-4 text-right">
                              <button className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                                 <XCircle size={18} />
                              </button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center rounded-b-2xl">
               <p className="text-sm text-slate-500">Scan items to automatically increment quantity.</p>
               <p className="text-sm font-bold text-slate-800">Total Items: 5</p>
            </div>
         </div>

         {/* Notes */}
         <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2"><FileText size={16} className="text-slate-400" /> Remarks & Notes</h3>
            <textarea rows={3} placeholder="Add any specific instructions for the receiving branch..." className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 custom-scrollbar"></textarea>
         </div>
      </div>
    </div>
  );
}

function TransferDetailView({ transferId, onBack, onReceive }: { transferId: string, onBack: () => void, onReceive: () => void }) {
  // In a real app we'd fetch TRF data, using mock styling
  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1400px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0 mb-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white border border-transparent hover:border-slate-300 rounded-xl transition-colors shadow-sm shadow-transparent hover:shadow-sm shrink-0">
            <ArrowLeft className="text-slate-600" size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">{transferId}</h2>
              <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-md uppercase tracking-wider border border-blue-200 flex items-center gap-1.5"><Truck size={12}/> In Transit</span>
            </div>
            <p className="text-sm text-slate-500 mt-1">Dispatched on Oct 26, 2026 • By Ramesh K.</p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <button className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
             <Download size={16} /> Challan
           </button>
           <button onClick={onReceive} className="flex-1 sm:flex-none justify-center px-6 py-2 bg-emerald-600 rounded-xl text-sm font-bold text-white hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-600/20 flex items-center gap-2">
             <CheckCircle2 size={16} /> Receive Stock
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Details & Items */}
         <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row justify-between items-center gap-6">
               <div className="flex-1 text-center md:text-left">
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Source</p>
                 <p className="text-lg font-bold text-slate-800">Central Warehouse</p>
               </div>
               
               <div className="flex flex-col items-center flex-1 px-4">
                  <Truck size={24} className="text-blue-500 mb-2" />
                  <div className="w-full relative flex items-center">
                     <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                     <div className="flex-1 h-0.5 bg-blue-500"></div>
                     <div className="w-2 h-2 rounded-full bg-slate-300 shadow-[0_0_0_4px_rgba(59,130,246,0.2)]"></div>
                  </div>
                  <p className="text-xs font-medium text-blue-600 mt-2">Vehicle: TN-01-AB-1234</p>
               </div>

               <div className="flex-1 text-center md:text-right">
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Destination</p>
                 <p className="text-lg font-bold text-blue-900">T Nagar Branch</p>
               </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
               <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2"><Package size={16} className="text-slate-400" /> Dispatched Items (45)</h3>
               </div>
               <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase bg-white border-b border-slate-100">
                     <tr>
                        <th className="px-6 py-3 font-medium">Product</th>
                        <th className="px-6 py-3 font-medium">SKU</th>
                        <th className="px-6 py-3 font-medium text-right">Dispatched Qty</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 bg-white">
                     <tr>
                        <td className="px-6 py-4 font-bold text-slate-800">iPhone 15 Pro Max - 256GB</td>
                        <td className="px-6 py-4 font-mono text-xs text-slate-500">IP15P-256-TI</td>
                        <td className="px-6 py-4 text-right font-bold text-lg text-slate-700">10</td>
                     </tr>
                     <tr>
                        <td className="px-6 py-4 font-bold text-slate-800">Samsung Galaxy S24 Ultra</td>
                        <td className="px-6 py-4 font-mono text-xs text-slate-500">SG-S24U-512</td>
                        <td className="px-6 py-4 text-right font-bold text-lg text-slate-700">15</td>
                     </tr>
                     <tr>
                        <td className="px-6 py-4 font-bold text-slate-800">20W USB-C Adapter</td>
                        <td className="px-6 py-4 font-mono text-xs text-slate-500">AP-20W-ADPT</td>
                        <td className="px-6 py-4 text-right font-bold text-lg text-slate-700">20</td>
                     </tr>
                  </tbody>
               </table>
            </div>
         </div>

         {/* Workflow Timeline */}
         <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6 flex items-center gap-2"><History size={16} className="text-slate-400" /> Movement Timeline</h3>
            
            <div className="relative pl-6 flex-1">
               {/* Vertical Line */}
               <div className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-slate-100"></div>
               
               {/* Steps */}
               <div className="relative mb-8 last:mb-0">
                  <div className="absolute -left-[31px] w-8 h-8 rounded-full bg-blue-100 border-4 border-white flex items-center justify-center text-blue-600 z-10 shadow-sm ring-1 ring-slate-100">
                     <FileText size={12} />
                  </div>
                  <div className="pl-4 pt-1">
                     <p className="text-sm font-bold text-slate-800">Transfer Drafted</p>
                     <p className="text-xs text-slate-500 mt-0.5">Oct 26, 2026 • 09:00 AM</p>
                     <p className="text-xs text-slate-600 mt-1 bg-slate-50 p-2 rounded-lg border border-slate-100">Created by Admin</p>
                  </div>
               </div>
               
               <div className="relative mb-8 last:mb-0">
                  <div className="absolute -left-[31px] w-8 h-8 rounded-full bg-emerald-100 border-4 border-white flex items-center justify-center text-emerald-600 z-10 shadow-sm ring-1 ring-slate-100">
                     <Send size={12} />
                  </div>
                  <div className="pl-4 pt-1">
                     <p className="text-sm font-bold text-slate-800">Dispatched from Source</p>
                     <p className="text-xs text-slate-500 mt-0.5">Oct 26, 2026 • 10:30 AM</p>
                     <p className="text-xs text-slate-600 mt-1 bg-slate-50 p-2 rounded-lg border border-slate-100">Picked up by Logistics (Vehicle: TN-01-AB-1234)</p>
                  </div>
               </div>

               <div className="relative mb-8 last:mb-0 opacity-50">
                  <div className="absolute -left-[31px] w-8 h-8 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center text-slate-400 z-10 ring-1 ring-slate-100">
                     <CheckCircle2 size={12} />
                  </div>
                  <div className="pl-4 pt-1">
                     <p className="text-sm font-bold text-slate-500">Destination Receiving</p>
                     <p className="text-xs text-slate-400 mt-0.5">Pending</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function TransferReceivingView({ transferId, onBack }: { transferId: string, onBack: () => void }) {
  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1200px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0 mb-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white border border-transparent hover:border-slate-300 rounded-xl transition-colors shadow-sm shadow-transparent hover:shadow-sm shrink-0">
            <ArrowLeft className="text-slate-600" size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Receive: {transferId}</h2>
              <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-lg border border-amber-200 flex items-center gap-1.5"><AlertTriangle size={12}/> Awaiting Action</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <button onClick={onBack} className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
             Save Progress
           </button>
           <button className="flex-1 sm:flex-none justify-center px-6 py-2 bg-emerald-600 rounded-xl text-sm font-bold text-white hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-600/20 flex items-center gap-2">
             <CheckCircle2 size={16} /> Finalize Receiving
           </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6">
         {/* Scanner Area */}
         <div className="bg-slate-900 rounded-2xl shadow-lg border border-slate-800 p-6 flex flex-col items-center justify-center py-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-500/5"></div>
            <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mb-4 relative z-10 ring-4 ring-slate-800">
               <ScanBarcode size={28} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 relative z-10">Scan Barcode or IMEI</h3>
            <p className="text-sm text-slate-400 mb-6 relative z-10 max-w-sm text-center">Scan items as you take them out of the box to automatically mark them as received and update branch inventory.</p>
            
            <div className="relative w-full max-w-md z-10">
               <input autoFocus type="text" placeholder="Scan here..." className="w-full h-12 px-4 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-center text-lg placeholder:text-slate-600" />
            </div>
         </div>

         {/* Items Checklist table */}
         <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
               <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Verification Checklist</h3>
               <div className="text-sm font-medium text-slate-600 bg-white px-3 py-1 rounded-lg border border-slate-200">
                 Received: <span className="font-bold text-emerald-600">0</span> / 45
               </div>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase bg-white border-b border-slate-100">
                     <tr>
                        <th className="px-6 py-3 font-medium">Product / SKU</th>
                        <th className="px-6 py-3 font-medium text-center">Expected Qty</th>
                        <th className="px-6 py-3 font-medium text-center">Received Qty</th>
                        <th className="px-6 py-3 font-medium">Status / Discrepancy</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     <tr>
                        <td className="px-6 py-4">
                           <div className="font-bold text-slate-800">iPhone 15 Pro Max - 256GB</div>
                           <div className="text-xs font-mono text-slate-500 mt-0.5">IP15P-256-TI</div>
                        </td>
                        <td className="px-6 py-4 text-center font-bold text-slate-500">10</td>
                        <td className="px-6 py-4 text-center">
                           <input type="number" defaultValue={0} max={10} min={0} className="w-20 h-9 px-2 text-center bg-white border border-slate-300 rounded-lg font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 mx-auto" />
                        </td>
                        <td className="px-6 py-4">
                           <span className="text-xs font-bold px-2 py-1 bg-amber-50 text-amber-600 border border-amber-200 rounded">Missing 10</span>
                        </td>
                     </tr>
                     <tr>
                        <td className="px-6 py-4">
                           <div className="font-bold text-slate-800">Samsung Galaxy S24 Ultra</div>
                           <div className="text-xs font-mono text-slate-500 mt-0.5">SG-S24U-512</div>
                        </td>
                        <td className="px-6 py-4 text-center font-bold text-slate-500">15</td>
                        <td className="px-6 py-4 text-center">
                           <input type="number" defaultValue={15} max={15} min={0} className="w-20 h-9 px-2 text-center bg-emerald-50 border border-emerald-300 rounded-lg font-bold text-emerald-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 mx-auto" />
                        </td>
                        <td className="px-6 py-4">
                           <span className="text-xs font-bold px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded flex w-max items-center gap-1"><CheckCircle2 size={12} /> Match</span>
                        </td>
                     </tr>
                  </tbody>
               </table>
            </div>
         </div>
         
         <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-rose-800 uppercase tracking-wider mb-2 flex items-center gap-2"><AlertTriangle size={16} /> Report Discrepancy or Damage</h3>
            <p className="text-sm text-rose-700/80 mb-4">If items are damaged during transit or quantities do not match the challan, log it here before finalizing.</p>
            <button className="px-4 py-2 bg-white border border-rose-200 text-rose-600 font-bold rounded-lg text-sm hover:bg-rose-100 transition-colors shadow-sm">
               + Add Damage / Missing Report
            </button>
         </div>
      </div>
    </div>
  );
}
