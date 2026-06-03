import React, { useState } from 'react';
import { Plus, Search, Filter, AlertTriangle, ArrowUpRight, ArrowDownRight, Package, Truck, CheckCircle2, XCircle, Eye, Printer, User, Clock, Check, RefreshCw, Mail, Phone, MapPin, CreditCard, X, ChevronRight, Download } from 'lucide-react';
import { cn } from '../../lib/utils';

export function WebsiteOrdersView() {
  const analytics = [
    { label: 'New Orders', value: '18', color: 'text-blue-600', bg: 'bg-blue-100', borderColor: 'border-blue-200' },
    { label: 'Confirmed', value: '12', color: 'text-indigo-600', bg: 'bg-indigo-100', borderColor: 'border-indigo-200' },
    { label: 'Packed', value: '32', color: 'text-amber-600', bg: 'bg-amber-100', borderColor: 'border-amber-200' },
    { label: 'Out For Delivery', value: '45', color: 'text-purple-600', bg: 'bg-purple-100', borderColor: 'border-purple-200' },
    { label: 'Delivered', value: '128', color: 'text-emerald-600', bg: 'bg-emerald-100', borderColor: 'border-emerald-200' },
  ];

  const mockOrders = [
    { 
      id: 'ORD-1458', 
      customer: 'Rahul Sharma', 
      email: 'rahul.s@example.com',
      phone: '+91 98765 43210', 
      address: 'Block A, 123 Main Street\nT Nagar, Chennai\nTamil Nadu - 600017',
      items: [
        { name: 'iPhone 15 Pro Max', sku: 'IP15PM-256-TI', qty: 1, price: 154900, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=100&h=100' },
        { name: 'Apple 20W USB-C Power Adapter', sku: 'APL-20W-ADPT', qty: 1, price: 1900, image: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&q=80&w=100&h=100' }
      ],
      subtotal: 156800,
      delivery: 0,
      discount: 2000,
      amount: 154800, 
      payMethod: 'Credit Card',
      payStatus: 'Paid', 
      orderStatus: 'New Order', 
      time: '10 mins ago', 
      date: 'Oct 24, 2023',
      timeline: [
        { status: 'New Order', time: 'Oct 24, 10:30 AM', completed: true },
        { status: 'Confirmed', time: null, completed: false },
        { status: 'Packed', time: null, completed: false },
        { status: 'Out For Delivery', time: null, completed: false },
        { status: 'Delivered', time: null, completed: false },
      ]
    },
    { 
      id: 'ORD-1457', 
      customer: 'Priya Patel', 
      email: 'priya.patel@example.com',
      phone: '+91 87654 32109', 
      address: 'Apt 4B, Sunrise Towers\nVelachery, Chennai\nTamil Nadu - 600042',
      items: [
        { name: 'Samsung Galaxy S24 Ultra', sku: 'SAM-S24U-512-TI', qty: 1, price: 129999, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=100&h=100' }
      ],
      subtotal: 129999,
      delivery: 150,
      discount: 0,
      amount: 130149,
      payMethod: 'UPI',
      payStatus: 'Paid', 
      orderStatus: 'Confirmed', 
      time: '1 hour ago', 
      date: 'Oct 24, 2023',
      timeline: [
        { status: 'New Order', time: 'Oct 24, 09:15 AM', completed: true },
        { status: 'Confirmed', time: 'Oct 24, 09:45 AM', completed: true },
        { status: 'Packed', time: null, completed: false },
        { status: 'Out For Delivery', time: null, completed: false },
        { status: 'Delivered', time: null, completed: false },
      ]
    },
    { 
      id: 'ORD-1456', 
      customer: 'Arun Kumar', 
      email: 'arun.k@example.com',
      phone: '+91 76543 21098', 
      address: 'Villa 12, Green Park\nAdyar, Chennai\nTamil Nadu - 600020',
      items: [
        { name: 'AirPods Pro (2nd Gen)', sku: 'APL-APP2', qty: 1, price: 24900, image: 'https://images.unsplash.com/photo-1606220838315-056192d5e92b?auto=format&fit=crop&q=80&w=100&h=100' }
      ],
      subtotal: 24900,
      delivery: 0,
      discount: 500,
      amount: 24400,
      payMethod: 'Net Banking',
      payStatus: 'Paid', 
      orderStatus: 'Packed', 
      time: '3 hours ago', 
      date: 'Oct 24, 2023',
      timeline: [
        { status: 'New Order', time: 'Oct 24, 07:00 AM', completed: true },
        { status: 'Confirmed', time: 'Oct 24, 07:15 AM', completed: true },
        { status: 'Packed', time: 'Oct 24, 10:00 AM', completed: true },
        { status: 'Out For Delivery', time: null, completed: false },
        { status: 'Delivered', time: null, completed: false },
      ]
    },
    { 
      id: 'ORD-1455', 
      customer: 'Deepa Lakshmi', 
      email: 'deepa.lakshmi@example.com',
      phone: '+91 65432 10987', 
      address: 'Plot 45, Industrial Estate\nGuindy, Chennai\nTamil Nadu - 600032',
      items: [
        { name: 'OnePlus 12', sku: 'OP-12-256', qty: 1, price: 64999, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=100&h=100' }
      ],
      subtotal: 64999,
      delivery: 0,
      discount: 0,
      amount: 64999,
      payMethod: 'Credit Card',
      payStatus: 'Paid', 
      orderStatus: 'Out For Delivery', 
      time: '5 hours ago', 
      date: 'Oct 24, 2023',
      timeline: [
        { status: 'New Order', time: 'Oct 23, 08:00 PM', completed: true },
        { status: 'Confirmed', time: 'Oct 23, 08:30 PM', completed: true },
        { status: 'Packed', time: 'Oct 24, 06:00 AM', completed: true },
        { status: 'Out For Delivery', time: 'Oct 24, 08:00 AM', completed: true },
        { status: 'Delivered', time: null, completed: false },
      ]
    },
    { 
      id: 'ORD-1454', 
      customer: 'Karthik Raja', 
      email: 'karthik.r@example.com',
      phone: '+91 54321 09876', 
      address: '15, First Cross Street\nMylapore, Chennai\nTamil Nadu - 600004',
      items: [
        { name: 'Spigen Tough Armor Case - iPhone 15', sku: 'SPG-TA-IP15', qty: 1, price: 1500, image: 'https://images.unsplash.com/photo-1596740672054-c9c0ae5fc0ff?auto=format&fit=crop&q=80&w=100&h=100' }
      ],
      subtotal: 1500,
      delivery: 100,
      discount: 0,
      amount: 1600,
      payMethod: 'Cash on Delivery',
      payStatus: 'Pending', 
      orderStatus: 'Cancelled', 
      time: '1 day ago', 
      date: 'Oct 23, 2023',
      timeline: [
        { status: 'New Order', time: 'Oct 23, 10:00 AM', completed: true },
        { status: 'Cancelled', time: 'Oct 23, 11:30 AM', completed: true },
      ]
    },
    { 
      id: 'ORD-1453', 
      customer: 'Meera Reddy', 
      email: 'meera.reddy@example.com',
      phone: '+91 98765 12345', 
      address: '18/2, North Boag Road\nT Nagar, Chennai\nTamil Nadu - 600017',
      items: [
        { name: 'Apple Watch Series 9', sku: 'APL-AW9-45', qty: 1, price: 44900, image: 'https://images.unsplash.com/photo-1434493789847-2f02b5212fb9?auto=format&fit=crop&q=80&w=100&h=100' }
      ],
      subtotal: 44900,
      delivery: 0,
      discount: 0,
      amount: 44900,
      payMethod: 'Credit Card EMI',
      payStatus: 'Paid', 
      orderStatus: 'Delivered', 
      time: '2 days ago', 
      date: 'Oct 22, 2023',
      timeline: [
        { status: 'New Order', time: 'Oct 21, 09:00 AM', completed: true },
        { status: 'Confirmed', time: 'Oct 21, 09:30 AM', completed: true },
        { status: 'Packed', time: 'Oct 21, 02:00 PM', completed: true },
        { status: 'Out For Delivery', time: 'Oct 22, 08:30 AM', completed: true },
        { status: 'Delivered', time: 'Oct 22, 01:15 PM', completed: true },
      ]
    },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'New Order': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Confirmed': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Packed': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Out For Delivery': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Delivered': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Cancelled': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Returned': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'Refunded': return 'bg-slate-100 text-slate-700 border-slate-300';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const [activeOrder, setActiveOrder] = useState<any>(null);

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Website Orders</h2>
          <p className="text-sm text-slate-500 mt-1">Manage online ecommerce orders and fulfillment</p>
        </div>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
         {analytics.map((item, idx) => (
           <div key={idx} className={cn("bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden relative group", `hover:border-${item.color.split('-')[1]}-200 transition-colors`)}>
              <div className={cn("absolute inset-0 opacity-10 bg-gradient-to-br from-transparent to-current", item.color)}></div>
              <p className="text-sm font-semibold text-slate-500 mb-2 relative z-10">{item.label}</p>
              <h4 className={cn("text-3xl font-black relative z-10", item.color)}>{item.value}</h4>
           </div>
         ))}
      </div>

       {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm">
        <div className="relative w-full sm:w-96">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search order number, customer, phone..."
            className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
          />
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select className="w-full sm:w-40 h-11 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none font-medium text-slate-700">
              <option>All Status</option>
              <option>New Order</option>
              <option>Confirmed</option>
              <option>Packed</option>
              <option>Out For Delivery</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="font-semibold text-slate-600 px-6 py-4">Order ID & Date</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Customer Info</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Items & Amount</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Payment</th>
                <th className="font-semibold text-slate-600 px-6 py-4">Status</th>
                <th className="font-semibold text-slate-600 px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockOrders.map((order, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                   <td className="px-6 py-4">
                     <p className="font-bold text-slate-800 text-[13px]">{order.id}</p>
                     <p className="text-xs text-slate-500 mt-0.5">{order.date} • {order.time}</p>
                   </td>
                   <td className="px-6 py-4">
                     <p className="font-bold text-slate-800 text-[13px]">{order.customer}</p>
                     <p className="text-xs text-slate-500 mt-0.5">{order.phone}</p>
                   </td>
                   <td className="px-6 py-4">
                     <p className="font-bold text-slate-800 text-[13px]">₹{order.amount.toLocaleString()}</p>
                     <p className="text-xs text-slate-500 mt-0.5">{order.items.reduce((acc, i) => acc + i.qty, 0)} Items</p>
                   </td>
                   <td className="px-6 py-4">
                     <span className={cn("px-2 py-1 rounded text-xs font-bold border", 
                        order.payStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        order.payStatus === 'Failed' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                        'bg-amber-50 text-amber-700 border-amber-200'
                     )}>
                       {order.payStatus}
                     </span>
                   </td>
                   <td className="px-6 py-4">
                     <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border", getStatusColor(order.orderStatus))}>
                       {order.orderStatus}
                     </span>
                   </td>
                   <td className="px-6 py-4 text-right">
                     <button onClick={() => setActiveOrder(order)} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors shadow-sm inline-flex items-center gap-1.5 object-right">
                       <Eye size={14} /> View
                     </button>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {activeOrder && (
         <div className="fixed inset-0 z-50 flex justify-end">
           <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setActiveOrder(null)}></div>
           <div className="relative w-full max-w-3xl bg-slate-50 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
             
             {/* Header */}
             <div className="p-5 border-b border-slate-200 bg-white shadow-sm flex justify-between items-center z-10 shrink-0">
               <div>
                  <div className="flex items-center gap-3">
                     <h3 className="font-black text-slate-800 text-xl">{activeOrder.id}</h3>
                     <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border", getStatusColor(activeOrder.orderStatus))}>
                       {activeOrder.orderStatus}
                     </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1 font-medium">{activeOrder.date} at {activeOrder.time}</p>
               </div>
               <div className="flex items-center gap-2">
                 <button className="p-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors tooltip-trigger shadow-sm" title="Print Invoice">
                   <Printer size={18} />
                 </button>
                 <button onClick={() => setActiveOrder(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors shrink-0">
                   <X size={24} />
                 </button>
               </div>
             </div>
             
             {/* Content */}
             <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                
                {/* Timeline Visual */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                   <h4 className="text-sm font-bold text-slate-800 mb-6 flex items-center gap-2"><Clock size={16} className="text-blue-500" /> Order Tracking</h4>
                   
                   {activeOrder.orderStatus === 'Cancelled' ? (
                      <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 flex items-center gap-3 font-semibold">
                         <XCircle size={20} /> Order Cancelled
                      </div>
                   ) : (
                   <div className="relative">
                      <div className="absolute top-4 left-0 w-full h-1 bg-slate-100 rounded-full">
                         <div className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full transition-all" style={{ width: 
                           activeOrder.orderStatus === 'Delivered' ? '100%' :
                           activeOrder.orderStatus === 'Out For Delivery' ? '75%' :
                           activeOrder.orderStatus === 'Packed' ? '50%' :
                           activeOrder.orderStatus === 'Confirmed' ? '25%' : '0%'
                         }}></div>
                      </div>
                      <div className="flex justify-between relative z-10 w-full">
                         {activeOrder.timeline.map((step: any, i: number) => (
                           <div key={i} className="flex flex-col items-center w-24">
                              <div className={cn("w-9 h-9 rounded-full flex items-center justify-center border-4 border-white mb-2 shadow-sm transition-colors", 
                                step.completed ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-400"
                              )}>
                                {step.completed ? <Check size={16} strokeWidth={3} /> : <div className="w-2.5 h-2.5 rounded-full bg-white"></div>}
                              </div>
                              <span className={cn("text-[11px] font-bold text-center leading-tight", step.completed ? "text-slate-800" : "text-slate-400")}>{step.status}</span>
                              {step.time && <span className="text-[10px] text-slate-500 text-center font-medium mt-1 w-20 leading-tight">{step.time}</span>}
                           </div>
                         ))}
                      </div>
                   </div>
                   )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {/* Col 1 & 2: Products and Info */}
                   <div className="md:col-span-2 space-y-6">
                      
                      {/* Products */}
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                         <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                           <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2"><Package size={16} className="text-indigo-500" /> Products Ordered</h4>
                         </div>
                         <div className="divide-y divide-slate-100">
                           {activeOrder.items.map((item: any, i: number) => (
                             <div key={i} className="p-4 flex items-center gap-4 hover:bg-slate-50/50 transition-colors">
                                <div className="w-16 h-16 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                                   <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                                </div>
                                <div className="flex-1">
                                   <p className="font-bold text-slate-800 text-sm line-clamp-1">{item.name}</p>
                                   <p className="text-xs text-slate-500 mt-0.5 font-medium">SKU: {item.sku}</p>
                                </div>
                                <div className="text-right">
                                   <p className="font-bold text-slate-800 text-sm">₹{item.price.toLocaleString()}</p>
                                   <p className="text-xs text-slate-500 mt-0.5 font-medium">Qty: {item.qty}</p>
                                </div>
                             </div>
                           ))}
                         </div>
                      </div>

                      {/* Order Information */}
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                         <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2"><CreditCard size={16} className="text-emerald-500" /> Order Information</h4>
                         </div>
                         <div className="p-5 grid grid-cols-2 gap-6">
                            <div>
                               <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Payment Method</p>
                               <p className="text-sm font-bold text-slate-800">{activeOrder.payMethod}</p>
                            </div>
                            <div>
                               <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Payment Status</p>
                               <span className={cn("px-2.5 py-1 rounded text-[11px] font-bold border inline-block mt-1", 
                                  activeOrder.payStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                  activeOrder.payStatus === 'Failed' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                                  'bg-amber-50 text-amber-700 border-amber-200'
                               )}>
                                 {activeOrder.payStatus}
                               </span>
                            </div>
                         </div>
                      </div>

                   </div>

                   {/* Col 3: Customer, Address, Summary */}
                   <div className="space-y-6">
                      
                      {/* Customer Info */}
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                         <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2"><User size={16} className="text-blue-500" /> Customer</h4>
                            <button className="text-blue-600 hover:text-blue-700 text-xs font-bold">Profile</button>
                         </div>
                         <div className="p-5 space-y-4">
                            <p className="text-sm font-bold text-slate-800">{activeOrder.customer}</p>
                            <div className="space-y-2">
                               <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                                 <Mail size={14} className="text-slate-400" /> {activeOrder.email}
                               </div>
                               <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                                 <Phone size={14} className="text-slate-400" /> {activeOrder.phone}
                               </div>
                            </div>
                         </div>
                      </div>

                      {/* Delivery Address */}
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                         <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2"><Truck size={16} className="text-orange-500" /> Delivery Address</h4>
                         </div>
                         <div className="p-5">
                            <p className="text-sm text-slate-600 font-medium whitespace-pre-line leading-relaxed">
                              {activeOrder.address}
                            </p>
                         </div>
                      </div>

                      {/* Summary */}
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                         <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                            <h4 className="text-sm font-bold text-slate-800">Order Summary</h4>
                         </div>
                         <div className="p-5 space-y-3">
                            <div className="flex justify-between text-sm">
                               <span className="text-slate-500">Subtotal</span>
                               <span className="font-semibold text-slate-800">₹{activeOrder.subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                               <span className="text-slate-500">Delivery Charge</span>
                               <span className="font-semibold text-slate-800">{activeOrder.delivery === 0 ? <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Free</span> : `₹${activeOrder.delivery.toLocaleString()}`}</span>
                            </div>
                            {activeOrder.discount > 0 && (
                            <div className="flex justify-between text-sm">
                               <span className="text-slate-500">Discount</span>
                               <span className="font-semibold text-rose-600">-₹{activeOrder.discount.toLocaleString()}</span>
                            </div>
                            )}
                            <div className="flex justify-between text-base font-black pt-3 border-t border-slate-100 border-dashed">
                               <span className="text-slate-800">Total</span>
                               <span className="text-blue-700">₹{activeOrder.amount.toLocaleString()}</span>
                            </div>
                         </div>
                      </div>

                   </div>
                </div>

             </div>

             {/* Action Bar */}
             <div className="p-5 border-t border-slate-200 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] grid grid-cols-2 lg:grid-cols-4 gap-3 shrink-0">
               {activeOrder.orderStatus === 'New Order' && (
                  <button className="lg:col-span-4 py-3 px-4 bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 rounded-xl transition-all">
                    Confirm Order
                  </button>
               )}
               {activeOrder.orderStatus === 'Confirmed' && (
                  <button className="lg:col-span-4 py-3 px-4 bg-amber-500 text-white text-sm font-bold hover:bg-amber-600 shadow-sm shadow-amber-500/20 rounded-xl transition-all">
                    Mark Packed
                  </button>
               )}
               {activeOrder.orderStatus === 'Packed' && (
                  <button className="lg:col-span-4 py-3 px-4 bg-purple-600 text-white text-sm font-bold hover:bg-purple-700 shadow-sm shadow-purple-500/20 rounded-xl transition-all">
                    Dispatch Item (Out For Delivery)
                  </button>
               )}
               {activeOrder.orderStatus === 'Out For Delivery' && (
                  <button className="lg:col-span-4 py-3 px-4 bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 shadow-sm shadow-emerald-500/20 rounded-xl transition-all">
                    Mark Delivered
                  </button>
               )}

               {['New Order', 'Confirmed'].includes(activeOrder.orderStatus) && (
                 <button className="lg:col-span-4 py-3 px-4 bg-white border border-slate-200 text-rose-600 text-sm font-bold hover:bg-rose-50 shadow-sm rounded-xl transition-all text-center mt-2">
                   Cancel Order
                 </button>
               )}
             </div>
           </div>
         </div>
      )}

    </div>
  );
}

