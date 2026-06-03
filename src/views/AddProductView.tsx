import React, { useState } from 'react';
import { ArrowLeft, Save, Plus, Image as ImageIcon, CheckCircle2, ChevronDown, X, Barcode, ScanLine, Tag, Folder, Layers, DollarSign, Box, Truck, Globe, Search } from 'lucide-react';
import { cn } from '../lib/utils';

interface AddProductFormProps {
  onBack: () => void;
}

export function AddProductForm({ onBack }: AddProductFormProps) {
  // Master data states
  const [brands, setBrands] = useState(['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Sony']);
  const [categories, setCategories] = useState(['Smartphones', 'Accessories', 'Wearables', 'Audio', 'Tablets']);
  const [subCategories, setSubCategories] = useState(['Cases', 'Chargers', 'Cables', 'Screen Protectors']);
  const [variants, setVariants] = useState(['128GB - Blank', '256GB - Titanium', '512GB - Alpine']);
  const [suppliers, setSuppliers] = useState(['Samsung India Electronics', 'Apple Accessories Dist.', 'GadgetWholesale Pvt Ltd']);
  const [units, setUnits] = useState(['Pieces', 'Boxes', 'Sets']);

  // Modal states
  const [quickAddModal, setQuickAddModal] = useState<{ isOpen: boolean, type: string, value: string }>({ isOpen: false, type: '', value: '' });

  const handleQuickAdd = () => {
    const { type, value } = quickAddModal;
    if (!value.trim()) return;

    if (type === 'brand') setBrands([...brands, value]);
    if (type === 'category') setCategories([...categories, value]);
    if (type === 'subCategory') setSubCategories([...subCategories, value]);
    if (type === 'variant') setVariants([...variants, value]);
    if (type === 'supplier') setSuppliers([...suppliers, value]);
    if (type === 'unit') setUnits([...units, value]);

    setQuickAddModal({ isOpen: false, type: '', value: '' });
  };

  const openQuickAdd = (type: string) => {
    setQuickAddModal({ isOpen: true, type, value: '' });
  };

  return (
    <div className="w-full pb-24">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 md:px-8 py-5 sticky top-0 z-30 shadow-sm">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2.5 bg-white border border-slate-200/60 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-colors shadow-sm shrink-0"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Add New Product</h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">Create a new product or master inventory item</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button onClick={onBack} className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm hidden sm:block">
               Cancel
             </button>
             <button className="px-6 py-2.5 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-sm shadow-blue-500/20 flex items-center gap-2">
               <Save size={18} /> <span className="hidden sm:inline">Save Product</span><span className="sm:hidden">Save</span>
             </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pt-8">
        <form className="space-y-8">
          
          {/* SECTION 1: Basic Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                 <Tag size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">1. Basic Information</h3>
                <p className="text-xs text-slate-500 mt-0.5">Core product details and identification</p>
              </div>
            </div>
            
            <div className="p-6 md:p-8 space-y-8">
              {/* Product Image */}
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-full sm:w-48 shrink-0">
                    <label className="block text-sm font-semibold text-slate-800 mb-2">Product Image</label>
                    <div className="aspect-square border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center text-center bg-slate-50/50 hover:bg-blue-50/50 hover:border-blue-300 transition-colors cursor-pointer group w-full">
                      <div className="w-12 h-12 bg-white border border-slate-200 shadow-sm rounded-full flex items-center justify-center mb-3 group-hover:scale-110 group-hover:border-blue-200 transition-all">
                        <ImageIcon className="text-slate-400 group-hover:text-blue-500 transition-colors" size={20} />
                      </div>
                      <p className="text-xs font-bold text-slate-700">Upload Image</p>
                      <span className="text-[10px] text-slate-400 mt-1">PNG, JPG (Max 5MB)</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-6 w-full">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-800">Product Name <span className="text-rose-500">*</span></label>
                      <input type="text" placeholder="e.g. iPhone 15 Pro Max 256GB" className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-800">SKU <span className="text-rose-500">*</span></label>
                        <input type="text" placeholder="e.g. IP15PM-256-BLK" className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-800">Barcode / QR</label>
                        <div className="relative">
                          <Barcode size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input type="text" placeholder="Scan or enter barcode" className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
                        </div>
                      </div>
                    </div>
                  </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: Product Classification */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                 <Layers size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">2. Product Classification</h3>
                <p className="text-xs text-slate-500 mt-0.5">Organize product in your catalog</p>
              </div>
            </div>
            
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">Brand</label>
                  <div className="flex gap-2">
                    <select className="flex-1 h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700 transition-all shadow-sm">
                      <option value="">Select Brand</option>
                      {brands.map(b => <option key={b}>{b}</option>)}
                    </select>
                    <button type="button" onClick={() => openQuickAdd('brand')} className="h-12 w-12 flex items-center justify-center bg-slate-50 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors shrink-0 shadow-sm">
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">Category</label>
                  <div className="flex gap-2">
                    <select className="flex-1 h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700 transition-all shadow-sm">
                      <option value="">Select Category</option>
                      {categories.map(b => <option key={b}>{b}</option>)}
                    </select>
                    <button type="button" onClick={() => openQuickAdd('category')} className="h-12 w-12 flex items-center justify-center bg-slate-50 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors shrink-0 shadow-sm">
                      <Plus size={20} />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">Sub Category</label>
                  <div className="flex gap-2">
                    <select className="flex-1 h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700 transition-all shadow-sm">
                      <option value="">Select Sub Category</option>
                      {subCategories.map(b => <option key={b}>{b}</option>)}
                    </select>
                    <button type="button" onClick={() => openQuickAdd('subCategory')} className="h-12 w-12 flex items-center justify-center bg-slate-50 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors shrink-0 shadow-sm">
                      <Plus size={20} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3 sm:col-span-2">
                  <div className="flex justify-between items-center">
                    <label className="block text-sm font-semibold text-slate-800">Product Variants</label>
                    <button type="button" onClick={() => openQuickAdd('variant')} className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                      <Plus size={14} /> Add Variant
                    </button>
                  </div>
                  
                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
                    {/* Placeholder for when variants are added */}
                    <div className="p-8 text-center flex flex-col items-center justify-center">
                       <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100 mb-3 text-slate-400">
                         <Layers size={20} />
                       </div>
                       <p className="text-sm font-semibold text-slate-700">No variants added yet</p>
                       <p className="text-xs text-slate-500 mt-1 max-w-xs text-center">Add variations like color, storage, or RAM size here. Each variant can have its own pricing and stock.</p>
                    </div>
                    {/* Example of how an added variant would look (commented out or conditionally rendered)
                    <div className="p-3 border-b border-slate-200 bg-white flex justify-between items-center">
                       <div>
                         <p className="text-sm font-bold text-slate-800">Titanium Gray • 256GB • 12GB RAM</p>
                         <p className="text-xs text-slate-500 font-mono mt-0.5">SKU: S24U-256-TI | ₹1,29,999</p>
                       </div>
                       <button className="text-rose-500 hover:bg-rose-50 p-1.5 rounded-md"><X size={16}/></button>
                    </div>
                    */}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: Pricing & Unit */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                 <DollarSign size={20} />
              </div>
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">3. Pricing & Unit</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Define costs, selling price, and taxes</p>
                </div>
                <div className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold tracking-wide uppercase border border-emerald-100 flex items-center gap-2 self-start sm:self-auto">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  Est. Profit: ₹2,500
                </div>
              </div>
            </div>
            
            <div className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">Unit of Measurement</label>
                  <div className="flex gap-2">
                    <select className="flex-1 h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white text-slate-700 transition-all shadow-sm">
                      {units.map(b => <option key={b}>{b}</option>)}
                    </select>
                    <button type="button" onClick={() => openQuickAdd('unit')} className="h-12 w-12 flex items-center justify-center bg-slate-50 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors shrink-0 shadow-sm">
                      <Plus size={20} />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">GST %</label>
                  <select className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm text-slate-700">
                    <option value="18">18% (Standard Electronics)</option>
                    <option value="12">12%</option>
                    <option value="5">5%</option>
                    <option value="28">28% (Luxury)</option>
                    <option value="0">0% (Nil Rated)</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">Cost Price (Purchasing)</label>
                  <div className="relative flex items-center rounded-xl overflow-hidden shadow-sm">
                    <div className="absolute left-0 top-0 bottom-0 w-10 flex items-center justify-center bg-slate-100 border border-slate-200 border-r-0 rounded-l-xl z-10">
                      <span className="text-slate-500 font-bold">₹</span>
                    </div>
                    <input type="number" placeholder="0.00" className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 focus:bg-white transition-all relative z-0" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-blue-900">Selling Price *</label>
                  <div className="relative flex items-center shadow-[0_2px_10px_-2px_rgba(59,130,246,0.15)] rounded-xl">
                    <div className="absolute left-0 top-0 bottom-0 w-10 flex items-center justify-center bg-blue-100/50 border border-blue-200 border-r-0 rounded-l-xl z-10">
                      <span className="text-blue-600 font-bold">₹</span>
                    </div>
                    <input type="number" placeholder="0.00" className="w-full h-12 pl-12 pr-4 bg-blue-50/30 border border-blue-200 rounded-xl text-sm font-bold text-blue-950 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 focus:bg-white transition-all relative z-0" />
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* SECTION 4: Inventory Settings */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                 <Box size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">4. Inventory Settings</h3>
                <p className="text-xs text-slate-500 mt-0.5">Initial stock amounts and alerts</p>
              </div>
            </div>
            
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">Primary Branch</label>
                  <select className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm text-slate-700">
                    <option value="">T Nagar</option>
                    <option value="">Saidapet</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">Opening Stock</label>
                  <input type="number" placeholder="0" className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">Low Stock Alert</label>
                  <input type="number" placeholder="5" className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4.5: Website Publishing */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                 <Globe size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Website Publishing</h3>
                <p className="text-xs text-slate-500 mt-0.5">ecommerce product details and visibility</p>
              </div>
            </div>
            
            <div className="p-6 md:p-8 space-y-8">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-100">
                <label className="flex items-start gap-4 cursor-pointer p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-indigo-50/30 hover:border-indigo-200 transition-colors group">
                  <div className="relative flex items-center mt-1 shrink-0">
                    <input type="checkbox" className="peer sr-only" defaultChecked />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">Publish on Website</span>
                    <span className="block text-xs text-slate-500 mt-0.5">Make this product visible in the online store.</span>
                  </div>
                </label>

                <div className="space-y-3">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                     <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/50 transition-colors">
                       <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" />
                       <span className="text-sm font-semibold text-slate-700">Featured Product</span>
                     </label>
                     <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/50 transition-colors">
                       <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" />
                       <span className="text-sm font-semibold text-slate-700">New Arrival</span>
                     </label>
                     <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/50 transition-colors">
                       <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" />
                       <span className="text-sm font-semibold text-slate-700">Best Seller</span>
                     </label>
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-4 border-b border-slate-100">
                <div className="lg:col-span-2 space-y-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-800">Website Short Description</label>
                    <textarea rows={2} placeholder="Brief summary for product cards..." className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm resize-none"></textarea>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-800">Website Long Description</label>
                    <textarea rows={6} placeholder="Detailed product specifications and marketing copy..." className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm resize-none"></textarea>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-800">Display Priority</label>
                    <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                      <select className="flex-1 bg-transparent text-sm font-semibold text-slate-700 focus:outline-none px-2">
                        <option>1 (Highest - Homepage)</option>
                        <option>2 (High)</option>
                        <option>3 (Normal)</option>
                        <option>4 (Low)</option>
                      </select>
                    </div>
                    <p className="text-[10px] text-slate-500 px-1">Lower number means higher placement.</p>
                  </div>
                  
                  <div className="space-y-3 pt-2">
                    <label className="flex items-center gap-3 cursor-pointer p-3 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-slate-300 transition-colors">
                      <div className="relative flex items-center shrink-0">
                        <input type="checkbox" className="peer sr-only" defaultChecked />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                      </div>
                      <span className="text-sm font-semibold text-slate-700 flex-1">Show Stock on Website</span>
                    </label>
                    
                    <label className="flex items-center gap-3 cursor-pointer p-3 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-slate-300 transition-colors">
                      <div className="relative flex items-center shrink-0">
                        <input type="checkbox" className="peer sr-only" defaultChecked />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                      </div>
                      <span className="text-sm font-semibold text-slate-700 flex-1">Show Price on Website</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                 <label className="block text-sm font-semibold text-slate-800">Website Gallery Images</label>
                 <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
                   <div className="aspect-square rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-center bg-slate-50/50 hover:bg-indigo-50/50 hover:border-indigo-300 transition-colors cursor-pointer group">
                      <div className="w-10 h-10 bg-white border border-slate-200 shadow-sm rounded-full flex items-center justify-center mb-2 group-hover:scale-110 group-hover:border-indigo-200 transition-all">
                        <Plus className="text-slate-400 group-hover:text-indigo-500 transition-colors" size={18} />
                      </div>
                      <span className="text-[11px] font-bold text-slate-600">Add Image</span>
                   </div>
                   <div className="aspect-square rounded-2xl border border-slate-200 bg-slate-100 flex items-center justify-center overflow-hidden">
                      <ImageIcon size={32} className="text-slate-300" />
                   </div>
                   <div className="aspect-square rounded-2xl border border-slate-200 bg-slate-100 flex items-center justify-center overflow-hidden">
                      <ImageIcon size={32} className="text-slate-300" />
                   </div>
                 </div>
              </div>
              
              <div className="bg-slate-50/50 rounded-xl p-4 border border-slate-200 space-y-4">
                 <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2"><Search size={16} className="text-slate-400" /> Search Engine Optimization (SEO)</h4>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-2">
                     <label className="block text-xs font-semibold text-slate-600">Product SEO Title</label>
                     <input type="text" placeholder="e.g. Buy iPhone 15 Pro Max Online - Best Price" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
                   </div>
                   <div className="space-y-2">
                     <label className="block text-xs font-semibold text-slate-600">Product SEO Description</label>
                     <input type="text" placeholder="Meta description for search engines..." className="w-full h-11 px-3 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
                   </div>
                 </div>
              </div>

            </div>
          </div>

          {/* SECTION 5: Vendor & Tracking */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                 <Truck size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">5. Vendor & Tracking</h3>
                <p className="text-xs text-slate-500 mt-0.5">Supply chain defaults and serial tracking</p>
              </div>
            </div>
            
            <div className="p-6 md:p-8 space-y-6">
              
              <div className="space-y-2 max-w-md">
                <label className="block text-sm font-semibold text-slate-800">Preferred Vendor</label>
                <div className="flex gap-2">
                  <select className="flex-1 h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white text-slate-700 transition-all shadow-sm">
                    <option value="">Select Vendor</option>
                    {suppliers.map(b => <option key={b}>{b}</option>)}
                  </select>
                  <button type="button" onClick={() => openQuickAdd('supplier')} className="h-12 w-12 flex items-center justify-center bg-slate-50 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors shrink-0 shadow-sm">
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <label className="flex items-start gap-4 cursor-pointer p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100/50 transition-colors group">
                  <div className="relative flex items-center mt-1 shrink-0">
                    <input type="checkbox" className="peer sr-only" defaultChecked />
                    <div className="w-6 h-6 rounded-md border-2 border-slate-300 peer-checked:bg-blue-600 peer-checked:border-blue-600 flex items-center justify-center transition-colors">
                      <CheckCircle2 size={16} className="text-white opacity-0 peer-checked:opacity-100" />
                    </div>
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-slate-800 group-hover:text-blue-700 transition-colors">IMEI / Serial Tracking</span>
                    <span className="block text-xs text-slate-500 mt-1 leading-relaxed">Require scanning individual unit serial numbers during sales or purchases. Essential for high-value electronics and warranty management.</span>
                  </div>
                </label>
                
                <label className="flex items-start gap-4 cursor-pointer p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100/50 transition-colors group">
                  <div className="relative flex items-center mt-1 shrink-0">
                    <input type="checkbox" className="peer sr-only" defaultChecked />
                    <div className="w-6 h-6 rounded-md border-2 border-slate-300 peer-checked:bg-blue-600 peer-checked:border-blue-600 flex items-center justify-center transition-colors">
                      <CheckCircle2 size={16} className="text-white opacity-0 peer-checked:opacity-100" />
                    </div>
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-slate-800 group-hover:text-blue-700 transition-colors">Generate Auto-QR Code</span>
                    <span className="block text-xs text-slate-500 mt-1 leading-relaxed">System will automatically assign and generate a custom QR code when this product arrives in stock.</span>
                  </div>
                </label>
              </div>

            </div>
          </div>
          
        </form>
      </div>

      {/* Sticky Action Footer - Mobile Only */}
      <div className="sm:hidden fixed bottom-6 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-3 rounded-2xl border border-slate-700 flex justify-between gap-3 shadow-2xl shadow-slate-900/50 z-40">
        <button onClick={onBack} className="px-5 py-3 bg-white/10 text-white rounded-xl text-sm font-semibold hover:bg-white/20 transition-colors flex-1 text-center">
          Cancel
        </button>
        <button className="px-5 py-3 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-all flex-[2] text-center shadow-lg shadow-blue-500/20">
          Save Product
        </button>
      </div>

      {/* Quick Add Modal Overlay */}
      {quickAddModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setQuickAddModal({ isOpen: false, type: '', value: '' })}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-200/60 w-full max-w-sm flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl">
              <h3 className="font-bold text-slate-800 capitalize">Add New {quickAddModal.type.replace(/([A-Z])/g, ' $1').trim()}</h3>
              <button 
                type="button"
                onClick={() => setQuickAddModal({ isOpen: false, type: '', value: '' })}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-800">Name <span className="text-rose-500">*</span></label>
                <input 
                  type="text" 
                  autoFocus
                  value={quickAddModal.value}
                  onChange={e => setQuickAddModal({ ...quickAddModal, value: e.target.value })}
                  onKeyDown={e => {
                    if (e.key === 'Enter') handleQuickAdd();
                    if (e.key === 'Escape') setQuickAddModal({ isOpen: false, type: '', value: '' });
                  }}
                  placeholder={`Enter ${quickAddModal.type.replace(/([A-Z])/g, ' $1').trim().toLowerCase()} name...`}
                  className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
                />
              </div>
            </div>
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 rounded-b-2xl">
              <button 
                type="button"
                onClick={() => setQuickAddModal({ isOpen: false, type: '', value: '' })}
                className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                type="button"
                onClick={handleQuickAdd}
                className="px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2"
              >
                <CheckCircle2 size={16} /> Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

