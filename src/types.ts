export type ViewType = 
  | 'dashboard'
  | 'pos'
  | 'stores'
  | 'transfers'
  | 'products'
  | 'returns'
  | 'brands'
  | 'categories'
  | 'sub-categories'
  | 'variants'
  | 'inventory'
  | 'stock-adjustments'
  | 'low-stock'
  | 'warehouses'
  | 'stock-movement'
  | 'homepage-banners'
  | 'website-orders'
  | 'website-customers'
  | 'offers-promotions'
  | 'purchases'
  | 'purchase-bills'
  | 'vendors'
  | 'purchase-returns'
  | 'payments-out'
  | 'qr-generator'
  | 'qr-scan'
  | 'qr-tracking'
  | 'qr-print'
  | 'qr-history'
  | 'customers'
  | 'roles'
  | 'accounts'
  | 'expenses'
  | 'payments'
  | 'tax'
  | 'financial-reports'
  | 'reports-analytics'
  | 'sales-reports'
  | 'inventory-reports'
  | 'purchase-reports'
  | 'expense-reports'
  | 'pnl-reports'
  | 'branch-reports'
  | 'product-performance'
  | 'qr-reports'
  | 'staff-activity'
  | 'gst-reports'
  | 'settings';

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  brand: string;
  image: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  imeiRequired?: boolean;
}

export interface Store {
  id: string;
  name: string;
  location: string;
  manager: string;
  status: 'Active' | 'Inactive';
  todaySales: number;
  activeUsers: number;
}

export interface Category {
  id: string;
  name: string;
  itemCount: number;
  subcategories: string[];
}
