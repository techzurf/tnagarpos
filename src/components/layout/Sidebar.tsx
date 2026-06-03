import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Store, 
  ArrowRightLeft, 
  Smartphone, 
  RotateCcw, 
  Tags, 
  Layers, 
  Package, 
  Users, 
  WalletCards,
  LogOut,
  Settings,
  ChevronDown,
  Box,
  ClipboardList,
  AlertTriangle,
  Warehouse,
  Activity,
  ShoppingBag,
  UserSquare2,
  Receipt,
  CreditCard,
  Calculator,
  FileBarChart,
  BarChart3,
  QrCode,
  Globe
} from 'lucide-react';
import { ViewType } from '../../types';
import { cn } from '../../lib/utils';

interface SidebarProps {
  currentView: ViewType;
  onChangeView: (view: ViewType) => void;
  isOpen?: boolean;
  setIsOpen?: (isOpen: boolean) => void;
}

type NavGroup = {
  title: string;
  items: NavItemDef[];
};

type NavItemDef = {
  id: ViewType | string;
  label: string;
  icon: React.ElementType;
  subItems?: { id: ViewType; label: string }[];
};

const navigation: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'pos', label: 'POS Billing', icon: ShoppingCart },
      { id: 'stores', label: 'Stores', icon: Store },
    ]
  },
  {
    title: 'Business',
    items: [
      { 
        id: 'products-group', 
        label: 'Products', 
        icon: Smartphone,
        subItems: [
          { id: 'products', label: 'All Products' },
          { id: 'brands', label: 'Brands' },
          { id: 'categories', label: 'Categories' },
          { id: 'sub-categories', label: 'Sub Categories' },
          { id: 'variants', label: 'Variants' },
        ]
      },
      { 
        id: 'inventory-group', 
        label: 'Inventory', 
        icon: Package,
        subItems: [
          { id: 'inventory', label: 'Stock Overview' },
          { id: 'stock-adjustments', label: 'Stock Adjustments' },
          { id: 'low-stock', label: 'Low Stock' },
          { id: 'warehouses', label: 'Warehouses' },
          { id: 'stock-movement', label: 'Stock Movement' },
        ]
      },
      { id: 'transfers', label: 'Stock Transfers', icon: ArrowRightLeft },
      { id: 'returns', label: 'Customer Returns', icon: RotateCcw },
      { id: 'customers', label: 'Customers', icon: UserSquare2 },
    ]
  },
  {
    title: 'Ecommerce',
    items: [
      { 
        id: 'ecommerce-group', 
        label: 'Online Store', 
        icon: Globe,
        subItems: [
          { id: 'homepage-banners', label: 'Homepage Banners' },
          { id: 'website-orders', label: 'Website Orders' },
          { id: 'website-customers', label: 'Website Customers' },
          { id: 'offers-promotions', label: 'Offers & Promotions' },
        ]
      }
    ]
  },
  {
    title: 'Purchases & Expenses',
    items: [
      { 
        id: 'purchases-group', 
        label: 'Purchases & Expenses', 
        icon: ShoppingBag,
        subItems: [
          { id: 'purchase-bills', label: 'Purchase Bills' },
          { id: 'vendors', label: 'Vendors' },
          { id: 'expenses', label: 'Expenses' },
          { id: 'payments-out', label: 'Payments Out' },
          { id: 'purchase-returns', label: 'Purchase Returns' },
        ]
      }
    ]
  },
  {
    title: 'QR Tracking',
    items: [
      {
        id: 'qr-group',
        label: 'QR Tracking',
        icon: QrCode,
        subItems: [
          { id: 'qr-generator', label: 'QR Generator' },
          { id: 'qr-scan', label: 'Scan Product' },
          { id: 'qr-tracking', label: 'Product Tracking' },
          { id: 'qr-print', label: 'QR Print Labels' },
          { id: 'qr-history', label: 'Scan History' },
        ]
      }
    ]
  },
  {
    title: 'Finance & Analytics',
    items: [
      { 
        id: 'accounts-group', 
        label: 'Accounts', 
        icon: WalletCards,
        subItems: [
          { id: 'accounts', label: 'Ledger' },
          { id: 'payments', label: 'Payments In' },
          { id: 'tax', label: 'GST & Tax' },
          { id: 'financial-reports', label: 'Financial Reports' },
        ]
      },
      {
        id: 'reports-group',
        label: 'Reports & Analytics',
        icon: BarChart3,
        subItems: [
          { id: 'sales-reports', label: 'Sales Reports' },
          { id: 'inventory-reports', label: 'Inventory Reports' },
          { id: 'purchase-reports', label: 'Purchase Reports' },
          { id: 'expense-reports', label: 'Expense Reports' },
          { id: 'pnl-reports', label: 'Profit & Loss' },
          { id: 'branch-reports', label: 'Branch Reports' },
          { id: 'product-performance', label: 'Product Performance' },
          { id: 'qr-reports', label: 'QR Scan Reports' },
          { id: 'staff-activity', label: 'Staff Activity' },
          { id: 'gst-reports', label: 'GST Reports' }
        ]
      },
    ]
  },
  {
    title: 'Administration',
    items: [
      { id: 'roles', label: 'Roles & Permissions', icon: Users },
      { id: 'settings', label: 'Settings', icon: Settings },
    ]
  }
];

export function Sidebar({ currentView, onChangeView, isOpen, setIsOpen }: SidebarProps) {
  // Only auto-expand if current view belongs to a group
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'products-group': ['products', 'brands', 'categories', 'sub-categories', 'variants'].includes(currentView),
    'inventory-group': ['inventory', 'stock-adjustments', 'low-stock', 'warehouses', 'stock-movement'].includes(currentView),
    'ecommerce-group': ['homepage-banners', 'website-orders', 'website-customers', 'offers-promotions'].includes(currentView),
    'accounts-group': ['accounts', 'expenses', 'payments', 'tax', 'financial-reports'].includes(currentView),
    'qr-group': ['qr-generator', 'qr-scan', 'qr-tracking', 'qr-print', 'qr-history'].includes(currentView),
    'reports-group': ['sales-reports', 'inventory-reports', 'purchase-reports', 'expense-reports', 'pnl-reports', 'branch-reports', 'product-performance', 'qr-reports', 'staff-activity', 'gst-reports'].includes(currentView),
  });

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden animate-in fade-in"
          onClick={() => setIsOpen?.(false)}
        />
      )}
      
      <div className={cn(
        "w-[260px] sidebar-gradient border-r border-slate-800/40 flex flex-col h-screen text-slate-300 z-50 shadow-2xl relative transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static fixed top-0 left-0 bottom-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-3xl z-[-1]" />
        <div className="p-5 flex flex-col gap-1 items-start relative">
          {isOpen && (
            <button 
              onClick={() => setIsOpen?.(false)}
              className="absolute right-4 top-5 p-1 rounded-lg hover:bg-white/10 lg:hidden text-slate-400"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          )}
          <div className="flex items-center gap-3 w-full">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30 shrink-0">
              TN
            </div>
            <span className="text-xl font-bold text-white tracking-tight truncate pr-6">T Nagar <span className="text-blue-500 text-lg">Mobiles</span></span>
          </div>
          <div className="text-[10px] text-slate-400 font-medium tracking-widest uppercase ml-11 -mt-1 truncate">
            Multi-Branch Retail ERP
          </div>
        </div>

      <div className="flex-1 overflow-y-auto py-2 px-3 space-y-6 custom-scrollbar">
        {navigation.map((group, idx) => (
          <div key={idx} className="space-y-1">
            <div className="text-[11px] font-bold text-slate-500/80 uppercase tracking-widest mb-3 px-3">
              {group.title}
            </div>
            
            {group.items.map(item => {
              const isGroupActive = item.subItems?.some(sub => sub.id === currentView);
              const isItemActive = currentView === item.id || isGroupActive;
              const isExpanded = expandedGroups[item.id];
              
              if (item.subItems) {
                return (
                  <div key={item.id} className="space-y-1 block">
                    <button
                      onClick={() => toggleGroup(item.id)}
                      className={cn(
                        "flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-xl w-full transition-all duration-200 group",
                        isGroupActive
                          ? "text-blue-400 bg-blue-500/10" 
                          : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon size={18} className={cn(
                          "transition-transform duration-300 group-hover:scale-110",
                          isGroupActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"
                        )} />
                        {item.label}
                      </div>
                      <ChevronDown 
                        size={16} 
                        className={cn("transition-transform duration-300", isExpanded ? "rotate-180 text-slate-300" : "text-slate-500")} 
                      />
                    </button>
                    
                    <div className={cn(
                      "grid transition-all duration-300 ease-in-out pl-4",
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}>
                      <div className="overflow-hidden space-y-1">
                        <div className="pt-1 pb-1 border-l-2 border-slate-800/50 ml-3 pl-3 space-y-1">
                          {item.subItems.map(subItem => {
                            const isSubActive = currentView === subItem.id;
                            return (
                              <button
                                key={subItem.id}
                                onClick={() => onChangeView(subItem.id as ViewType)}
                                className={cn(
                                  "flex items-center w-full px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                                  isSubActive
                                    ? "text-blue-400 bg-blue-500/10 shadow-[0_0_15px_rgba(37,99,235,0.15)]"
                                    : "text-slate-400/80 hover:text-slate-200 hover:bg-white/5"
                                )}
                              >
                                {subItem.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => onChangeView(item.id as ViewType)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl w-full transition-all duration-300 group",
                    isItemActive 
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 shadow-[0_0_20px_rgba(37,99,235,0.3)] text-white" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  )}
                >
                  <item.icon size={18} className={cn(
                    "transition-transform duration-300 group-hover:scale-110",
                    isItemActive ? "text-white" : "text-slate-500 group-hover:text-slate-300"
                  )} />
                  {item.label}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-800/50 mt-auto shrink-0">
        <button className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl w-full text-slate-400 hover:text-white hover:bg-red-500/10 hover:text-red-400 transition-colors group">
          <LogOut size={18} className="text-slate-500 group-hover:text-red-400 transition-transform group-hover:-translate-x-1" />
          Logout
        </button>
      </div>
    </div>
    </>
  );
}
