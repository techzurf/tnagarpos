import React, { useState } from 'react';
import { Search, Plus, Filter, Edit, Trash2, Download, Eye, X, Phone, Mail, MapPin, ShoppingBag } from 'lucide-react';

export function CustomersView() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);

  const mockCustomers = [
    { id: 'CUST-001', name: 'Rajesh Kumar', phone: '+91 98765 43210', email: 'rajesh.k@gmail.com', city: 'Chennai', totalPurchases: '₹45,200', lastVisit: '12 May 2026', type: 'Retail' },
    { id: 'CUST-002', name: 'Anita Sharma', phone: '+91 91234 56789', email: 'anita.sharma@yahoo.com', city: 'Chennai', totalPurchases: '₹1,20,500', lastVisit: '10 May 2026', type: 'Wholesale' },
    { id: 'CUST-003', name: 'Muthu Vel', phone: '+91 99887 76655', email: 'mvel99@gmail.com', city: 'Madurai', totalPurchases: '₹12,400', lastVisit: '05 May 2026', type: 'Retail' },
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Customers Directory</h2>
          <p className="text-sm text-slate-500 mt-1">Manage customer profiles, purchase history, and credit details.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} />
            Export Data
          </button>
          <button 
            onClick={() => { setSelectedCustomer(null); setShowAddForm(true); }}
            className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2"
          >
            <Plus size={16} />
            Add Customer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
         <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Total Customers</p>
            <h3 className="text-2xl font-bold text-slate-800">4,208</h3>
         </div>
         <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">New This Month</p>
            <h3 className="text-2xl font-bold text-emerald-600">+124</h3>
         </div>
         <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Active Accounts</p>
            <h3 className="text-2xl font-bold text-blue-600">3,150</h3>
         </div>
         <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Total Receivables</p>
            <h3 className="text-2xl font-bold text-rose-600">₹2,40,000</h3>
         </div>
      </div>

      <div className="glass rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm flex flex-col bg-white">
        <div className="p-4 border-b border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search customers by name, phone, or ID..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200/60">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer Details</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Lifetime Value</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Visit</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{customer.name}</p>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">{customer.id} • {customer.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-700 flex items-center gap-1.5"><Phone size={14} className="text-slate-400"/> {customer.phone}</p>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5"><Mail size={14} className="text-slate-400"/> {customer.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">
                    <span className="flex items-center gap-1.5"><MapPin size={14} className="text-slate-400"/> {customer.city}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-emerald-600">{customer.totalPurchases}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {customer.lastVisit}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" 
                        title="View Profile & Ledger"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        onClick={() => { setSelectedCustomer(customer); setShowAddForm(true); }}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-transparent hover:border-indigo-100" 
                        title="Edit Customer"
                      >
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddForm(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800">{selectedCustomer ? 'Edit Customer Profile' : 'Add New Customer Profile'}</h3>
                <p className="text-xs text-slate-500 mt-0.5">Manage customer details and billing info</p>
              </div>
              <button onClick={() => setShowAddForm(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors">
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); setShowAddForm(false); }} className="flex flex-col flex-1 overflow-hidden" id="customer-form">
              <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
                <div className="space-y-6">
                  
                  {/* Personal Information */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                       <ShoppingBag size={16} className="text-slate-400" /> Personal Information
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      <div className="lg:col-span-2 space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Full Name <span className="text-rose-500">*</span></label>
                        <input type="text" defaultValue={selectedCustomer?.name} placeholder="Customer Name" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700">Customer Type</label>
                        <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow">
                          <option>Retail (B2C)</option>
                          <option>Wholesale (B2B)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                       Contact Information
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                         <label className="block text-xs font-semibold text-slate-700">Mobile Number <span className="text-rose-500">*</span></label>
                         <input type="tel" defaultValue={selectedCustomer?.phone} placeholder="+91 " className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required/>
                      </div>
                      <div className="space-y-1.5">
                         <label className="block text-xs font-semibold text-slate-700">Email Address</label>
                         <input type="email" defaultValue={selectedCustomer?.email} placeholder="email@example.com" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" />
                      </div>
                    </div>
                  </div>

                  {/* Billing Address */}
                  <div>
                     <h4 className="text-sm font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                        <MapPin size={16} className="text-slate-400" /> Billing Address & Tax
                     </h4>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="sm:col-span-2 space-y-1.5">
                           <label className="block text-xs font-semibold text-slate-700">Complete Address</label>
                           <textarea rows={2} placeholder="Street address, building, etc." className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow resize-none"></textarea>
                        </div>
                        <div className="space-y-1.5">
                           <label className="block text-xs font-semibold text-slate-700">City</label>
                           <input type="text" defaultValue={selectedCustomer?.city} placeholder="City name" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" />
                        </div>
                        <div className="space-y-1.5">
                           <label className="block text-xs font-semibold text-slate-700">State & PIN Code</label>
                           <div className="flex gap-2">
                              <input type="text" placeholder="State" className="w-1/2 h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" />
                              <input type="text" placeholder="PIN" className="w-1/2 h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" />
                           </div>
                        </div>
                        <div className="sm:col-span-2 space-y-1.5">
                           <label className="block text-xs font-semibold text-slate-700">GSTIN Number (If B2B)</label>
                           <input type="text" placeholder="e.g. 33AAAAA0000A1Z5" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" />
                        </div>
                     </div>
                  </div>

                  {/* Account Settings */}
                  <div>
                     <h4 className="text-sm font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">Account Settings</h4>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                           <label className="block text-xs font-semibold text-slate-700">Credit Limit (₹)</label>
                           <input type="number" placeholder="Enter limit amount" defaultValue={0} className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" />
                        </div>
                        <div className="space-y-1.5">
                           <label className="block text-xs font-semibold text-slate-700">Opening Balance (₹)</label>
                           <input type="number" placeholder="0.00" defaultValue={0} className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" />
                        </div>
                     </div>
                  </div>

                </div>
              </div>
              
              {/* Sticky bottom actions */}
              <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                <button type="button" onClick={() => setShowAddForm(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="submit" form="customer-form" className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all">
                  {selectedCustomer ? 'Save Profile' : 'Create Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
