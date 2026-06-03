import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { ViewType } from './types';
import { DashboardView } from './views/DashboardView';
import { POSView } from './views/POSView';
import { ProductsView } from './views/ProductsView';
import { AccountsView } from './views/AccountsView';
import { StoreManagementView } from './views/StoreManagementView';
import { InventoryView } from './views/InventoryView';
import { RolesView } from './views/RolesView';
import { TransfersView } from './views/TransfersView';
import { ReturnsView } from './views/ReturnsView';
import { CategoriesView } from './views/CategoriesView';
import { CustomersView } from './views/CustomersView';
import { SettingsView } from './views/SettingsView';
import { StockMovementView } from './views/StockMovementView';
import { StockAdjustmentsView } from './views/StockAdjustmentsView';
import { LowStockView } from './views/LowStockView';
import { PaymentsView } from './views/PlaceholderViews';
import { WarehousesView } from './views/WarehousesView';
import { BulkImportView } from './views/BulkImportView';

import { PurchaseBillsView } from './views/PurchaseBillsView';
import { VendorsView } from './views/VendorsView';
import { ExpensesView } from './views/ExpensesView';
import { PaymentsOutView } from './views/PaymentsOutView';
import { PurchaseReturnsView } from './views/PurchaseReturnsView';

import { QRGeneratorView } from './views/qr/QRGeneratorView';
import { QRScanView } from './views/qr/QRScanView';
import { QRTrackingView } from './views/qr/QRTrackingView';
import { QRPrintView } from './views/qr/QRPrintView';
import { QRHistoryView } from './views/qr/QRHistoryView';

import { SalesReportsView } from './views/reports/SalesReportsView';
import { InventoryReportsView } from './views/reports/InventoryReportsView';
import { PnLReportsView } from './views/reports/PnLReportsView';
import { ProductPerformanceView } from './views/reports/ProductPerformanceView';
import { BranchReportsView } from './views/reports/BranchReportsView';
import { GSTReportsView } from './views/reports/GSTReportsView';
import { QRReportsView } from './views/reports/QRReportsView';
import { PurchaseReportsView } from './views/reports/PurchaseReportsView';
import { ExpenseReportsView } from './views/reports/ExpenseReportsView';
import { StaffActivityReportsView } from './views/reports/StaffActivityReportsView';
import { BrandsView } from './views/BrandsView';
import { SubCategoriesView } from './views/SubCategoriesView';
import { VariantsView } from './views/VariantsView';
import { HomepageBannersView } from './views/ecommerce/HomepageBannersView';
import { WebsiteOrdersView } from './views/ecommerce/WebsiteOrdersView';
import { PromotionsView } from './views/ecommerce/PromotionsView';
import { WebsiteCustomersView } from './views/ecommerce/WebsiteCustomersView';

// Add placeholder for other views
const PlaceholderView = ({ title }: { title: string }) => (
  <div className="p-8 flex items-center justify-center h-full">
    <div className="text-center space-y-4">
      <div className="w-16 h-16 bg-slate-100 rounded-2xl mx-auto flex items-center justify-center border border-slate-200">
        <span className="text-slate-400 text-2xl">⏳</span>
      </div>
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-1">{title} View</h2>
        <p className="text-slate-400 text-sm max-w-sm mx-auto">This module is part of the premium suite. UI mockups for this section can be implemented as needed.</p>
      </div>
    </div>
  </div>
);

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderView = () => {
    switch(currentView) {
      case 'dashboard': return <DashboardView onNavigate={(path) => setCurrentView(path as ViewType)} />;
      case 'pos': return <POSView />;
      case 'products': return <ProductsView onNavigate={(path) => setCurrentView(path as ViewType)} />;
      case 'stores': return <StoreManagementView />;
      case 'transfers': return <TransfersView />;
      case 'returns': return <ReturnsView />;
      case 'brands': return <BrandsView />;
      case 'categories': return <CategoriesView />;
      case 'sub-categories': return <SubCategoriesView />;
      case 'variants': return <VariantsView />;
      case 'inventory': return <InventoryView onNavigate={(path) => setCurrentView(path as ViewType)} />;
      case 'stock-adjustments': return <StockAdjustmentsView />;
      case 'low-stock': return <LowStockView />;
      case 'warehouses': return <WarehousesView />;
      case 'stock-movement': return <StockMovementView />;
      case 'homepage-banners': return <HomepageBannersView />;
      case 'website-orders': return <WebsiteOrdersView />;
      case 'website-customers': return <WebsiteCustomersView />;
      case 'offers-promotions': return <PromotionsView />;
      case 'bulk-import': return <BulkImportView onBack={() => setCurrentView('products')} />;
      case 'purchases': return <PlaceholderView title="Purchases" />;
      case 'purchase-bills': return <PurchaseBillsView />;
      case 'vendors': return <VendorsView />;
      case 'purchase-returns': return <PurchaseReturnsView />;
      case 'payments-out': return <PaymentsOutView />;
      case 'qr-generator': return <QRGeneratorView />;
      case 'qr-scan': return <QRScanView />;
      case 'qr-tracking': return <QRTrackingView />;
      case 'qr-print': return <QRPrintView />;
      case 'qr-history': return <QRHistoryView />;
      case 'customers': return <CustomersView />;
      case 'roles': return <RolesView />;
      case 'accounts': return <AccountsView />;
      case 'expenses': return <ExpensesView />;
      case 'payments': return <PaymentsView />;
      case 'tax': return <PlaceholderView title="GST & Tax" />;
      case 'financial-reports': return <PlaceholderView title="Financial Reports" />;
      case 'reports-analytics': return <PlaceholderView title="Reports & Analytics Overview" />;
      case 'sales-reports': return <SalesReportsView />;
      case 'inventory-reports': return <InventoryReportsView />;
      case 'purchase-reports': return <PurchaseReportsView />;
      case 'expense-reports': return <ExpenseReportsView />;
      case 'pnl-reports': return <PnLReportsView />;
      case 'branch-reports': return <BranchReportsView />;
      case 'product-performance': return <ProductPerformanceView />;
      case 'qr-reports': return <QRReportsView />;
      case 'staff-activity': return <StaffActivityReportsView />;
      case 'gst-reports': return <GSTReportsView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <>
      <div className="mesh-bg"></div>
      <div className="flex h-screen overflow-hidden bg-slate-50/50 font-sans">
        <Sidebar 
          currentView={currentView} 
          onChangeView={(view) => {
            setCurrentView(view);
            setIsMobileMenuOpen(false);
          }} 
          isOpen={isMobileMenuOpen}
          setIsOpen={setIsMobileMenuOpen}
        />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          <Topbar 
            currentView={currentView} 
            onMenuToggle={() => setIsMobileMenuOpen(true)}
          />
          <main className="flex-1 overflow-y-auto px-4 md:px-6 lg:px-8 pb-8 custom-scrollbar relative z-0">
            {renderView()}
          </main>
        </div>
      </div>
    </>
  );
}
