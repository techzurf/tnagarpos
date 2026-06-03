import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { Download, Filter, TrendingUp, ShoppingBag, CreditCard, Users, Store } from 'lucide-react';
import { stores } from '../../data';

const monthlySalesData = [
  { name: 'Jan', sales: 420000, profit: 84000 },
  { name: 'Feb', sales: 380000, profit: 76000 },
  { name: 'Mar', sales: 510000, profit: 102000 },
  { name: 'Apr', sales: 480000, profit: 96000 },
  { name: 'May', sales: 620000, profit: 124000 },
  { name: 'Jun', sales: 580000, profit: 116000 },
];

const categoryData = [
  { name: 'Smartphones', value: 65 },
  { name: 'Accessories', value: 20 },
  { name: 'Wearables', value: 10 },
  { name: 'Audio', value: 5 },
];

export function SalesReportsView() {
  const [selectedBranch, setSelectedBranch] = useState('All Branches');

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full p-4 md:p-6 lg:p-8 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Sales Reports</h2>
          <p className="text-sm text-slate-500 mt-1">Comprehensive overview of sales performance across branches.</p>
        </div>
        <div className="flex gap-3">
          <select 
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="px-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-600 focus:outline-none shadow-sm"
          >
            <option>All Branches</option>
            {stores.map(s => <option key={s.id}>{s.name}</option>)}
          </select>
          <button className="px-4 py-2 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Filter size={16} />
            Filter
          </button>
          <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Total Sales (YTD)', value: '₹29,90,000', icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+14% from last year' },
          { title: 'Average Order Value', value: '₹14,500', icon: CreditCard, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+5% from last month' },
          { title: 'Total Invoices', value: '2,481', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50', trend: '+120 this month' },
          { title: 'Walk-in Customers', value: '3,105', icon: Users, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Steady' },
        ].map((kpi, i) => (
          <div key={i} className="glass rounded-2xl p-6 border border-slate-200/60 shadow-sm bg-white hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-slate-50 to-slate-100 rounded-full blur-2xl opacity-50 group-hover:bg-blue-50/50 transition-colors"></div>
            <div className="flex justify-between items-start relative z-10">
              <div>
                <p className="text-sm font-semibold text-slate-500">{kpi.title}</p>
                <h3 className="text-2xl font-bold text-slate-800 mt-2">{kpi.value}</h3>
              </div>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${kpi.bg}`}>
                <kpi.icon size={24} className={kpi.color} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 relative z-10">
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">{kpi.trend.split(' ')[0]}</span>
              <span className="text-xs text-slate-400 font-medium">{kpi.trend.split(' ').slice(1).join(' ')}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass rounded-2xl border border-slate-200/60 p-6 bg-white shadow-sm flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800">Sales Trend</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 px-2 py-1 focus:outline-none">
              <option>This Year</option>
              <option>Last 6 Months</option>
            </select>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySalesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(val) => `₹${val/1000}k`} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Sales']}
                />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="glass rounded-2xl border border-slate-200/60 p-6 bg-white shadow-sm flex flex-col h-[400px]">
           <h3 className="font-bold text-slate-800 mb-6">Sales by Category</h3>
           <div className="flex-1 flex flex-col justify-center gap-4">
              {categoryData.map((cat, i) => (
                 <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                       <span className="text-slate-700">{cat.name}</span>
                       <span className="text-slate-900">{cat.value}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                       <div 
                         className={`h-full rounded-full ${i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-indigo-500' : i === 2 ? 'bg-purple-500' : 'bg-slate-400'}`} 
                         style={{ width: `${cat.value}%` }}
                       ></div>
                    </div>
                 </div>
              ))}
           </div>
           <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-sm">
              <span className="text-slate-500">Top Category: <strong className="text-slate-800">Smartphones</strong></span>
              <a href="#" className="text-blue-600 font-medium hover:underline">View All</a>
           </div>
        </div>
      </div>
    </div>
  );
}
