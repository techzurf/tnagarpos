import React, { useState } from 'react';
import { 
  TrendingUp, 
  CreditCard, 
  Box, 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronRight,
  Plus, Store, ArrowRightLeft, Receipt, Wallet, Users, ShoppingCart, QrCode,
  Zap, Search, ChevronDown, Bell, Package, Info, Clock, AlertTriangle, ArrowRight,
  MapPin, CheckCircle2, User, Truck
} from 'lucide-react';
import { products } from '../data';
import { cn } from '../lib/utils';

interface DashboardViewProps {
  onNavigate?: (path: string) => void;
}

export function DashboardView({ onNavigate }: DashboardViewProps) {
  const [showMoreActions, setShowMoreActions] = useState(false);

  const primaryActions = [
    { label: 'Add Product', icon: Plus, path: 'products', color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20' },
    { label: 'Add Branch', icon: Store, path: 'stores', color: 'from-violet-500 to-purple-600', shadow: 'shadow-purple-500/20' },
    { label: 'Stock Transfer', icon: ArrowRightLeft, path: 'transfers', color: 'from-cyan-500 to-blue-600', shadow: 'shadow-cyan-500/20' },
    { label: 'New Purchase', icon: Receipt, path: 'purchase-bills', color: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-500/20' },
    { label: 'Record Expense', icon: Wallet, path: 'expenses', color: 'from-rose-500 to-pink-600', shadow: 'shadow-pink-500/20' },
    { label: 'Add Customer', icon: Users, path: 'customers', color: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/20' },
    { label: 'New POS Billing', icon: ShoppingCart, path: 'pos', color: 'from-slate-700 to-slate-900', shadow: 'shadow-slate-500/20' },
    { label: 'Generate QR', icon: QrCode, path: 'qr-generator', color: 'from-slate-400 to-slate-600', shadow: 'shadow-slate-500/20' },
  ];

  const todayStats = [
    { label: "Today's Sales", value: '₹1,24,500', trend: '+4.2%', isUp: true, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: "Today's Purchases", value: '₹45,200', trend: '-2.1%', isUp: false, icon: ShoppingCart, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: "Today's Expenses", value: '₹12,400', trend: '+1.5%', isUp: false, icon: Wallet, color: 'text-rose-600', bg: 'bg-rose-100' },
    { label: "Today's Profit", value: '₹34,800', trend: '+8.4%', isUp: true, icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: "Bills Generated", value: '42', trend: '+12%', isUp: true, icon: Receipt, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: "Customers Served", value: '56', trend: '+5%', isUp: true, icon: Users, color: 'text-cyan-600', bg: 'bg-cyan-100' },
  ];

  const moreActions = [
    { label: 'Stock Adjustment', path: 'stock-adjustments' },
    { label: 'Warehouse Management', path: 'warehouses' },
    { label: 'Reports & Analytics', path: 'reports-analytics' },
    { label: 'GST Reports', path: 'gst-reports' },
    { label: 'Purchase Returns', path: 'purchase-returns' },
  ];

  const branchPerformance = [
    { name: 'T Nagar (HQ)', sales: '₹84,500', target: '85%', color: 'bg-blue-500', trend: '+12%' },
    { name: 'Saidapet', sales: '₹28,400', target: '65%', color: 'bg-emerald-500', trend: '+4%' },
    { name: 'Mettupalayam', sales: '₹11,600', target: '45%', color: 'bg-amber-500', trend: '-2%' },
  ];

  const inventoryAlerts = [
    { label: 'Low Stock Items', value: 12, type: 'warning' },
    { label: 'Out of Stock Items', value: 3, type: 'danger' },
    { label: 'Pending Transfers', value: 2, type: 'info' },
    { label: 'Pending POs', value: 4, type: 'info' },
  ];

  const recentActivity = [
    { title: 'New POS Billing', desc: 'INV-2023-084 created', time: '10 mins ago', icon: Receipt, color: 'text-blue-500' },
    { title: 'Stock Transfer Created', desc: 'T Nagar -> Saidapet', time: '1 hour ago', icon: ArrowRightLeft, color: 'text-purple-500' },
    { title: 'New Purchase Entered', desc: 'From Samsung Electronics', time: '2 hours ago', icon: Package, color: 'text-emerald-500' },
    { title: 'Product Added', desc: 'iPhone 15 Pro Max', time: '3 hours ago', icon: Plus, color: 'text-amber-500' },
    { title: 'Expense Recorded', desc: 'Office Supplies', time: '5 hours ago', icon: Wallet, color: 'text-rose-500' },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full">
      {/* Header, Search & Shortcuts */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Dashboard Overview</h2>
          <p className="text-sm text-slate-500 mt-1">Welcome back. Executive summary and operations for today.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Quick Search */}
          <div className="relative w-full sm:w-72">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search products, bills, IMEI..."
              className="w-full h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium shadow-sm"
            />
          </div>

          {/* More Actions Dropdown */}
          <div className="relative w-full sm:w-auto">
            <button 
               onClick={() => setShowMoreActions(!showMoreActions)}
               className="w-full sm:w-auto h-11 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm flex items-center justify-between sm:justify-center gap-2"
            >
              More Actions <ChevronDown size={16} className={cn("transition-transform duration-200", showMoreActions && "rotate-180")} />
            </button>
            
            {showMoreActions && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowMoreActions(false)}></div>
                <div className="absolute right-0 top-full mt-2 w-full sm:w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 pb-2 mb-2 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">Management</div>
                  {moreActions.map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setShowMoreActions(false);
                        onNavigate?.(action.path);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Primary Quick Actions Panel */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-32 bg-blue-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Zap className="text-white" size={18} fill="currentColor" />
          </div>
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">Quick Actions</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {primaryActions.map((action, i) => (
             <button 
               key={i}
               onClick={() => onNavigate?.(action.path)}
               className="flex flex-col items-center justify-center p-4 bg-slate-50/50 border border-slate-100 rounded-xl hover:bg-white hover:shadow-lg hover:border-blue-200 hover:-translate-y-1 transition-all duration-300 group"
             >
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-3 bg-gradient-to-br transition-all duration-300 group-hover:shadow-lg shadow-sm text-white", action.color, action.shadow)}>
                  <action.icon size={22} />
                </div>
                <span className="text-xs font-bold text-slate-700 text-center leading-tight group-hover:text-blue-700">{action.label}</span>
             </button>
          ))}
        </div>
      </div>

      {/* Today's Business Overview */}
      <div className="mb-2">
        <h3 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2 mb-4">
          <Activity size={20} className="text-blue-600" />
          Today's Business Overview
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {todayStats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-3">
                <div className={cn("p-2.5 rounded-xl transition-transform group-hover:scale-110", stat.bg)}>
                  <stat.icon className={stat.color} size={20} />
                </div>
                <div className={cn("flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md", stat.isUp ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50")}>
                  {stat.isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {stat.trend}
                </div>
              </div>
              <p className="text-xs font-semibold text-slate-500 mb-1">{stat.label}</p>
              <h4 className="text-xl font-bold text-slate-800 tracking-tight">{stat.value}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* Ecommerce & Online Operations */}
      <div className="mb-2 pt-4">
        <h3 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2 mb-4">
          <Store size={20} className="text-indigo-600" />
          Ecommerce Operations
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
           <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
             <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
               <p className="text-xs font-semibold text-slate-500 mb-2">Website Orders Today</p>
               <h4 className="text-2xl font-black text-slate-800">18 <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md ml-1">+3</span></h4>
             </div>
             <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
               <p className="text-xs font-semibold text-slate-500 mb-2">Online Revenue</p>
               <h4 className="text-2xl font-black text-slate-800">₹45,200</h4>
             </div>
             <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
               <p className="text-xs font-semibold text-slate-500 mb-2">Pending Deliveries</p>
               <h4 className="text-2xl font-black text-slate-800">45</h4>
             </div>
             <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
               <p className="text-xs font-semibold text-slate-500 mb-2">New Website Customers</p>
               <h4 className="text-2xl font-black text-slate-800">12 <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md ml-1">+2%</span></h4>
             </div>

             {/* Recent Website Orders Widget */}
             <div className="col-span-2 md:col-span-4 bg-white rounded-2xl p-0 border border-slate-200/60 shadow-sm overflow-hidden mt-2">
                <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                   <h4 className="font-bold text-slate-800 text-sm">Recent Website Orders</h4>
                   <button className="text-xs font-bold text-blue-600 hover:text-blue-700">View All</button>
                </div>
                <div className="p-0">
                   <div className="divide-y divide-slate-100">
                     {[
                       { id: 'ORD-1458', customer: 'Rahul Sharma', amount: '₹84,500', status: 'New Order', time: '10 min ago' },
                       { id: 'ORD-1457', customer: 'Priya Patel', amount: '₹1,29,999', status: 'Confirmed', time: '1 hr ago' },
                       { id: 'ORD-1456', customer: 'Arun Kumar', amount: '₹4,500', status: 'Packed', time: '3 hr ago' }
                     ].map(order => (
                       <div key={order.id} className="flex justify-between items-center p-4 hover:bg-slate-50/50 transition-colors">
                         <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold shrink-0">
                             {order.customer.charAt(0)}
                           </div>
                           <div>
                             <p className="font-bold text-slate-800 text-sm">{order.customer}</p>
                             <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500">
                               <span className="font-mono text-slate-600">{order.id}</span>
                               <span>•</span>
                               <span>{order.time}</span>
                             </div>
                           </div>
                         </div>
                         <div className="text-right">
                            <p className="font-bold text-slate-800 text-sm">{order.amount}</p>
                            <span className={cn("inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold border", 
                              order.status === 'New Order' ? "bg-blue-50 text-blue-700 border-blue-200" :
                              order.status === 'Confirmed' ? "bg-indigo-50 text-indigo-700 border-indigo-200" :
                              "bg-amber-50 text-amber-700 border-amber-200"
                            )}>
                              {order.status}
                            </span>
                         </div>
                       </div>
                     ))}
                   </div>
                </div>
             </div>
           </div>

           {/* Sync Information Card - Flow Infographic */}
           <div className="lg:col-span-1 bg-gradient-to-b from-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden flex flex-col h-full border border-indigo-800/50">
             <div className="absolute top-0 right-0 p-32 bg-blue-500/10 rounded-full blur-3xl -z-10 pointer-events-none w-full h-full"></div>
             
             <div className="flex items-center gap-2 mb-6">
               <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm"><ArrowRightLeft size={16} className="text-blue-300"/></div>
               <h4 className="font-bold text-white text-sm">Automated Workflow</h4>
             </div>
             
             <div className="space-y-4 flex-1">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center shrink-0 border border-white/5"><User size={14} className="text-blue-300"/></div>
                  <p className="text-xs font-semibold text-slate-300">1. Customer Places Order</p>
               </div>
               <div className="ml-4 w-px h-5 bg-gradient-to-b from-white/20 to-transparent"></div>
               
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-indigo-500/20 flex items-center justify-center shrink-0 border border-indigo-500/30"><ShoppingCart size={14} className="text-indigo-300"/></div>
                  <p className="text-xs font-semibold text-slate-300">2. Website Order Created</p>
               </div>
               <div className="ml-4 w-px h-5 bg-gradient-to-b from-white/20 to-transparent"></div>
               
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30"><ArrowRightLeft size={14} className="text-emerald-300"/></div>
                  <p className="text-xs font-semibold text-emerald-100">3. Order Appears in ERP</p>
               </div>
               <div className="ml-4 w-px h-5 bg-gradient-to-b from-white/20 to-transparent"></div>
               
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center shrink-0 border border-white/5"><CheckCircle2 size={14} className="text-blue-300"/></div>
                  <p className="text-xs font-semibold text-slate-300">4. Staff Processes Order</p>
               </div>
               <div className="ml-4 w-px h-5 bg-gradient-to-b from-white/20 to-transparent"></div>
               
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center shrink-0 border border-white/5"><Package size={14} className="text-blue-300"/></div>
                  <p className="text-xs font-semibold text-slate-300">5. Inventory Reduced</p>
               </div>
               <div className="ml-4 w-px h-5 bg-gradient-to-b from-white/20 to-transparent"></div>
               
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center shrink-0 border border-white/5"><Truck size={14} className="text-blue-300"/></div>
                  <p className="text-xs font-semibold text-slate-300">6. Order Delivered</p>
               </div>
             </div>

             <div className="mt-6 pt-4 border-t border-white/10">
               <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Integration Active
               </p>
             </div>
           </div>
        </div>
      </div>

      {/* Main Grid Data */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - 2/3 width */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Branch Performance */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800 tracking-tight flex items-center gap-2">
                 <MapPin size={18} className="text-purple-600" /> Branch Performance
              </h3>
              <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">View All Branches <ArrowRight size={16} /></button>
            </div>
            
            <div className="space-y-5">
              {branchPerformance.map((branch, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                   <div className="w-48">
                     <h4 className="text-sm font-bold text-slate-800">{branch.name}</h4>
                     <p className="text-xs text-slate-500 font-medium mt-0.5">Today's Sales</p>
                   </div>
                   
                   <div className="flex-1 w-full max-w-sm">
                     <div className="flex justify-between mb-1">
                       <span className="text-xs font-semibold text-slate-600">Daily Target progress</span>
                       <span className="text-xs font-bold text-slate-800">{branch.target}</span>
                     </div>
                     <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                       <div className={cn("h-full rounded-full", branch.color)} style={{ width: branch.target }}></div>
                     </div>
                   </div>

                   <div className="w-24 text-right">
                     <h4 className="text-sm font-bold text-slate-800">{branch.sales}</h4>
                     <span className={cn("text-[11px] font-bold mt-0.5", branch.trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600')}>
                       {branch.trend} vs yday
                     </span>
                   </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Selling Products */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800 tracking-tight flex items-center gap-2">
                 <TrendingUp size={18} className="text-emerald-600" /> Top Selling Products Today
              </h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="font-semibold text-slate-600 px-4 py-3 rounded-tl-lg">Product</th>
                    <th className="font-semibold text-slate-600 px-4 py-3 text-center">Qty Sold</th>
                    <th className="font-semibold text-slate-600 px-4 py-3 text-right">Revenue</th>
                    <th className="font-semibold text-slate-600 px-4 py-3 text-center rounded-tr-lg">Stock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.slice(0, 5).map((product, idx) => (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0 hidden sm:block">
                             <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                           </div>
                           <div>
                             <p className="font-bold text-slate-800 line-clamp-1">{product.name}</p>
                             <p className="text-xs text-slate-500 mt-0.5">{product.sku}</p>
                           </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="font-bold text-slate-700">{15 - idx * 2}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="font-bold text-slate-800">₹{((15 - idx * 2) * product.price).toLocaleString()}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={cn(
                          "px-2.5 py-1 rounded-md text-[11px] font-bold",
                          product.stock > 10 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                        )}>
                          {product.stock}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-6">
          
          {/* Inventory Alerts */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
            <h3 className="font-bold text-slate-800 tracking-tight flex items-center gap-2 mb-4">
              <AlertTriangle size={18} className="text-amber-500" /> Inventory Alerts
            </h3>
            <div className="space-y-3">
              {inventoryAlerts.map((alert, idx) => (
                <div key={idx} className={cn(
                  "flex items-center justify-between p-3.5 rounded-xl border transition-colors cursor-pointer",
                  alert.type === 'danger' ? "bg-rose-50 border-rose-100 hover:bg-rose-100/50" :
                  alert.type === 'warning' ? "bg-amber-50 border-amber-100 hover:bg-amber-100/50" :
                  "bg-blue-50 border-blue-100 hover:bg-blue-100/50"
                )}>
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                      alert.type === 'danger' ? "bg-rose-200/50 text-rose-600" :
                      alert.type === 'warning' ? "bg-amber-200/50 text-amber-600" :
                      "bg-blue-200/50 text-blue-600"
                    )}>
                      {alert.type === 'danger' ? <Info size={16} /> : alert.type === 'warning' ? <AlertTriangle size={16} /> : <Box size={16} />}
                    </div>
                    <span className={cn(
                      "text-sm font-bold",
                      alert.type === 'danger' ? "text-rose-800" :
                      alert.type === 'warning' ? "text-amber-800" :
                      "text-blue-800"
                    )}>{alert.label}</span>
                  </div>
                  <span className={cn(
                    "text-sm font-black",
                    alert.type === 'danger' ? "text-rose-600" :
                    alert.type === 'warning' ? "text-amber-600" :
                    "text-blue-600"
                  )}>{alert.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity Timeline */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-center mb-6 relative z-10">
              <h3 className="font-bold text-slate-800 tracking-tight flex items-center gap-2">
                <Clock size={18} className="text-slate-500" /> Recent Activity
              </h3>
            </div>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent z-10">
               {recentActivity.map((activity, idx) => (
                 <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-50 box-shadow text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                       <activity.icon size={16} className={activity.color} />
                    </div>
                    
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-slate-200 transition-all">
                       <div className="flex items-center justify-between mb-1">
                         <h4 className="font-bold text-slate-800 text-sm">{activity.title}</h4>
                       </div>
                       <p className="text-xs text-slate-500 font-medium mb-2">{activity.desc}</p>
                       <time className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{activity.time}</time>
                    </div>
                 </div>
               ))}
               
               <button className="w-full py-3 mt-4 text-sm font-bold text-blue-600 bg-blue-50/50 hover:bg-blue-100/50 rounded-xl transition-colors relative z-10">
                 View Activity Log
               </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

