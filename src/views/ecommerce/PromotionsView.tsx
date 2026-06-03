import React, { useState } from 'react';
import { Plus, Search, Megaphone, Tag, Image as ImageIcon, Calendar, CheckCircle2, Clock, Trash2, Edit } from 'lucide-react';
import { cn } from '../../lib/utils';

export function PromotionsView() {
  const promotions = [
    { id: 1, name: 'Diwali Dhamaka Sale', type: 'Festival Offer', discount: 'Flat ₹5000 Off', status: 'Active', startDate: '2023-11-01', endDate: '2023-11-15' },
    { id: 2, name: 'Apple Days', type: 'Brand Offer', discount: '10% HDFC Instant Discount', status: 'Scheduled', startDate: '2023-12-01', endDate: '2023-12-05' },
    { id: 3, name: 'Summer Accessories Clearance', type: 'Category Offer', discount: 'Buy 1 Get 1 Free', status: 'Expired', startDate: '2023-05-01', endDate: '2023-05-31' },
    { id: 4, name: 'Pre-book Samsung S24', type: 'New Arrival', discount: 'Free Watch Included', status: 'Active', startDate: '2023-10-15', endDate: '2023-11-30' },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Offers & Promotions</h2>
          <p className="text-sm text-slate-500 mt-1">Manage discount campaigns and festival offers</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-sm shadow-blue-500/20 flex items-center gap-2">
          <Plus size={18} />
          Create Promotion
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
               <Megaphone size={24} />
            </div>
            <div>
               <p className="text-sm font-semibold text-slate-500">Active Promotions</p>
               <h4 className="text-2xl font-black text-slate-800">2</h4>
            </div>
         </div>
         <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
               <Clock size={24} />
            </div>
            <div>
               <p className="text-sm font-semibold text-slate-500">Scheduled</p>
               <h4 className="text-2xl font-black text-slate-800">1</h4>
            </div>
         </div>
         <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
               <CheckCircle2 size={24} />
            </div>
            <div>
               <p className="text-sm font-semibold text-slate-500">Past Campaigns</p>
               <h4 className="text-2xl font-black text-slate-800">14</h4>
            </div>
         </div>
      </div>

      <div className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-80">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search promotions..." className="w-full h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium" />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-sm font-semibold rounded-lg transition-colors">All</button>
            <button className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-100 text-sm font-bold rounded-lg transition-colors">Active</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white border-b border-slate-100">
              <tr>
                <th className="font-semibold text-slate-600 px-6 py-4">Promotion details</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Discount</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Duration</th>
                <th className="font-semibold text-slate-600 px-6 py-4 text-center">Status</th>
                <th className="font-semibold text-slate-600 px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {promotions.map((promo) => (
                <tr key={promo.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex justify-center items-center text-indigo-500 shrink-0">
                          <Tag size={20} />
                        </div>
                        <div>
                           <p className="font-bold text-slate-800">{promo.name}</p>
                           <p className="text-xs text-slate-500 font-medium mt-0.5">{promo.type}</p>
                        </div>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <span className="font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 text-xs tracking-wide">{promo.discount}</span>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                        <Calendar size={14} className="text-slate-400"/>
                        {promo.startDate} to {promo.endDate}
                     </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                     <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border inline-block", 
                        promo.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        promo.status === 'Scheduled' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        'bg-slate-50 text-slate-600 border-slate-200'
                     )}>
                       {promo.status}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit"><Edit size={16} /></button>
                         <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Delete"><Trash2 size={16} /></button>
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
