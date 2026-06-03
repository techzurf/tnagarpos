import React, { useState } from 'react';
import { Save, Building, Printer, Calculator, FileText, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';

export function SettingsView() {
  const [activeTab, setActiveTab] = useState('company');

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">System Settings</h2>
          <p className="text-sm text-slate-500 mt-1">Configure global application preferences, GST, and hardware.</p>
        </div>
        <button className="w-full sm:w-auto justify-center px-6 py-2.5 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2 shrink-0">
          <Save size={16} />
          Save All Changes
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Settings Sidebar Navigation */}
        <div className="w-full lg:w-64 shrink-0">
           <div className="bg-white rounded-2xl border border-slate-200/60 p-2 shadow-sm sticky top-4">
              <nav className="space-y-1">
                 {[
                   { id: 'company', label: 'Company Profile', icon: Building },
                   { id: 'tax', label: 'GST & Tax Rates', icon: Calculator },
                   { id: 'invoice', label: 'Invoice Format', icon: FileText },
                   { id: 'printer', label: 'Printer Setup', icon: Printer },
                   { id: 'pos', label: 'POS Preferences', icon: Smartphone },
                 ].map((tab) => (
                   <button
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id)}
                     className={cn(
                       "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left",
                       activeTab === tab.id 
                         ? "bg-blue-50 text-blue-700 shadow-sm border border-blue-100/50" 
                         : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                     )}
                   >
                     <tab.icon size={18} className={activeTab === tab.id ? "text-blue-600" : "text-slate-400"} />
                     {tab.label}
                   </button>
                 ))}
              </nav>
           </div>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1">
           {activeTab === 'company' && (
             <div className="glass rounded-2xl border border-slate-200/60 p-6 shadow-sm bg-white animate-in fade-in zoom-in-95 duration-200">
                <h3 className="text-lg font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100 flex items-center gap-2">
                  <Building size={20} className="text-slate-400" /> Company Profile Structure
                </h3>
                
                <div className="max-w-2xl space-y-6">
                   <div className="grid grid-cols-2 gap-6">
                      <div className="col-span-2">
                         <label className="block text-sm font-medium text-slate-700 mb-1.5">Business Name</label>
                         <input type="text" defaultValue="T Nagar Mobiles & Electronics" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1.5">Primary Email</label>
                         <input type="email" defaultValue="admin@tnagarmobiles.com" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1.5">Primary Phone</label>
                         <input type="tel" defaultValue="+91 98840 12345" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                      </div>
                      <div className="col-span-2">
                         <label className="block text-sm font-medium text-slate-700 mb-1.5">Main Address</label>
                         <textarea rows={2} defaultValue="No 45, Usman Road, T Nagar, Chennai - 600017" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"></textarea>
                      </div>
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'tax' && (
             <div className="glass rounded-2xl border border-slate-200/60 p-6 shadow-sm bg-white animate-in fade-in zoom-in-95 duration-200">
                <h3 className="text-lg font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100 flex items-center gap-2">
                  <Calculator size={20} className="text-slate-400" /> GST Configuration
                </h3>
                
                <div className="max-w-2xl space-y-6">
                   <div className="grid grid-cols-2 gap-6">
                      <div className="col-span-2">
                         <label className="block text-sm font-medium text-slate-700 mb-1.5">Company GSTIN</label>
                         <input type="text" defaultValue="33ABCDE1234F1Z5" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1.5">Default Sales Tax Rate (%)</label>
                         <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                            <option>18% (Mobiles & Electronics)</option>
                            <option>12% (Accessories)</option>
                            <option>0%</option>
                         </select>
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1.5">Tax Calculation</label>
                         <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                            <option>Prices are Inclusive of Tax</option>
                            <option>Prices are Exclusive of Tax</option>
                         </select>
                      </div>
                   </div>
                </div>
             </div>
           )}

           {activeTab !== 'company' && activeTab !== 'tax' && (
             <div className="glass rounded-2xl border border-slate-200/60 p-12 shadow-sm bg-slate-50/50 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-200">
                <SpinnerIcon className="w-12 h-12 text-slate-300 mb-4 animate-spin" />
                <h3 className="text-lg font-bold text-slate-800">Module Configuration Ready</h3>
                <p className="text-slate-500 mt-2 max-w-sm">Use the fields here to configure advanced {tabName(activeTab)} parameters when integrating with local hardware.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}

const tabName = (id: string) => {
  if (id === 'invoice') return 'Invoice Setup';
  if (id === 'printer') return 'Printer & Tag';
  return 'POS Default';
}

const SpinnerIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
)
