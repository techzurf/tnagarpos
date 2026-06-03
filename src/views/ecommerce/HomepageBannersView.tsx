import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye, LayoutTemplate, Link as LinkIcon, Calendar, CheckCircle2, MoreVertical } from 'lucide-react';
import { cn } from '../../lib/utils';

export function HomepageBannersView() {
  const [activeTab, setActiveTab] = useState<'desktop' | 'mobile'>('desktop');

  const banners = [
    { id: 1, title: 'iPhone 15 Pro Max', subtitle: 'Titanium. So strong. So light. So Pro.', buttonText: 'Buy Now', url: '/products/iphone-15-pro', status: 'Active', order: 1, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800&h=400' },
    { id: 2, title: 'Samsung Galaxy S24 Ultra', subtitle: 'Galaxy AI is here', buttonText: 'Explore', url: '/brand/samsung', status: 'Active', order: 2, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800&h=400' },
    { id: 3, title: 'Diwali Mega Sale', subtitle: 'Up to 40% Off on selected smartphones', buttonText: 'Shop Sale', url: '/collections/diwali', status: 'Scheduled', order: 3, image: 'https://images.unsplash.com/photo-1555529733-0e67056058e1?auto=format&fit=crop&q=80&w=800&h=400' }
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Homepage Banners</h2>
          <p className="text-sm text-slate-500 mt-1">Manage hero sliding banners for your ecommerce website</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-sm shadow-blue-500/20 flex items-center gap-2">
          <Plus size={18} />
          Add Banner
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Live Preview Section */}
         <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex justify-between items-center">
               <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2"><LayoutTemplate size={16} className="text-indigo-500" /> Live Preview</h3>
               <div className="flex bg-slate-100 p-1 rounded-xl">
                 <button onClick={() => setActiveTab('desktop')} className={cn("px-4 py-1.5 rounded-lg text-xs font-bold transition-all", activeTab === 'desktop' ? "bg-white text-slate-800 shadow-sm" : "text-slate-500")}>Desktop</button>
                 <button onClick={() => setActiveTab('mobile')} className={cn("px-4 py-1.5 rounded-lg text-xs font-bold transition-all", activeTab === 'mobile' ? "bg-white text-slate-800 shadow-sm" : "text-slate-500")}>Mobile</button>
               </div>
            </div>

            <div className="bg-slate-100 rounded-3xl border border-slate-200 p-6 flex items-center justify-center min-h-[400px]">
               {/* Browser Window Mockup */}
               <div className={cn("bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200 transition-all duration-500", activeTab === 'desktop' ? "w-full max-w-4xl aspect-[21/9]" : "w-[320px] aspect-[9/16]")}>
                  <div className="bg-slate-50 border-b border-slate-100 px-4 py-2 flex gap-1.5 items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                  </div>
                  <div className="relative w-full h-full bg-slate-900 group">
                    <img src={banners[0].image} alt="Banner Preview" className="w-full h-full object-cover opacity-60" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                       <h2 className={cn("font-black text-white mb-2 leading-tight", activeTab === 'desktop' ? "text-4xl" : "text-2xl")}>{banners[0].title}</h2>
                       <p className={cn("text-slate-200 mb-6 font-medium", activeTab === 'desktop' ? "text-lg" : "text-sm")}>{banners[0].subtitle}</p>
                       <button className="px-6 py-2.5 bg-white text-slate-900 rounded-full font-bold text-sm shadow-lg hover:scale-105 transition-transform">{banners[0].buttonText}</button>
                    </div>
                  </div>
               </div>
            </div>
         </div>

         {/* Banner List */}
         <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 px-1">Active Banners</h3>
            {banners.map((banner, idx) => (
              <div key={banner.id} className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden group hover:border-slate-300 transition-colors">
                <div className="h-32 relative">
                  <img src={banner.image} alt="banner" className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2">
                     <span className={cn("px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-md backdrop-blur-md shadow-sm border", 
                        banner.status === 'Active' ? 'bg-emerald-500/90 text-white border-emerald-400/50' : 'bg-amber-500/90 text-white border-amber-400/50'
                     )}>{banner.status}</span>
                  </div>
                  <div className="absolute bottom-2 left-2 flex gap-2">
                     <div className="w-6 h-6 rounded bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white text-xs font-bold">
                       {idx + 1}
                     </div>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{banner.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{banner.subtitle}</p>
                  </div>
                  <div className="flex gap-2 text-[11px] text-slate-600 font-medium">
                    <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"><LinkIcon size={12}/> {banner.url}</span>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex justify-between gap-2">
                    <button className="flex-1 py-1.5 text-xs font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors flex justify-center items-center gap-1.5"><Eye size={14}/> Preview</button>
                    <button className="flex-1 py-1.5 text-xs font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors flex justify-center items-center gap-1.5"><Edit size={14}/> Edit</button>
                    <button className="w-10 flex items-center justify-center text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 border border-slate-200 rounded-lg transition-colors tooltip-trigger" title="Delete"><Trash2 size={14}/></button>
                  </div>
                </div>
              </div>
            ))}
         </div>
      </div>

    </div>
  );
}
