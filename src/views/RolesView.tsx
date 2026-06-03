import React, { useState } from 'react';
import { Shield, Users as UsersIcon, Plus, Check, X, Search, Filter } from 'lucide-react';
import { cn } from '../lib/utils';

const roles = [
  { id: 1, name: 'Super Admin', users: 2, type: 'System', desc: 'Full access to all modules and settings' },
  { id: 2, name: 'Store Manager', users: 14, type: 'Branch', desc: 'Complete access to specific branch data and inventory' },
  { id: 3, name: 'Cashier', users: 56, type: 'Branch', desc: 'Access to POS billing and basic customer data' },
  { id: 4, name: 'Stock Keeper', users: 8, type: 'Inventory', desc: 'Access to inventory adjustments and transfers' },
  { id: 5, name: 'Accountant', users: 3, type: 'Finance', desc: 'Access to ledgers, expenses, and financial reports' },
];

const permissionsMatrix = [
  { module: 'Dashboard Content', admin: true, manager: true, cashier: false },
  { module: 'POS Billing', admin: true, manager: true, cashier: true },
  { module: 'Price Overrides', admin: true, manager: true, cashier: false },
  { module: 'Product Management', admin: true, manager: false, cashier: false },
  { module: 'Inventory Adjustments', admin: true, manager: true, cashier: false },
  { module: 'Process Returns', admin: true, manager: true, cashier: true },
  { module: 'View Reports', admin: true, manager: true, cashier: false },
  { module: 'User Management', admin: true, manager: false, cashier: false },
];

export function RolesView() {
  const [showRoleForm, setShowRoleForm] = useState(false);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Roles & Permissions</h2>
          <p className="text-sm text-slate-400">Manage user access and security policies</p>
        </div>
        <button onClick={() => setShowRoleForm(true)} className="w-full sm:w-auto justify-center px-4 py-2 bg-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
          <Plus size={16} /> Create Role
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Roles List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search roles..." 
              className="w-full h-10 pl-9 pr-4 bg-white/80 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm"
            />
          </div>
          <div className="space-y-3">
            {roles.map((role, i) => (
              <div 
                key={role.id} 
                className={cn(
                  "p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md",
                  i === 1 ? "bg-blue-50 border-blue-200" : "bg-white/80 border-slate-200 hover:border-blue-300"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className={cn("font-semibold", i === 1 ? "text-blue-800" : "text-slate-800")}>{role.name}</h3>
                  <span className={cn(
                    "text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold",
                    i === 1 ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-400"
                  )}>
                    {role.type}
                  </span>
                </div>
                <p className={cn("text-xs mb-3 line-clamp-2", i === 1 ? "text-blue-600/80" : "text-slate-400")}>{role.desc}</p>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <UsersIcon size={14} />
                  {role.users} active users
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Permissions Configuration */}
        <div className="lg:col-span-3 glass rounded-xl border border-slate-200 p-6 flex flex-col shadow-sm bg-white/80">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                <Shield size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800">Store Manager Configuration</h3>
                <p className="text-sm text-slate-400">Set permissions for module access</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
              Save Changes
            </button>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden flex-1">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-400 uppercase bg-slate-50/50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-medium">Module / Capability</th>
                  <th className="px-6 py-4 font-medium text-center">Super Admin</th>
                  <th className="px-6 py-4 font-medium text-center text-blue-600 bg-blue-50/50">Store Manager</th>
                  <th className="px-6 py-4 font-medium text-center">Cashier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60">
                {permissionsMatrix.map((item, i) => (
                  <tr key={i} className="hover:bg-blue-50/50 transition-all duration-200">
                    <td className="px-6 py-4 font-medium text-slate-700">{item.module}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center">
                        {item.admin ? <Check className="text-emerald-500" size={18} /> : <X className="text-slate-600" size={18} />}
                      </div>
                    </td>
                    <td className="px-6 py-4 bg-blue-50/20">
                      <div className="flex justify-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked={item.manager} />
                          <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white/80 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center">
                        {item.cashier ? <Check className="text-emerald-500" size={18} /> : <X className="text-slate-600" size={18} />}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {showRoleForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowRoleForm(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col animate-in fade-in zoom-in duration-200 border border-slate-200/60 max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-bold text-slate-800">Create New Role</h3>
                <p className="text-xs text-slate-500 mt-0.5">Define a new system access level</p>
              </div>
              <button onClick={() => setShowRoleForm(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-colors shrink-0">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setShowRoleForm(false); }} className="flex flex-col flex-1 overflow-hidden" id="role-form">
              <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Role Name <span className="text-rose-500">*</span></label>
                    <input type="text" placeholder="e.g. Area Manager" className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Role Type <span className="text-rose-500">*</span></label>
                    <select className="w-full h-11 px-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow" required>
                       <option>Branch</option>
                       <option>System</option>
                       <option>Inventory</option>
                       <option>Finance</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Description <span className="text-rose-500">*</span></label>
                    <textarea rows={3} placeholder="Briefly describe the responsibilities of this role..." className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow resize-none" required></textarea>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 shrink-0 rounded-b-2xl">
                <button type="button" onClick={() => setShowRoleForm(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="submit" form="role-form" className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm shadow-blue-500/20 rounded-xl transition-all flex items-center justify-center gap-2">
                  <Plus size={16} />
                  Create Role
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
