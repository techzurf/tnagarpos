import React, { useState } from 'react';
import { Camera, ScanLine, Search, History, AlertCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

export function QRScanView() {
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Scan Product</h2>
          <p className="text-sm text-slate-500 mt-1">Scan QR code or barcode to fetch product details immediately.</p>
        </div>
        <button 
          onClick={() => setScanStatus(scanStatus === 'scanning' ? 'idle' : 'scanning')}
          className={cn("px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm flex items-center gap-2", 
            scanStatus === 'scanning' ? "bg-rose-100 text-rose-700 border border-rose-200" : "bg-blue-600 text-white shadow-blue-500/20 hover:bg-blue-700"
          )}
        >
          {scanStatus === 'scanning' ? 'Cancel Scan' : 'Start Camera Scan'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scanner Area */}
        <div className="lg:col-span-2 glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm flex flex-col relative h-[500px]">
          <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center p-6">
            
            {scanStatus === 'scanning' ? (
              <div className="relative group cursor-pointer w-full max-w-sm aspect-square border-2 border-blue-500/50 rounded-3xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/10 pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 shadow-[0_0_20px_4px_rgba(59,130,246,0.5)] animate-scan"></div>
                
                {/* Corner markers */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-xl opacity-80"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-xl opacity-80"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-xl opacity-80"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-xl opacity-80"></div>
                
                <p className="text-white font-medium animate-pulse">Position QR code within frame</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-400">
                <Camera size={64} className="mb-4 opacity-50" />
                <p className="text-lg font-medium text-slate-300">Camera is off</p>
                <p className="text-sm mt-2 opacity-60">Click "Start Camera Scan" to begin</p>
              </div>
            )}
          </div>
          
          <div className="absolute bottom-0 inset-x-0 p-4 bg-slate-900/80 backdrop-blur-md border-t border-slate-700/50">
             <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Or enter QR code manually..." 
                  className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-slate-500 shadow-sm text-white"
                />
              </div>
          </div>
        </div>

        {/* Recent Scans */}
        <div className="glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm flex flex-col bg-white">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 flex items-center gap-2"><History size={18} className="text-blue-500" /> Recent Scans</h3>
            <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-1 rounded-md">Today</span>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
            {[
              { time: '10:45 AM', code: 'PRD-QR-2938', name: 'iPhone 15 Pro Max', status: 'Success' },
              { time: '10:30 AM', code: 'PRD-QR-8475', name: 'Samsung S24 Ultra', status: 'Success' },
              { time: '09:15 AM', code: 'PRD-QR-1029', name: 'Unknown Product', status: 'Failed' },
              { time: '09:00 AM', code: 'PRD-QR-9948', name: 'AirPods Pro 2', status: 'Success' },
              { time: '08:45 AM', code: 'PRD-QR-1123', name: 'Vivo X100 Pro', status: 'Success' },
            ].map((scan, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors cursor-pointer group">
                 <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", scan.status === 'Success' ? 'bg-blue-50 text-blue-500 group-hover:bg-blue-100' : 'bg-rose-50 text-rose-500')}>
                    {scan.status === 'Success' ? <ScanLine size={18} /> : <AlertCircle size={18} />}
                 </div>
                 <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800 truncate">{scan.name}</p>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{scan.code}</p>
                 </div>
                 <div className="text-xs text-slate-400 font-medium whitespace-nowrap">
                    {scan.time}
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
