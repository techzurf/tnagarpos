import React from 'react';
import { Printer, Settings2, QrCode } from 'lucide-react';
import { products } from '../../data';

export function QRPrintView() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Print QR Labels</h2>
          <p className="text-sm text-slate-500 mt-1">Configure and print thermal-friendly tags for products.</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2">
          <Printer size={18} />
          Print 12 Labels
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Settings Panel */}
        <div className="lg:col-span-1 glass rounded-2xl border border-slate-200/60 p-5 bg-white shadow-sm h-fit">
           <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><Settings2 size={16} className="text-slate-500"/> Printer Settings</h3>
           <div className="space-y-4">
              <div>
                 <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Printer Device</label>
                 <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-blue-400">
                    <option>TVS Thermal Printer</option>
                    <option>Epson TM-T82X</option>
                    <option>PDF Save</option>
                 </select>
              </div>
              <div>
                 <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Label Size</label>
                 <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-blue-400">
                    <option>Small (50x25 mm)</option>
                    <option>Medium (75x50 mm)</option>
                    <option>Large (100x100 mm)</option>
                 </select>
              </div>
              <div>
                 <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Information on Tag</label>
                 <div className="space-y-2 mt-2">
                    <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500"/> Product Name</label>
                    <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500"/> Price (₹)</label>
                    <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500"/> SKU</label>
                    <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500"/> QR Code</label>
                    <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500"/> Branch Name</label>
                 </div>
              </div>
           </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-3 glass rounded-2xl border border-slate-200/60 p-6 bg-slate-50 shadow-sm flex flex-col items-center">
           <h3 className="font-bold text-slate-800 w-full mb-6 text-left">Print Preview</h3>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto">
              {products.slice(0, 6).map((product, idx) => (
                 <div key={idx} className="bg-white border-2 border-slate-300 w-full aspect-[2/1] p-3 flex flex-row items-center gap-3 shadow-sm mx-auto shadow-slate-200/50">
                    <div className="flex-1 min-w-0">
                       <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mix-blend-multiply opacity-70">T Nagar Mobiles</p>
                       <p className="text-sm font-bold text-slate-900 leading-tight mt-1 line-clamp-2 truncate">{product.name}</p>
                       <p className="text-xs font-mono text-slate-600 mt-1">{product.sku}</p>
                       <p className="text-lg font-bold text-slate-900 mt-2">₹{product.price.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="w-16 h-16 shrink-0 flex items-center justify-center bg-slate-50 border border-slate-200 rounded-sm">
                       <QrCode size={50} className="text-black" strokeWidth={1}/>
                    </div>
                 </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
}
