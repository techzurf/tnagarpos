import { Product, Store, Category } from './types';

export const products: Product[] = [
  { id: '1', name: 'iPhone 15 Pro Max', sku: 'IP15PM-256-BLK', price: 159900, stock: 45, category: 'Smartphones', brand: 'Apple', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=400&h=400', status: 'In Stock', imeiRequired: true },
  { id: '2', name: 'Samsung Galaxy S24 Ultra', sku: 'SGS24U-512-TIT', price: 129999, stock: 32, category: 'Smartphones', brand: 'Samsung', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=400&h=400', status: 'In Stock', imeiRequired: true },
  { id: '3', name: 'Vivo X100 Pro', sku: 'VIVX100P-256-BLK', price: 89999, stock: 12, category: 'Smartphones', brand: 'Vivo', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=400&h=400', status: 'Low Stock', imeiRequired: true },
  { id: '4', name: 'Redmi Note 13 Pro+', sku: 'RMN13P-256-WH', price: 31999, stock: 120, category: 'Smartphones', brand: 'Redmi', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400&h=400', status: 'In Stock' },
  { id: '5', name: 'Apple Watch Series 9', sku: 'APL-AW9-45', price: 44900, stock: 10, category: 'Wearables', brand: 'Apple', image: 'https://images.unsplash.com/photo-1434493789847-2f02b5212fb9?auto=format&fit=crop&q=80&w=400&h=400', status: 'Low Stock' },
  { id: '6', name: 'Spigen Tough Armor Case', sku: 'SPG-TA-IP15', price: 1500, stock: 80, category: 'Accessories', brand: 'Spigen', image: 'https://images.unsplash.com/photo-1596740672054-c9c0ae5fc0ff?auto=format&fit=crop&q=80&w=400&h=400', status: 'In Stock' },
  { id: '7', name: 'AirPods Pro (2nd Gen)', sku: 'APL-APP2', price: 24900, stock: 25, category: 'Audio', brand: 'Apple', image: 'https://images.unsplash.com/photo-1606220838315-056192d5e92b?auto=format&fit=crop&q=80&w=400&h=400', status: 'In Stock' },
  { id: '8', name: 'Apple 20W Power Adapter', sku: 'APL-20W-ADPT', price: 1900, stock: 50, category: 'Accessories', brand: 'Apple', image: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&q=80&w=400&h=400', status: 'In Stock' },
  { id: '9', name: 'Anker PowerCore 10000', sku: 'ANK-PB-10K', price: 2999, stock: 35, category: 'Accessories', brand: 'Anker', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=400&h=400', status: 'In Stock' },
  { id: '10', name: 'USB-C to Lightning Cable', sku: 'APL-USBC-LTG', price: 1700, stock: 150, category: 'Accessories', brand: 'Apple', image: 'https://images.unsplash.com/photo-1542152862-23c8e434fec8?auto=format&fit=crop&q=80&w=400&h=400', status: 'In Stock' }
];

export const stores: Store[] = [
  { id: '1', name: 'T Nagar Branch', location: 'Ranganathan Street, Chennai', manager: 'Sanjay Gupta', status: 'Active', todaySales: 124500.00, activeUsers: 4 },
  { id: '2', name: 'Saidapet Branch', location: 'Anna Salai, Chennai', manager: 'Rahul Sharma', status: 'Active', todaySales: 83200.50, activeUsers: 3 },
  { id: '3', name: 'Mettupalayam Branch', location: 'Mettupalayam Main Road', manager: 'Priya Reddy', status: 'Active', todaySales: 156000.00, activeUsers: 5 },
  { id: '4', name: 'Chennai Central', location: 'Mount Road, Chennai', manager: 'Amit Patel', status: 'Inactive', todaySales: 0, activeUsers: 0 },
];

export const categories: Category[] = [
  { id: '1', name: 'Smartphones', itemCount: 145, subcategories: ['Apple', 'Android', 'Refurbished'] },
  { id: '2', name: 'Accessories', itemCount: 420, subcategories: ['Cases', 'Chargers', 'Cables', 'Screen Protectors'] },
  { id: '3', name: 'Wearables', itemCount: 56, subcategories: ['Smartwatches', 'Fitness Trackers'] },
  { id: '4', name: 'Audio', itemCount: 85, subcategories: ['Headphones', 'Earbuds', 'Speakers'] },
];

export const salesData = [
  { name: 'Mon', sales: 12000, profit: 4000 },
  { name: 'Tue', sales: 15000, profit: 5500 },
  { name: 'Wed', sales: 11000, profit: 3200 },
  { name: 'Thu', sales: 18000, profit: 6800 },
  { name: 'Fri', sales: 22000, profit: 8500 },
  { name: 'Sat', sales: 30000, profit: 12000 },
  { name: 'Sun', sales: 25000, profit: 9500 },
];
