import React, { useState } from 'react';
import { Search, Bell, Command, Store as StoreIcon, ChevronDown, CheckCircle2 } from 'lucide-react';
import { ViewType } from '../../types';
import { cn } from '../../lib/utils';

interface TopbarProps {
  currentView: ViewType;
  onMenuToggle?: () => void;
}

export function Topbar({ currentView, onMenuToggle }: TopbarProps) {
  const [showBranchMenu, setShowBranchMenu] = useState(false);
  
  const branches = [
    { id: '1', name: 'T Nagar Branch', active: true, sales: '₹1,24,500' },
    { id: '2', name: 'Saidapet', active: false, sales: '₹83,200' },
    { id: '3', name: 'Mettupalayam', active: false, sales: '₹1,56,000' },
  ];
  const viewTitleMap: Record<ViewType, string> = {
    dashboard: 'Dashboard',
    pos: 'Point of Sale',
    stores: 'Branches',
    transfers: 'Stock Transfers',
    products: 'Products',
    returns: 'Returns & Exchanges',
    brands: 'Brands',
    categories: 'Categories',
    'sub-categories': 'Sub Categories',
    variants: 'Variants',
    inventory: 'Stock Overview',
    'stock-adjustments': 'Stock Adjustments',
    'low-stock': 'Low Stock',
    warehouses: 'Warehouses',
    'stock-movement': 'Stock Movement',
    'homepage-banners': 'Homepage Banners',
    'website-orders': 'Website Orders',
    'website-customers': 'Website Customers',
    'offers-promotions': 'Offers & Promotions',
    purchases: 'Purchases',
    'purchase-bills': 'Purchase Bills',
    vendors: 'Vendors',
    'purchase-returns': 'Purchase Returns',
    'payments-out': 'Payments Out',
    'qr-generator': 'QR Generator',
    'qr-scan': 'Scan Product',
    'qr-tracking': 'Product Tracking',
    'qr-print': 'QR Print Labels',
    'qr-history': 'Scan History',
    customers: 'Customers',
    roles: 'Roles & Permissions',
    accounts: 'Accounts Ledger',
    expenses: 'Expenses',
    payments: 'Payments In',
    tax: 'GST & Tax',
    'financial-reports': 'Financial Reports',
    'reports-analytics': 'Reports & Analytics',
    'sales-reports': 'Sales Reports',
    'inventory-reports': 'Inventory Reports',
    'purchase-reports': 'Purchase Reports',
    'expense-reports': 'Expense Reports',
    'pnl-reports': 'Profit & Loss',
    'branch-reports': 'Branch Reports',
    'product-performance': 'Product Performance',
    'qr-reports': 'QR Scan Analytics',
    'staff-activity': 'Staff Activity',
    'gst-reports': 'GST Reports',
    settings: 'Settings'
  };

  return (
    <header className="h-[72px] mx-4 md:mx-6 lg:mx-8 mt-4 mb-2 glass border border-white/60 rounded-2xl flex items-center justify-between px-4 sm:px-6 sticky top-4 z-30 shadow-sm backdrop-blur-xl bg-white/60">
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <button 
          onClick={onMenuToggle}
          className="p-2 -ml-2 rounded-xl text-slate-500 hover:bg-slate-100 lg:hidden transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
        <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-800 font-display truncate">
          {viewTitleMap[currentView]}
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-6 ml-auto">
        <div className="relative group hidden lg:block">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="w-[320px] h-10 pl-11 pr-12 bg-white/50 border border-slate-200/60 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-white shadow-sm border border-slate-200 rounded px-1.5 py-0.5">
            <Command size={10} /> K
          </div>
        </div>
        
        {/* Mobile Search Button */}
        <button className="p-2 text-slate-500 hover:text-blue-600 rounded-full hover:bg-white lg:hidden">
          <Search size={20} />
        </button>

        <div className="flex items-center gap-2 sm:gap-4 lg:border-l border-slate-200/70 lg:pl-6">
          <div className="relative hidden sm:block">
            <button 
              onClick={() => setShowBranchMenu(!showBranchMenu)}
              className={cn(
                "flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-semibold border transition-all shadow-sm",
                showBranchMenu 
                  ? "bg-blue-600 text-white border-blue-600 shadow-blue-500/20" 
                  : "bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50"
              )}
            >
              <StoreIcon size={14} className={showBranchMenu ? "text-white" : "text-blue-500"} />
              <span className="hidden sm:inline">T Nagar Branch</span>
              <ChevronDown size={14} className={cn("transition-transform duration-200", showBranchMenu ? "rotate-180" : "")} />
            </button>

            {showBranchMenu && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 pt-2 pb-1 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Switch Branch
                </div>
                <div className="mt-1 space-y-1">
                  {branches.map(branch => (
                    <button 
                      key={branch.id}
                      onClick={() => setShowBranchMenu(false)}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors text-left",
                        branch.active ? "bg-blue-50/80" : "hover:bg-slate-50"
                      )}
                    >
                      <div>
                        <div className={cn("text-sm font-semibold", branch.active ? "text-blue-700" : "text-slate-700")}>
                          {branch.name}
                        </div>
                        <div className="text-xs text-slate-500 font-medium mt-0.5">
                          Today: {branch.sales}
                        </div>
                      </div>
                      {branch.active && <CheckCircle2 size={16} className="text-blue-600" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button className="relative p-2.5 text-slate-500 hover:text-blue-600 transition-all duration-200 rounded-full hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-sm">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white shadow-sm"></span>
          </button>

          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-blue-600 to-sky-400 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20 ml-1 ring-2 ring-white cursor-pointer hover:scale-105 transition-transform duration-200">
            SJ
          </div>
        </div>
      </div>
    </header>
  );
}
