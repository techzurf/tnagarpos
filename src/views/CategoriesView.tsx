import React, { useState } from 'react';
import { Layers, Plus, GripVertical, Edit2, Trash2, X } from 'lucide-react';
import { categories } from '../data';

export function CategoriesView() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editCategory, setEditCategory] = useState<any>(null);

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto flex flex-col h-[calc(100vh-100px)] overflow-hidden relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Categories & Layouts</h2>
          <p className="text-sm text-slate-400">Organize your product hierarchy and POS layout</p>
        </div>
        <button 
          onClick={() => { setEditCategory(null); setShowAddModal(true); }}
          className="w-full sm:w-auto justify-center px-5 py-2.5 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 active:scale-95 flex items-center gap-2"
        >
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 overflow-hidden">
        {/* Category List */}
        <div className="glass rounded-2xl flex flex-col overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-100/50 bg-slate-50/50 flex items-center gap-2 text-slate-600 font-medium text-sm">
            <Layers size={16} /> Master Categories
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {categories.map((cat) => (
              <div key={cat.id} className="bg-white/80 border text-sm border-slate-200 rounded-lg p-3 hover:border-blue-300 transition-colors shadow-sm group">
                <div className="flex items-center gap-3">
                  <div className="cursor-move text-slate-600 hover:text-slate-400">
                    <GripVertical size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-slate-800 flex items-center gap-2">
                      {cat.name} 
                      <span className="text-[10px] bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded font-medium">{cat.itemCount} items</span>
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => { setEditCategory(cat); setShowAddModal(true); }} className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-blue-600"><Edit2 size={14} /></button>
                    <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-rose-600"><Trash2 size={14} /></button>
                  </div>
                </div>
                
                {cat.subcategories.length > 0 && (
                  <div className="mt-3 ml-7 pl-3 border-l-2 border-slate-100/50 space-y-2">
                    {cat.subcategories.map((sub, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-600 group/sub">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                        <span className="flex-1 text-sm">{sub}</span>
                        <div className="flex gap-1 opacity-0 group-hover/sub:opacity-100 transition-opacity">
                          <button className="p-1 text-slate-400 hover:text-blue-600"><Edit2 size={12} /></button>
                          <button className="p-1 text-slate-400 hover:text-rose-600"><Trash2 size={12} /></button>
                        </div>
                      </div>
                    ))}
                    <button className="text-xs font-medium text-blue-600 hover:text-blue-600 flex items-center gap-1 mt-1">
                      <Plus size={12} /> Add Subcategory
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Preview / Details */}
        <div className="glass rounded-2xl p-6 shadow-sm hidden lg:block bg-white/50">
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="w-16 h-16 bg-white/80 border border-slate-200 shadow-sm rounded-2xl flex items-center justify-center text-blue-100">
              <Layers size={32} className="text-blue-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Category Structure</h3>
              <p className="text-sm text-slate-400 max-w-sm mx-auto mt-2 text-center leading-relaxed">
                Drag and drop categories to reorder them. The order here will reflect directly on your POS Billing screen for faster checkout access.
              </p>
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <Layers size={18} className="text-blue-600" />
                  {editCategory ? 'Edit Category' : 'Add New Category'}
                </h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors shrink-0">
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); setShowAddModal(false); }} className="flex flex-col flex-1 overflow-hidden" id="category-form">
               <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
                 <div className="space-y-5">
                    <div className="space-y-1.5">
                       <label className="block text-xs font-semibold text-slate-700">Category Name <span className="text-rose-500">*</span></label>
                       <input 
                         type="text" 
                         defaultValue={editCategory?.name || ''} 
                         placeholder="e.g. Android Smartphones" 
                         className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" 
                         required 
                       />
                    </div>
                    <div className="space-y-1.5">
                       <label className="block text-xs font-semibold text-slate-700">Color Theme/Tag</label>
                       <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow">
                          <option>Default (Slate)</option>
                          <option>Blue</option>
                          <option>Emerald</option>
                          <option>Indigo</option>
                       </select>
                    </div>
                    {editCategory && (
                       <div className="space-y-1.5">
                          <label className="block text-xs font-semibold text-slate-700">POS Layout Order</label>
                          <input type="number" defaultValue="1" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" />
                       </div>
                    )}
                 </div>
               </div>

               <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                  <button type="button" onClick={() => setShowAddModal(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                    Cancel
                  </button>
                  <button type="submit" form="category-form" className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all">
                    {editCategory ? 'Save Changes' : 'Create Category'}
                  </button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
