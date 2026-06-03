import React, { useState } from 'react';
import { 
  Upload, FileSpreadsheet, Download, AlertTriangle, CheckCircle2, XCircle, 
  ChevronRight, ArrowLeft, Image as ImageIcon, Box, AlertCircle, Files, Server, Plus, History, QrCode
} from 'lucide-react';
import { cn } from '../lib/utils';

interface BulkImportViewProps {
  onBack: () => void;
}

const HISTORY_LOGS = [
  { id: 'IMP-104', date: 'Oct 26, 2026', time: '14:30', user: 'Admin', file: 'smartphones_batch_v2.xlsx', status: 'Success', total: 450, error: 0 },
  { id: 'IMP-103', date: 'Oct 25, 2026', time: '09:15', user: 'Ramesh K.', file: 'accessories_oct.csv', status: 'Completed with Errors', total: 120, error: 12 },
  { id: 'IMP-102', date: 'Oct 20, 2026', time: '16:45', user: 'Suresh M.', file: 'cases_covers_q4.xlsx', status: 'Failed', total: 50, error: 50 },
];

const PREVIEW_DATA = [
  { id: 1, name: 'iPhone 15 Pro Max', sku: 'IP15P-256-TI', brand: 'Apple', category: 'Smartphones', price: '₹1,59,900', status: 'Valid', errors: [] },
  { id: 2, name: 'Samsung Galaxy S24 Ultra', sku: 'SG-S24U-512', brand: 'Samsung', category: 'Smartphones', price: '₹1,29,999', status: 'Valid', errors: [] },
  { id: 3, name: 'AirPods Pro Gen 2', sku: 'AP-PRO2-WHT', brand: 'Apple', category: 'Accessories', price: '', status: 'Invalid', errors: ['Missing Price'] },
  { id: 4, name: 'OnePlus 12', sku: 'IP15P-256-TI', brand: 'OnePlus', category: 'Smartphones', price: '₹64,999', status: 'Warning', errors: ['Duplicate SKU'] },
  { id: 5, name: 'MacBook Air M3', sku: 'MBA-M3-512', brand: 'Apple', category: 'Missing Value', price: '₹1,34,900', status: 'Warning', errors: ['Category not found'] },
];

export function BulkImportView({ onBack }: BulkImportViewProps) {
  const [step, setStep] = useState<'upload' | 'preview' | 'importing' | 'success' | 'history'>('upload');
  const [autoGenerateQR, setAutoGenerateQR] = useState(true);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0 mb-2">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white rounded-xl transition-colors border border-transparent hover:border-slate-300 shadow-sm shadow-transparent hover:shadow-sm shrink-0"
          >
            <ArrowLeft className="text-slate-600" size={20} />
          </button>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Bulk Import Products</h2>
            <p className="text-sm text-slate-500 mt-1">Upload Excel or CSV files to quickly add multiple products and inventory.</p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {step === 'upload' && (
            <button 
              onClick={() => setStep('history')}
              className="flex-1 sm:flex-none justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2"
            >
              <History size={16} /> Import History
            </button>
          )}
        </div>
      </div>

      {/* Progress Steps */}
      {step !== 'history' && step !== 'success' && (
        <div className="flex items-center justify-center mb-8 shrink-0">
           <div className="flex items-center max-w-2xl w-full">
              <div className="flex flex-col items-center">
                 <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 z-10 bg-white", step === 'upload' || step === 'preview' || step === 'importing' ? "border-blue-600 text-blue-600" : "border-slate-300 text-slate-400")}>1</div>
                 <span className={cn("text-xs font-semibold mt-2", step === 'upload' || step === 'preview' || step === 'importing' ? "text-blue-700" : "text-slate-500")}>Upload</span>
              </div>
              <div className={cn("flex-1 h-1 -mx-2 bg-slate-200", step === 'preview' || step === 'importing' ? "bg-blue-600" : "")}></div>
              <div className="flex flex-col items-center">
                 <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 z-10 bg-white", step === 'preview' || step === 'importing' ? "border-blue-600 text-blue-600" : "border-slate-300 text-slate-400")}>2</div>
                 <span className={cn("text-xs font-semibold mt-2", step === 'preview' || step === 'importing' ? "text-blue-700" : "text-slate-500")}>Preview & Map</span>
              </div>
              <div className={cn("flex-1 h-1 -mx-2 bg-slate-200", step === 'importing' ? "bg-blue-600" : "")}></div>
              <div className="flex flex-col items-center">
                 <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 z-10 bg-white", step === 'importing' ? "border-blue-600 text-blue-600" : "border-slate-300 text-slate-400")}>3</div>
                 <span className={cn("text-xs font-semibold mt-2", step === 'importing' ? "text-blue-700" : "text-slate-500")}>Processing</span>
              </div>
           </div>
        </div>
      )}

      {step === 'upload' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
          <div className="md:col-span-2 space-y-6">
            {/* Upload Area */}
            <div className="bg-white rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/30 p-10 flex flex-col items-center justify-center transition-colors hover:bg-blue-50/60 cursor-pointer shadow-sm relative group overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="w-20 h-20 bg-white shadow-sm rounded-full flex items-center justify-center mb-6 relative z-10">
                  <Upload size={32} className="text-blue-500" />
               </div>
               <h3 className="text-xl font-bold text-slate-800 mb-2 relative z-10">Drag & Drop your inventory file</h3>
               <p className="text-slate-500 mb-6 text-center max-w-sm relative z-10">Supported formats: .xlsx, .csv (Max 50MB). Only use the standard T Nagar Mobiles template.</p>
               
               <button 
                 onClick={() => setStep('preview')}
                 className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:-translate-y-0.5 transition-all relative z-10"
               >
                 Browse Files
               </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {/* Template Download */}
               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex gap-4 items-center transition-shadow hover:shadow-md">
                 <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                    <FileSpreadsheet size={24} />
                 </div>
                 <div className="flex-1">
                    <h4 className="font-bold text-slate-800">Download Template</h4>
                    <p className="text-xs text-slate-500 mt-1">Excel/CSV format with strict headers</p>
                 </div>
                 <button className="w-10 h-10 rounded-full border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-colors">
                    <Download size={18} />
                 </button>
               </div>

               {/* Bulk Image Upload */}
               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex gap-4 items-center overflow-hidden relative group">
                 <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0 relative z-10">
                    <ImageIcon size={24} />
                 </div>
                 <div className="flex-1 relative z-10">
                    <h4 className="font-bold text-slate-800">Bulk Images (ZIP)</h4>
                    <p className="text-xs text-slate-500 mt-1">Map images to SKUs automatically</p>
                 </div>
                 <button className="w-10 h-10 rounded-full border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-purple-50 hover:text-purple-600 hover:border-purple-200 transition-colors relative z-10 bg-white">
                    <Upload size={18} />
                 </button>
               </div>
            </div>
            
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-slate-800 flex items-center gap-2"><Server size={18} className="text-slate-400" /> Automation Setting</h4>
                </div>
                <label className="flex items-start gap-4 cursor-pointer p-4 border border-slate-100 rounded-xl bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className="relative flex items-center mt-0.5">
                    <input type="checkbox" checked={autoGenerateQR} onChange={(e) => setAutoGenerateQR(e.target.checked)} className="peer sr-only" />
                    <div className="w-5 h-5 rounded border-2 border-slate-300 peer-checked:bg-blue-600 peer-checked:border-blue-600 flex items-center justify-center transition-colors">
                      <CheckCircle2 size={14} className="text-white opacity-0 peer-checked:opacity-100" />
                    </div>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">Generate QR Codes Automatically</h5>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">System will auto-generate unique functional QR codes for every imported product variation for instant scanning.</p>
                  </div>
                </label>
            </div>
          </div>

          <div className="space-y-6">
             <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute -right-6 -top-6 text-blue-500/10"><Box size={120} /></div>
                <h3 className="font-bold text-blue-900 mb-4 relative z-10 flex items-center gap-2"><AlertCircle size={18}/> Import Guidelines</h3>
                <ul className="space-y-3 relative z-10">
                  <li className="flex gap-2 text-sm text-blue-800/80"><ChevronRight size={16} className="text-blue-500 shrink-0 mt-0.5" /> <strong>Product Name</strong> and <strong>SKU</strong> are strictly required fields.</li>
                  <li className="flex gap-2 text-sm text-blue-800/80"><ChevronRight size={16} className="text-blue-500 shrink-0 mt-0.5" /> For multiple IMEI/Serial numbers, use comma-separated values in the IMEI column.</li>
                  <li className="flex gap-2 text-sm text-blue-800/80"><ChevronRight size={16} className="text-blue-500 shrink-0 mt-0.5" /> If Brand or Category doesn't exist, you can quick-add them in the preview step.</li>
                  <li className="flex gap-2 text-sm text-blue-800/80"><ChevronRight size={16} className="text-blue-500 shrink-0 mt-0.5" /> Ensure GST % is a valid number without the % symbol.</li>
                </ul>
             </div>
          </div>
        </div>
      )}

      {step === 'preview' && (
        <div className="flex flex-col flex-1 min-h-0 space-y-6">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 shrink-0">
             <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                   <Files size={20} />
                </div>
                <div>
                   <p className="text-xs text-slate-500 font-medium">Total Detected</p>
                   <p className="text-xl font-bold text-slate-800">1,250</p>
                </div>
             </div>
             <div className="bg-white rounded-xl border border-emerald-200 p-4 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                   <CheckCircle2 size={20} />
                </div>
                <div>
                   <p className="text-xs text-slate-500 font-medium">Ready to Import</p>
                   <p className="text-xl font-bold text-emerald-700">1,248</p>
                </div>
             </div>
             <div className="bg-white rounded-xl border border-amber-200 p-4 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                   <AlertTriangle size={20} />
                </div>
                <div>
                   <p className="text-xs text-slate-500 font-medium">Warnings (Auto-fix)</p>
                   <p className="text-xl font-bold text-amber-700">24</p>
                </div>
             </div>
             <div className="bg-white rounded-xl border border-rose-200 p-4 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                   <XCircle size={20} />
                </div>
                <div>
                   <p className="text-xs text-slate-500 font-medium">Invalid Rows</p>
                   <p className="text-xl font-bold text-rose-700">2</p>
                </div>
             </div>
           </div>

           <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50/80 flex justify-between items-center shrink-0">
                 <h3 className="font-bold text-slate-800">Preview: smartphones_batch_v2.xlsx</h3>
                 <div className="flex gap-2">
                    <button onClick={() => setStep('upload')} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-white border border-transparent hover:border-slate-200 rounded-lg transition-colors">Cancel</button>
                    <button onClick={() => setStep('importing')} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm shadow-blue-500/20 transition-all flex items-center gap-2">
                       Start Import (1,248) <ChevronRight size={16} />
                    </button>
                 </div>
              </div>
              <div className="flex-1 overflow-auto custom-scrollbar">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200 z-10 shadow-sm">
                    <tr>
                      <th className="px-4 py-3 font-medium">Row</th>
                      <th className="px-4 py-3 font-medium">Product Listing</th>
                      <th className="px-4 py-3 font-medium">Brand & Category</th>
                      <th className="px-4 py-3 font-medium text-right">Price</th>
                      <th className="px-4 py-3 font-medium">Validation</th>
                      <th className="px-4 py-3 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {PREVIEW_DATA.map((item, index) => (
                      <tr key={item.id} className={cn("hover:bg-slate-50 transition-colors", item.status === 'Invalid' ? 'bg-rose-50/30' : item.status === 'Warning' ? 'bg-amber-50/30' : '')}>
                        <td className="px-4 py-3 text-slate-400 font-mono text-xs">{index + 2}</td>
                        <td className="px-4 py-3">
                           <div className="font-bold text-slate-800">{item.name}</div>
                           <div className="flex items-center gap-2 mt-0.5">
                             <span className={cn("text-[10px] font-mono px-1.5 py-0.5 rounded", item.errors.includes('Duplicate SKU') ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-slate-100 text-slate-600')}>{item.sku}</span>
                           </div>
                        </td>
                        <td className="px-4 py-3">
                           <div className="text-slate-700">{item.brand}</div>
                           <div className="flex items-center gap-1 mt-0.5">
                              {item.errors.includes('Category not found') ? (
                                <button className="text-[10px] flex items-center gap-1 bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded border border-amber-200 hover:bg-amber-200 transition-colors cursor-pointer">
                                  <Plus size={10} /> Add: {item.category}
                                </button>
                              ) : (
                                <span className="text-[10px] text-slate-500">{item.category}</span>
                              )}
                           </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                           {item.price ? (
                              <span className="font-medium text-slate-800">{item.price}</span>
                           ) : (
                              <input type="text" placeholder="Fix Price..." className="w-24 px-2 py-1 border border-rose-300 rounded text-xs text-right focus:outline-none focus:border-rose-500" />
                           )}
                        </td>
                        <td className="px-4 py-3">
                           <div className="flex flex-col gap-1">
                              <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded w-max uppercase tracking-wider", 
                                item.status === 'Valid' ? 'bg-emerald-100 text-emerald-700' :
                                item.status === 'Warning' ? 'bg-amber-100 text-amber-700' :
                                'bg-rose-100 text-rose-700'
                              )}>
                                {item.status}
                              </span>
                              {item.errors.map(err => (
                                <span key={err} className="text-[10px] text-rose-600 flex items-center gap-1"><AlertCircle size={10} /> {err}</span>
                              ))}
                           </div>
                        </td>
                        <td className="px-4 py-3">
                          {item.status !== 'Valid' ? (
                             <button className="text-xs font-medium text-blue-600 hover:text-blue-700 bg-blue-50 px-2 py-1 rounded">Quick Fix</button>
                          ) : (
                            <button className="text-xs text-slate-400 hover:text-rose-500">Skip Row</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
           </div>
        </div>
      )}

      {step === 'importing' && (
        <div className="flex flex-col flex-1 items-center justify-center p-8">
           <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-blue-50/50"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-slate-100">
                <div className="h-full bg-blue-600 rounded-r-full transition-all duration-[3000ms] ease-out w-[85%]"></div>
              </div>
              
              <div className="relative z-10 flex flex-col items-center">
                 <div className="w-20 h-20 mb-6 relative flex items-center justify-center">
                    <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                    <Server className="text-blue-600" size={28} />
                 </div>
                 
                 <h2 className="text-2xl font-bold text-slate-800 mb-2 tracking-tight">Processing Inventory</h2>
                 <p className="text-slate-500 text-sm mb-6">Writing products to database, generating SKUs, and associating location tags...</p>
                 
                 <div className="w-full space-y-3">
                    <div className="flex justify-between text-xs font-medium">
                       <span className="text-slate-600 flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> Validation</span>
                       <span className="text-slate-400">Done</span>
                    </div>
                    <div className="flex justify-between text-xs font-medium">
                       <span className="text-slate-600 flex items-center gap-1.5"><CheckCircle2 size={14} className="text-blue-500 animate-pulse" /> Data Mapping</span>
                       <span className="text-blue-600">85%</span>
                    </div>
                    <div className="flex justify-between text-xs font-medium opacity-50">
                       <span className="text-slate-600 flex items-center gap-1.5"><QrCode size={14} className="text-slate-400" /> QR Code Generation</span>
                       <span className="text-slate-400">Waiting</span>
                    </div>
                 </div>

                 <button 
                   onClick={() => setStep('success')} 
                   className="mt-8 text-xs text-slate-400 underline decoration-slate-300 hover:text-slate-600 transition-colors"
                 >
                   (Simulate Completion)
                 </button>
              </div>
           </div>
        </div>
      )}

      {step === 'success' && (
        <div className="flex flex-col flex-1 items-center justify-center p-8">
           <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl shadow-emerald-500/10 border border-slate-200 p-8 text-center animate-in fade-in zoom-in duration-300">
               <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner ring-8 ring-emerald-50">
                  <CheckCircle2 size={48} strokeWidth={2.5} />
               </div>
               
               <h2 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight">Import Successful</h2>
               <p className="text-slate-500 mb-8 max-w-sm mx-auto leading-relaxed">smartphones_batch_v2.xlsx has been completely imported into the master inventory.</p>
               
               <div className="grid grid-cols-2 gap-4 text-left mb-8 bg-slate-50 rounded-2xl p-6 border border-slate-100">
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">Products Added</p>
                    <p className="text-3xl font-bold text-slate-800 tracking-tight">1,248</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">QR Codes Gen</p>
                    <p className="text-3xl font-bold text-slate-800 tracking-tight">1,248</p>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row gap-3">
                  <button onClick={onBack} className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
                    View Inventory
                  </button>
                  <button onClick={() => setStep('upload')} className="flex-1 py-3 bg-blue-600 text-white font-medium rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                    <Plus size={18} /> Import More
                  </button>
               </div>
           </div>
        </div>
      )}

      {step === 'history' && (
        <div className="flex flex-col flex-1 min-h-0 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
           <div className="p-4 border-b border-slate-100 bg-slate-50/80 flex justify-between items-center shrink-0">
             <h3 className="font-bold text-slate-800">Historical Import Logs</h3>
             <button onClick={() => setStep('upload')} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-blue-700 transition-colors">
               New Import
             </button>
           </div>
           
           <div className="flex-1 overflow-x-auto custom-scrollbar">
             <table className="w-full text-sm text-left">
               <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200 z-10">
                 <tr>
                   <th className="px-6 py-4 font-medium">Import ID & Date</th>
                   <th className="px-6 py-4 font-medium">Source File</th>
                   <th className="px-6 py-4 font-medium">User Profile</th>
                   <th className="px-6 py-4 font-medium text-right">Rows Added</th>
                   <th className="px-6 py-4 font-medium">Status & Flags</th>
                   <th className="px-6 py-4 font-medium text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {HISTORY_LOGS.map(log => (
                   <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-800">{log.id}</div>
                        <div className="text-xs text-slate-500">{log.date} at {log.time}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-slate-700 font-medium">
                           <FileSpreadsheet size={16} className="text-emerald-500" />
                           {log.file}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{log.user}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-bold text-slate-800 text-lg">{log.total}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className={cn("text-xs font-bold px-2 py-1 rounded", 
                            log.status === 'Success' ? 'bg-emerald-100 text-emerald-700' :
                            log.status === 'Failed' ? 'bg-rose-100 text-rose-700' :
                            'bg-amber-100 text-amber-700'
                          )}>{log.status}</span>
                          {log.error > 0 && <span className="text-xs font-medium text-rose-600">{log.error} Errors</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-blue-600 font-medium text-sm hover:text-blue-700">View Report</button>
                      </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>
      )}
    </div>
  );
}
