import React, { useState } from 'react';
import { ShoppingCart, TrendingUp, Package, DollarSign, Plus, Search, Eye, Edit, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import type { PurchaseOrder, Supplier, InventoryItem } from '../../types';

// Mock Data
const mockPurchaseOrders: PurchaseOrder[] = [
  {
    id: '1',
    poNumber: 'PO-2024-001',
    supplierId: 'sup-1',
    supplierName: 'Industrial Equipment Ltd',
    projectId: '1',
    items: [
      { id: '1', description: 'High-pressure cleaning equipment', quantity: 2, unitPrice: 250000, total: 500000 }
    ],
    totalAmount: 500000,
    currency: 'NGN',
    status: 'sent',
    requestedBy: 'John Smith',
    approvedBy: 'Sarah Johnson',
    orderDate: '2024-02-20',
    expectedDelivery: '2024-02-28'
  }
];

const mockSuppliers: Supplier[] = [
  {
    id: 'sup-1',
    name: 'Industrial Equipment Ltd',
    contactPerson: 'Mike Johnson',
    email: 'mike@industrial-eq.com',
    phone: '+234-801-234-5678',
    address: 'Lagos, Nigeria',
    rating: 4.5,
    categories: ['Equipment', 'Tools', 'Safety'],
    isActive: true
  }
];

const mockInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Safety Helmets',
    category: 'PPE',
    sku: 'PPE-001',
    currentStock: 25,
    minStock: 10,
    maxStock: 50,
    unitPrice: 15000,
    location: 'Warehouse A',
    lastUpdated: '2024-02-20'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'draft': return 'bg-gray-100 text-gray-800';
    case 'sent': return 'bg-blue-100 text-blue-800';
    case 'acknowledged': return 'bg-yellow-100 text-yellow-800';
    case 'delivered': return 'bg-green-100 text-green-800';
    case 'cancelled': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getStockStatus = (current: number, min: number, max: number) => {
  if (current <= min) return { status: 'low', color: 'text-red-600' };
  if (current >= max) return { status: 'high', color: 'text-orange-600' };
  return { status: 'normal', color: 'text-green-600' };
};

export function Procurement() {
  const { currentTheme } = useTheme();
  const { formatCurrency } = useCurrency();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'suppliers' | 'inventory'>('overview');
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Procurement Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage suppliers, purchase orders, and inventory</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          style={{ background: currentTheme.gradients.button }}
        >
          <Plus className="h-4 w-4" />
          <span>New PO</span>
        </button>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{mockPurchaseOrders.length}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.primary }}
            >
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Suppliers</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{mockSuppliers.filter(s => s.isActive).length}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.secondary }}
            >
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Inventory Items</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{mockInventory.length}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.accent }}
            >
              <Package className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Value</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(mockPurchaseOrders.reduce((sum, po) => sum + po.totalAmount, 0))}
              </p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.success }}
            >
              <DollarSign className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="morphism rounded-2xl shadow-xl">
        <div className="border-b border-white/20 dark:border-gray-700/50">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'overview'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'overview' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'orders'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'orders' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Purchase Orders
            </button>
            <button
              onClick={() => setActiveTab('suppliers')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'suppliers'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'suppliers' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Suppliers
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'inventory'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'inventory' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Inventory
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <ShoppingCart className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.primary }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Purchase Orders</h3>
                <p className="text-gray-600 dark:text-gray-400">Manage and track purchase orders</p>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Package className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.secondary }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Inventory</h3>
                <p className="text-gray-600 dark:text-gray-400">Track materials and equipment inventory</p>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <TrendingUp className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.accent }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Supplier Management</h3>
                <p className="text-gray-600 dark:text-gray-400">Manage vendor relationships and performance</p>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              {mockPurchaseOrders.map((order) => (
                <div key={order.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{order.poNumber}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">{order.supplierName}</p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div>
                          <span className="font-medium">Amount:</span> {formatCurrency(order.totalAmount)}
                        </div>
                        <div>
                          <span className="font-medium">Order Date:</span> {new Date(order.orderDate).toLocaleDateString()}
                        </div>
                        <div>
                          <span className="font-medium">Expected:</span> {new Date(order.expectedDelivery).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'suppliers' && (
            <div className="space-y-4">
              {mockSuppliers.map((supplier) => (
                <div key={supplier.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{supplier.name}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div>
                          <span className="font-medium">Contact:</span> {supplier.contactPerson}
                        </div>
                        <div>
                          <span className="font-medium">Email:</span> {supplier.email}
                        </div>
                        <div>
                          <span className="font-medium">Rating:</span> {supplier.rating}/5
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {supplier.categories.map((category, index) => (
                          <span key={index} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded-full">
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-4">
              {mockInventory.map((item) => {
                const stockStatus = getStockStatus(item.currentStock, item.minStock, item.maxStock);
                return (
                  <div key={item.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{item.name}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <div>
                            <span className="font-medium">SKU:</span> {item.sku}
                          </div>
                          <div>
                            <span className="font-medium">Stock:</span> 
                            <span className={`ml-1 font-bold ${stockStatus.color}`}>
                              {item.currentStock}
                            </span>
                          </div>
                          <div>
                            <span className="font-medium">Location:</span> {item.location}
                          </div>
                          <div>
                            <span className="font-medium">Unit Price:</span> {formatCurrency(item.unitPrice)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Create PO Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Create Purchase Order</h2>
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowCreateModal(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    PO Number
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="PO-2024-XXX"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Supplier
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Supplier</option>
                    {mockSuppliers.map(supplier => (
                      <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Purchase order description..."
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Create PO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}