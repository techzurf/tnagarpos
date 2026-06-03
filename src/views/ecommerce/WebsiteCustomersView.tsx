import React, { useState } from 'react';
import { Plus, Search, Filter, AlertTriangle, ArrowUpRight, ArrowDownRight, Package, Truck, CheckCircle2, XCircle, Eye, Printer, User, Clock, Check, RefreshCw, Mail, Phone, MapPin, ShoppingBag, TrendingUp, Users, UserPlus, Star, MessageSquare } from 'lucide-react';
import { cn } from '../../lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

export function WebsiteCustomersView() {
  const analytics = [
    { label: 'Total Customers', value: '4,285', color: 'text-blue-600', bg: 'bg-blue-100', icon: Users },
    { label: 'New This Month', value: '142', color: 'text-emerald-600', bg: 'bg-emerald-100', icon: UserPlus },
    { label: 'Active Customers', value: '1,856', color: 'text-indigo-600', bg: 'bg-indigo-100', icon: CheckCircle2 },
    { label: 'Repeat Customers', value: '845', color: 'text-purple-600', bg: 'bg-purple-100', icon: TrendingUp },
  ];

  const topCustomers = [
    { name: 'Rahul Sharma', orders: 12, spent: 485000, logo: 'R', color: 'bg-blue-100 text-blue-700' },
    { name: 'Priya Patel', orders: 8, spent: 320000, logo: 'P', color: 'bg-emerald-100 text-emerald-700' },
    { name: 'Arun Kumar', orders: 15, spent: 285000, logo: 'A', color: 'bg-amber-100 text-amber-700' },
  ];

  const mockCustomers = [
    { id: 'CUST-001', name: 'Rahul Sharma', phone: '+91 98765 43210', email: 'rahul.s@example.com', orders: 12, spent: 485000, lastOrder: 'Oct 24, 2023', status: 'Active' },
    { id: 'CUST-002', name: 'Priya Patel', phone: '+91 87654 32109', email: 'priya.patel@example.com', orders: 8, spent: 320000, lastOrder: 'Oct 20, 2023', status: 'Active' },
    { id: 'CUST-003', name: 'Arun Kumar', phone: '+91 76543 21098', email: 'arun.k@example.com', orders: 15, spent: 285000, lastOrder: 'Oct 15, 2023', status: 'Active' },
    { id: 'CUST-004', name: 'Deepa Lakshmi', phone: '+91 65432 10987', email: 'deepa.lakshmi@example.com', orders: 2, spent: 150000, lastOrder: 'Sep 28, 2023', status: 'Inactive' },
    { id: 'CUST-005', name: 'Karthik Raja', phone: '+91 54321 09876', email: 'karthik.r@example.com', orders: 1, spent: 89900, lastOrder: 'Aug 12, 2023', status: 'Inactive' },
    { id: 'CUST-006', name: 'Meera Reddy', phone: '+91 98765 12345', email: 'meera.reddy@example.com', orders: 4, spent: 175000, lastOrder: 'Nov 01, 2023', status: 'Active' },
  ];

  const activeCustomerOrders = [
    { id: 'ORD-2023-1458', date: 'Oct 24, 2023', items: 2, total: 84500, status: 'Delivered' },
    { id: 'ORD-2023-1022', date: 'Jul 15, 2023', items: 1, total: 129999, status: 'Delivered' },
    { id: 'ORD-2023-0845', date: 'May 02, 2023', items: 3, total: 15000, status: 'Delivered' },
  ];

  const [activeCustomer, setActiveCustomer] = useState<any>(null);

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Website Customers</h2>
          <p className="text-sm text-slate-500 mt-1">Manage online shoppers and their purchasing history</p>
        </div>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
         {analytics.map((item, idx) => (
           <div key={idx} className={cn("bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden relative group hover:shadow-md transition-all")}>
              <div className="flex justify-between items-start">
                 <div>
                   <p className="text-sm font-semibold text-slate-500 mb-1">{item.label}</p>
                   <h4 className={cn("text-3xl font-black text-slate-800")}>{item.value}</h4>
                 </div>
                 <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", item.bg, item.color)}>
                    <item.icon size={24} />
                 </div>
              </div>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Customer Table */}
         <div className="lg:col-span-2 space-y-4">
            
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm">
              <div className="relative w-full sm:w-80">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search customer, email or phone..."
                  className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                />
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <div className="relative w-full sm:w-auto">
                  <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select className="w-full sm:w-40 h-11 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none font-medium text-slate-700">
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="font-semibold text-slate-600 px-6 py-4">Customer Details</th>
                      <th className="font-semibold text-slate-600 px-6 py-4">Orders & Value</th>
                      <th className="font-semibold text-slate-600 px-6 py-4">Last Order</th>
                      <th className="font-semibold text-slate-600 px-6 py-4">Status</th>
                      <th className="font-semibold text-slate-600 px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {mockCustomers.map((customer, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                         <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600">
                                {customer.name.charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold text-slate-800 text-[13px]">{customer.name}</p>
                                <p className="text-[11px] text-slate-500 mt-0.5">{customer.email} • {customer.phone}</p>
                              </div>
                           </div>
                         </td>
                         <td className="px-6 py-4">
                           <p className="font-bold text-slate-800 text-[13px]">₹{customer.spent.toLocaleString()}</p>
                           <p className="text-xs text-slate-500 mt-0.5">{customer.orders} Orders</p>
                         </td>
                         <td className="px-6 py-4">
                           <span className="text-sm font-medium text-slate-700">{customer.lastOrder}</span>
                         </td>
                         <td className="px-6 py-4">
                           <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border", 
                              customer.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-600 border-slate-200'
                           )}>
                             {customer.status}
                           </span>
                         </td>
                         <td className="px-6 py-4 text-right">
                           <button onClick={() => setActiveCustomer(customer)} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors shadow-sm inline-flex items-center gap-1.5 object-right">
                             <Eye size={14} /> Profile
                           </button>
                         </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
         </div>

         {/* Top Customers Panel */}
         <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
               <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2"><Star size={18} className="text-amber-500 fill-amber-500" /> Top Customers</h3>
               <div className="space-y-4">
                 {topCustomers.map((c, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50 transition-colors">
                       <div className="flex items-center gap-3">
                         <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm", c.color)}>
                            {c.logo}
                         </div>
                         <div>
                            <p className="text-sm font-bold text-slate-800">{c.name}</p>
                            <p className="text-[11px] font-semibold text-slate-500">{c.orders} lifetime orders</p>
                         </div>
                       </div>
                       <div className="text-right">
                         <p className="text-sm font-black text-slate-800">₹{c.spent.toLocaleString()}</p>
                       </div>
                    </div>
                 ))}
               </div>
            </div>
         </div>
      </div>

      {/* Customer Profile Modal */}
      {activeCustomer && (
         <div className="fixed inset-0 z-50 flex justify-end">
           <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setActiveCustomer(null)}></div>
           <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center font-bold text-blue-700 text-xl">
                    {activeCustomer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-xl">{activeCustomer.name}</h3>
                    <p className="text-sm text-slate-500 mt-1">Customer since Jan 2023</p>
                  </div>
               </div>
               <button onClick={() => setActiveCustomer(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors shrink-0">
                 <XCircle size={24} />
               </button>
             </div>
             
             <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
                    <p className="text-xs font-semibold text-slate-500 mb-1">Total Spent</p>
                    <p className="text-lg font-black text-slate-800">₹{activeCustomer.spent.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
                    <p className="text-xs font-semibold text-slate-500 mb-1">Total Orders</p>
                    <p className="text-lg font-black text-slate-800">{activeCustomer.orders}</p>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
                    <p className="text-xs font-semibold text-slate-500 mb-1">Avg. Order Value</p>
                    <p className="text-lg font-black text-slate-800">₹{Math.floor(activeCustomer.spent / activeCustomer.orders).toLocaleString()}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Basic Info */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2"><User size={16} className="text-blue-500"/> Contact Info</h4>
                    <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm space-y-4">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0"><Phone size={14} className="text-slate-500"/></div>
                         <div>
                            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Mobile</p>
                            <p className="text-sm font-bold text-slate-800">{activeCustomer.phone}</p>
                         </div>
                       </div>
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0"><Mail size={14} className="text-slate-500"/></div>
                         <div>
                            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Email</p>
                            <p className="text-sm font-bold text-slate-800">{activeCustomer.email}</p>
                         </div>
                       </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2"><MapPin size={16} className="text-emerald-500"/> Saved Address</h4>
                    <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm">
                       <p className="text-sm font-bold text-slate-800 mb-1">Home <span className="bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ml-2 border border-slate-200">Default</span></p>
                       <p className="text-sm text-slate-600 leading-relaxed font-medium">123, Main Road, Block B<br/>Anna Nagar<br/>Chennai, Tamil Nadu - 600040</p>
                    </div>
                  </div>
                </div>

                {/* Order History */}
                <div className="space-y-4">
                   <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2"><ShoppingBag size={16} className="text-purple-500"/> Order History</h4>
                   <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                          <thead className="bg-slate-50 border-b border-slate-100">
                             <tr>
                               <th className="font-semibold text-slate-600 px-4 py-3">Order Number</th>
                               <th className="font-semibold text-slate-600 px-4 py-3">Date</th>
                               <th className="font-semibold text-slate-600 px-4 py-3">Items</th>
                               <th className="font-semibold text-slate-600 px-4 py-3">Total</th>
                               <th className="font-semibold text-slate-600 px-4 py-3">Status</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                             {activeCustomerOrders.map((order, i) => (
                               <tr key={i} className="hover:bg-slate-50/50">
                                 <td className="px-4 py-3 font-bold text-slate-800">{order.id}</td>
                                 <td className="px-4 py-3 font-medium text-slate-600">{order.date}</td>
                                 <td className="px-4 py-3 font-medium text-slate-600">{order.items} Items</td>
                                 <td className="px-4 py-3 font-bold text-slate-800">₹{order.total.toLocaleString()}</td>
                                 <td className="px-4 py-3">
                                   <span className="px-2 py-1 rounded text-xs font-bold border bg-emerald-50 text-emerald-700 border-emerald-200">
                                     {order.status}
                                   </span>
                                 </td>
                               </tr>
                             ))}
                          </tbody>
                        </table>
                      </div>
                   </div>
                </div>

             </div>

             <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex gap-3 shrink-0">
               <button className="flex-1 py-3 px-4 bg-white border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-50 shadow-sm rounded-xl transition-all flex items-center justify-center gap-2">
                 <MessageSquare size={18} /> Contact Customer
               </button>
               <button className="flex-1 py-3 px-4 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all flex items-center justify-center gap-2">
                 <ShoppingBag size={18} /> View All Orders
               </button>
             </div>
           </div>
         </div>
      )}

    </div>
  );
}
