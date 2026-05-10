import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Plus, Edit, Trash2, Download, Upload, BarChart3, Filter, X } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  groupNumber: string;
  groupName: string;
  quantity: number;
  available: boolean;
  costPerUnit: string;
  totalCost: string;
  reorderMin: number;
  reorderMax: number;
  used: number;
  restock: number;
  turnoverRate: number;
  category?: string;
  daysInStock?: number;
  salesVelocity?: 'fast' | 'medium' | 'slow';
  spoilageRate?: number;
  isPerishable?: boolean;
}

export function CompanyProducts() {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: 'Arabica Coffee Beans',
      description: 'Premium grade beans from Colombia',
      groupNumber: 'CF-001',
      groupName: 'Colombian Supreme',
      quantity: 450,
      available: true,
      costPerUnit: '$12.50',
      totalCost: '$5,625.00',
      reorderMin: 100,
      reorderMax: 500,
      used: -50,
      restock: 100,
      turnoverRate: 4.5,
      category: 'Coffee Beans',
      daysInStock: 15,
      salesVelocity: 'fast',
      spoilageRate: 2.5,
      isPerishable: true,
    },
    {
      id: 2,
      name: 'Robusta Coffee Beans',
      description: 'Strong Vietnamese beans',
      groupNumber: 'CF-002',
      groupName: 'Vietnamese Bold',
      quantity: 300,
      available: true,
      costPerUnit: '$8.75',
      totalCost: '$2,625.00',
      reorderMin: 80,
      reorderMax: 400,
      used: -30,
      restock: 80,
      turnoverRate: 3.8,
      category: 'Coffee Beans',
      daysInStock: 20,
      salesVelocity: 'fast',
      spoilageRate: 1.8,
      isPerishable: true,
    },
    {
      id: 3,
      name: 'Espresso Cups',
      description: 'Ceramic espresso cups',
      groupNumber: 'EQ-001',
      groupName: 'Premium Ceramics',
      quantity: 150,
      available: true,
      costPerUnit: '$3.50',
      totalCost: '$525.00',
      reorderMin: 50,
      reorderMax: 200,
      used: -10,
      restock: 30,
      turnoverRate: 1.5,
      category: 'Equipment',
      daysInStock: 45,
      salesVelocity: 'slow',
      spoilageRate: 0,
      isPerishable: false,
    },
    {
      id: 4,
      name: 'Fresh Milk',
      description: 'Organic whole milk',
      groupNumber: 'DR-001',
      groupName: 'Dairy Fresh',
      quantity: 80,
      available: true,
      costPerUnit: '$4.20',
      totalCost: '$336.00',
      reorderMin: 30,
      reorderMax: 100,
      used: -25,
      restock: 40,
      turnoverRate: 8.2,
      category: 'Dairy',
      daysInStock: 3,
      salesVelocity: 'fast',
      spoilageRate: 5.5,
      isPerishable: true,
    },
    {
      id: 5,
      name: 'Sugar Packets',
      description: 'White sugar individual packets',
      groupNumber: 'SU-001',
      groupName: 'Sweet Supply',
      quantity: 500,
      available: true,
      costPerUnit: '$0.05',
      totalCost: '$25.00',
      reorderMin: 200,
      reorderMax: 600,
      used: -15,
      restock: 100,
      turnoverRate: 2.1,
      category: 'Supplies',
      daysInStock: 60,
      salesVelocity: 'medium',
      spoilageRate: 0,
      isPerishable: false,
    },
  ]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [graphType, setGraphType] = useState<'line' | 'bar' | 'area'>('line');
  const [analyticsConfig, setAnalyticsConfig] = useState({
    category: 'all',
    products: [] as number[],
  });

  const companyName = 'Blackscoop Cafe'; // In real app, fetch from companyId

  const exportToCSV = () => {
    const headers = ['Product Name', 'Description', 'Group Number', 'Brand', 'In Stock', 'Available', 'Cost per Unit', 'Total Cost'];
    const rows = products.map(p => [
      p.name,
      p.description,
      p.groupNumber,
      p.groupName,
      p.quantity,
      p.available ? 'Yes' : 'No',
      p.costPerUnit,
      p.totalCost,
    ]);

    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${companyName}_inventory.csv`;
    a.click();
  };

  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now(),
      name: 'New Product',
      description: '',
      groupNumber: '',
      groupName: '',
      quantity: 0,
      available: true,
      costPerUnit: '$0.00',
      totalCost: '$0.00',
      reorderMin: 10,
      reorderMax: 100,
      used: 0,
      restock: 0,
      turnoverRate: 0,
      category: '',
      daysInStock: 0,
      salesVelocity: 'medium',
      spoilageRate: 0,
      isPerishable: false,
    };
    setProducts([...products, newProduct]);
  };

  // Get unique groups for filter
  const uniqueGroups = ['all', ...new Set(products.map(p => p.groupNumber).filter(Boolean))];

  // Filter products by group
  const filteredProducts = selectedGroup === 'all'
    ? products
    : products.filter(p => p.groupNumber === selectedGroup);

  // Get categories for analytics
  const categories = ['all', ...new Set(products.map(p => p.category).filter(Boolean))];

  // Check if reorder is needed
  const needsReorder = (product: Product) => {
    return product.quantity <= product.reorderMin;
  };

  const getReorderAmount = (product: Product) => {
    if (needsReorder(product)) {
      return product.reorderMax - product.quantity;
    }
    return 0;
  };

  const deleteProduct = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const saveProduct = () => {
    if (!editingProduct) return;
    setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
    setShowEditModal(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/inventory')}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
        >
          <ArrowLeft className="h-5 w-5 text-gray-900 dark:text-white" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl text-gray-900 dark:text-white">{companyName}</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {filteredProducts.length} products • Total value: $8,250.00 • {filteredProducts.filter(needsReorder).length} need reorder
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 flex items-center gap-2"
          >
            {uniqueGroups.map(group => (
              <option key={group} value={group}>
                {group === 'all' ? 'All Groups' : `Group ${group}`}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowAnalytics(true)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 text-gray-700 dark:text-gray-300"
          >
            <BarChart3 className="h-4 w-4" />
            Analytics
          </button>
          <button onClick={exportToCSV} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 text-gray-700 dark:text-gray-300">
            <Download className="h-4 w-4" />
            Export
          </button>
          <label className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 cursor-pointer text-gray-700 dark:text-gray-300">
            <Upload className="h-4 w-4" />
            Upload
            <input type="file" className="hidden" accept=".pdf,.csv,.doc,.docx" />
          </label>
          <button onClick={addProduct} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Product Name</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Description</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Group #</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Brand</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">In Stock</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Reorder Point</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Restock</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Used</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Turnover Rate</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Available</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Cost/Unit</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Total Cost</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-4 py-3 text-gray-900 dark:text-white">{product.name}</td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400 max-w-xs truncate">{product.description || '-'}</td>
                <td className="px-4 py-3 text-gray-900 dark:text-white">{product.groupNumber}</td>
                <td className="px-4 py-3 text-gray-900 dark:text-white">{product.groupName}</td>
                <td className="px-4 py-3">
                  <span className={needsReorder(product) ? 'text-orange-600 font-semibold' : 'text-gray-900 dark:text-white'}>
                    {product.quantity}
                  </span>
                  {needsReorder(product) && (
                    <div className="text-xs text-orange-600">
                      Order {getReorderAmount(product)}
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="text-xs text-gray-500 dark:text-gray-400">min - max</div>
                  <div className="text-gray-900 dark:text-white">{product.reorderMin}</div>
                  <div className="text-gray-900 dark:text-white">{product.reorderMax}</div>
                </td>
                <td className="px-4 py-3 text-green-600">+{product.restock}</td>
                <td className="px-4 py-3 text-red-600">{product.used}</td>
                <td className="px-4 py-3 text-gray-900 dark:text-white">{product.turnoverRate}x</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs ${product.available ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'}`}>
                    {product.available ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-900 dark:text-white">{product.costPerUnit}</td>
                <td className="px-4 py-3 text-gray-900 dark:text-white">{product.totalCost}</td>
                <td className="px-4 py-3 space-x-2">
                  <button
                    onClick={() => {
                      setEditingProduct(product);
                      setShowEditModal(true);
                    }}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {showEditModal && editingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl text-gray-900 dark:text-white mb-4">Edit Product</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Product Name</label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Group Number</label>
                  <input
                    type="text"
                    value={editingProduct.groupNumber}
                    onChange={(e) => setEditingProduct({ ...editingProduct, groupNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Description</label>
                <textarea
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Brand</label>
                  <input
                    type="text"
                    value={editingProduct.groupName}
                    onChange={(e) => setEditingProduct({ ...editingProduct, groupName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Category</label>
                  <input
                    type="text"
                    value={editingProduct.category || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Quantity</label>
                  <input
                    type="number"
                    value={editingProduct.quantity}
                    onChange={(e) => setEditingProduct({ ...editingProduct, quantity: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Restock</label>
                  <input
                    type="number"
                    value={editingProduct.restock}
                    onChange={(e) => setEditingProduct({ ...editingProduct, restock: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Turnover Rate</label>
                  <input
                    type="number"
                    step="0.1"
                    value={editingProduct.turnoverRate}
                    onChange={(e) => setEditingProduct({ ...editingProduct, turnoverRate: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Reorder Min</label>
                  <input
                    type="number"
                    value={editingProduct.reorderMin}
                    onChange={(e) => setEditingProduct({ ...editingProduct, reorderMin: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Reorder Max</label>
                  <input
                    type="number"
                    value={editingProduct.reorderMax}
                    onChange={(e) => setEditingProduct({ ...editingProduct, reorderMax: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Cost per Unit</label>
                  <input
                    type="text"
                    value={editingProduct.costPerUnit}
                    onChange={(e) => setEditingProduct({ ...editingProduct, costPerUnit: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Total Cost</label>
                  <input
                    type="text"
                    value={editingProduct.totalCost}
                    onChange={(e) => setEditingProduct({ ...editingProduct, totalCost: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Used (Negative)</label>
                  <input
                    type="number"
                    value={editingProduct.used}
                    onChange={(e) => setEditingProduct({ ...editingProduct, used: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingProduct.available}
                    onChange={(e) => setEditingProduct({ ...editingProduct, available: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Available for purchase</span>
                </label>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingProduct(null);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={saveProduct}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Modal */}
      {showAnalytics && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-7xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl text-gray-900 dark:text-white">Product Analytics Dashboard</h2>
              <button
                onClick={() => setShowAnalytics(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Analytics Configuration */}
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h3 className="text-sm text-gray-700 dark:text-gray-300 mb-3">Select Data to Analyze</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">Category</label>
                  <select
                    value={analyticsConfig.category}
                    onChange={(e) => setAnalyticsConfig({ ...analyticsConfig, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat === 'all' ? 'All Categories' : cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">Specific Products</label>
                  <div className="flex flex-wrap gap-2 max-h-20 overflow-y-auto p-2 border border-gray-300 dark:border-gray-600 rounded-md">
                    {products
                      .filter(p => analyticsConfig.category === 'all' || p.category === analyticsConfig.category)
                      .map(product => (
                        <label key={product.id} className="flex items-center gap-1 text-xs">
                          <input
                            type="checkbox"
                            checked={analyticsConfig.products.includes(product.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setAnalyticsConfig({
                                  ...analyticsConfig,
                                  products: [...analyticsConfig.products, product.id]
                                });
                              } else {
                                setAnalyticsConfig({
                                  ...analyticsConfig,
                                  products: analyticsConfig.products.filter(id => id !== product.id)
                                });
                              }
                            }}
                            className="rounded"
                          />
                          <span className="text-gray-700 dark:text-gray-300">{product.name}</span>
                        </label>
                      ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">Graph Type</label>
                  <select
                    value={graphType}
                    onChange={(e) => setGraphType(e.target.value as 'line' | 'bar' | 'area')}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md"
                  >
                    <option value="line">Line Chart</option>
                    <option value="bar">Bar Chart</option>
                    <option value="area">Area Chart</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Analytics Display */}
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="text-sm text-blue-600 dark:text-blue-400 mb-1">Total Purchases</h4>
                  <p className="text-2xl text-gray-900 dark:text-white">45</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Last 30 days • +12%</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="text-sm text-green-600 dark:text-green-400 mb-1">Total Restocked</h4>
                  <p className="text-2xl text-gray-900 dark:text-white">+210 units</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">This month</p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                  <h4 className="text-sm text-red-600 dark:text-red-400 mb-1">Total Used</h4>
                  <p className="text-2xl text-gray-900 dark:text-white">-90 units</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">This month</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="text-sm text-purple-600 dark:text-purple-400 mb-1">Avg Turnover Rate</h4>
                  <p className="text-2xl text-gray-900 dark:text-white">3.3x</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Per month</p>
                </div>
              </div>

              {/* Inventory In/Out Graph */}
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg text-gray-900 dark:text-white">Inventory Flow - In vs Out</h3>
                  <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded"></div>
                      <span className="text-gray-700 dark:text-gray-300">Restocked (In)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded"></div>
                      <span className="text-gray-700 dark:text-gray-300">Used (Out)</span>
                    </div>
                  </div>
                </div>
                {graphType === 'line' && (
                  <div className="space-y-4">
                    {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, idx) => {
                      const inData = [52, 68, 55, 75][idx];
                      const outData = [20, 25, 18, 27][idx];
                      return (
                        <div key={week} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700 dark:text-gray-300">{week}</span>
                            <div className="flex gap-4">
                              <span className="text-green-600">+{inData}</span>
                              <span className="text-red-600">-{outData}</span>
                              <span className="text-gray-900 dark:text-white font-semibold">Net: +{inData - outData}</span>
                            </div>
                          </div>
                          <div className="relative h-8 bg-gray-100 dark:bg-gray-600 rounded-full overflow-hidden">
                            <div
                              className="absolute left-0 h-full bg-green-500 opacity-60"
                              style={{ width: `${(inData / 100) * 100}%` }}
                            ></div>
                            <div
                              className="absolute left-0 h-full bg-red-500 opacity-60"
                              style={{ width: `${(outData / 100) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                {graphType === 'bar' && (
                  <div className="flex items-end justify-around h-64 gap-4">
                    {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, idx) => {
                      const inData = [52, 68, 55, 75][idx];
                      const outData = [20, 25, 18, 27][idx];
                      return (
                        <div key={week} className="flex-1 flex flex-col items-center gap-2">
                          <div className="w-full flex gap-2 items-end justify-center h-full">
                            <div className="flex-1 flex flex-col items-center">
                              <div
                                className="w-full bg-green-500 rounded-t"
                                style={{ height: `${(inData / 100) * 100}%` }}
                              ></div>
                              <span className="text-xs text-green-600 mt-1">+{inData}</span>
                            </div>
                            <div className="flex-1 flex flex-col items-center">
                              <div
                                className="w-full bg-red-500 rounded-t"
                                style={{ height: `${(outData / 100) * 100}%` }}
                              ></div>
                              <span className="text-xs text-red-600 mt-1">-{outData}</span>
                            </div>
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-400">{week}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
                {graphType === 'area' && (
                  <div className="space-y-4">
                    {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, idx) => {
                      const inData = [52, 68, 55, 75][idx];
                      const outData = [20, 25, 18, 27][idx];
                      const netData = inData - outData;
                      return (
                        <div key={week} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700 dark:text-gray-300 font-medium">{week}</span>
                            <span className="text-gray-900 dark:text-white font-semibold">Net Flow: +{netData} units</span>
                          </div>
                          <div className="h-12 flex items-end gap-1">
                            <div
                              className="bg-gradient-to-t from-green-500 to-green-300 rounded-t flex-1"
                              style={{ height: `${(inData / 100) * 100}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                            <span>In: {inData}</span>
                            <span>Out: {outData}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Demand Over Time Chart */}
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                <h3 className="text-lg text-gray-900 dark:text-white mb-4">Demand Over Time</h3>
                <div className="space-y-3">
                  {['January', 'February', 'March', 'April'].map((month, idx) => {
                    const value = [85, 110, 95, 125][idx];
                    return (
                      <div key={month}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-700 dark:text-gray-300">{month}</span>
                          <span className="text-gray-900 dark:text-white font-semibold">{value} units</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(value / 150) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Product Breakdown */}
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                <h3 className="text-lg text-gray-900 dark:text-white mb-4">Product Breakdown</h3>
                <div className="space-y-2">
                  {products
                    .filter(p =>
                      (analyticsConfig.category === 'all' || p.category === analyticsConfig.category) &&
                      (analyticsConfig.products.length === 0 || analyticsConfig.products.includes(p.id))
                    )
                    .map(product => (
                      <div key={product.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-600 rounded">
                        <div>
                          <p className="text-sm text-gray-900 dark:text-white font-medium">{product.name}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{product.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-900 dark:text-white font-semibold">{product.totalCost}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{product.quantity} units in stock</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Cost Analysis */}
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                <h3 className="text-lg text-gray-900 dark:text-white mb-4">Cost Analysis</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Average Cost per Unit</p>
                    <p className="text-xl text-gray-900 dark:text-white font-semibold">$8.92</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Inventory Value</p>
                    <p className="text-xl text-gray-900 dark:text-white font-semibold">$8,775.00</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Items Used (30 days)</p>
                    <p className="text-xl text-red-600 font-semibold">-90 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Reorder Needed</p>
                    <p className="text-xl text-orange-600 font-semibold">{products.filter(needsReorder).length} items</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Restock Cost</p>
                    <p className="text-xl text-green-600 font-semibold">$1,875.00</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Avg Turnover Time</p>
                    <p className="text-xl text-gray-900 dark:text-white font-semibold">9 days</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Stock Efficiency</p>
                    <p className="text-xl text-blue-600 font-semibold">87%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Carrying Cost</p>
                    <p className="text-xl text-gray-900 dark:text-white font-semibold">$263.25</p>
                  </div>
                </div>
              </div>

              {/* Detailed Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Stock Levels Over Time */}
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                  <h3 className="text-lg text-gray-900 dark:text-white mb-4">Stock Levels Trend</h3>
                  <div className="space-y-3">
                    {products
                      .filter(p =>
                        (analyticsConfig.category === 'all' || p.category === analyticsConfig.category) &&
                        (analyticsConfig.products.length === 0 || analyticsConfig.products.includes(p.id))
                      )
                      .map(product => {
                        const percentage = (product.quantity / product.reorderMax) * 100;
                        return (
                          <div key={product.id}>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-gray-700 dark:text-gray-300">{product.name}</span>
                              <span className="text-gray-900 dark:text-white font-semibold">
                                {product.quantity}/{product.reorderMax}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  percentage < 30
                                    ? 'bg-red-500'
                                    : percentage < 60
                                    ? 'bg-orange-500'
                                    : 'bg-green-500'
                                }`}
                                style={{ width: `${Math.min(percentage, 100)}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Turnover Rate Analysis */}
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                  <h3 className="text-lg text-gray-900 dark:text-white mb-4">Turnover Rate Comparison</h3>
                  <div className="space-y-4">
                    {products
                      .filter(p =>
                        (analyticsConfig.category === 'all' || p.category === analyticsConfig.category) &&
                        (analyticsConfig.products.length === 0 || analyticsConfig.products.includes(p.id))
                      )
                      .map(product => (
                        <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-600 rounded">
                          <div className="flex-1">
                            <p className="text-sm text-gray-900 dark:text-white font-medium">{product.name}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {product.used < 0 ? Math.abs(product.used) : 0} units used
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg text-purple-600 font-semibold">{product.turnoverRate}x</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">per month</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              {/* Purchase History */}
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                <h3 className="text-lg text-gray-900 dark:text-white mb-4">Purchase History Summary</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 text-left text-xs text-gray-500 dark:text-gray-400">Month</th>
                        <th className="px-4 py-2 text-left text-xs text-gray-500 dark:text-gray-400">Purchases</th>
                        <th className="px-4 py-2 text-left text-xs text-gray-500 dark:text-gray-400">Units Bought</th>
                        <th className="px-4 py-2 text-left text-xs text-gray-500 dark:text-gray-400">Total Cost</th>
                        <th className="px-4 py-2 text-left text-xs text-gray-500 dark:text-gray-400">Avg Unit Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                      {['April 2026', 'March 2026', 'February 2026', 'January 2026'].map((month, idx) => {
                        const purchases = [12, 15, 10, 13][idx];
                        const units = [210, 245, 180, 195][idx];
                        const cost = [1875, 2188, 1610, 1740][idx];
                        return (
                          <tr key={month} className="hover:bg-gray-50 dark:hover:bg-gray-600">
                            <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{month}</td>
                            <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{purchases}</td>
                            <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{units}</td>
                            <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">${cost.toLocaleString()}.00</td>
                            <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">${(cost / units).toFixed(2)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 1. STOCK LEVEL MONITORING */}
              <div className="space-y-6">
                <h2 className="text-xl text-gray-900 dark:text-white font-semibold border-b border-gray-300 dark:border-gray-600 pb-2">
                  1. Stock Level Monitoring
                </h2>

                {/* Current Stock vs Reorder Point Chart */}
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                  <h3 className="text-lg text-gray-900 dark:text-white mb-4">Current Stock vs. Reorder Point</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Live inventory levels against minimum thresholds - alerts before running out of critical goods
                  </p>
                  <div className="space-y-4">
                    {products
                      .filter(p =>
                        (analyticsConfig.category === 'all' || p.category === analyticsConfig.category) &&
                        (analyticsConfig.products.length === 0 || analyticsConfig.products.includes(p.id))
                      )
                      .map(product => {
                        const stockPercentage = (product.quantity / product.reorderMax) * 100;
                        const isLow = product.quantity <= product.reorderMin;
                        return (
                          <div key={product.id} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-900 dark:text-white font-medium">{product.name}</span>
                              <div className="flex items-center gap-4">
                                <span className="text-xs text-gray-600 dark:text-gray-400">
                                  Min: {product.reorderMin}
                                </span>
                                <span className={`text-sm font-semibold ${isLow ? 'text-red-600' : 'text-green-600'}`}>
                                  {product.quantity} / {product.reorderMax}
                                </span>
                              </div>
                            </div>
                            <div className="relative h-8 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                              {/* Reorder point marker */}
                              <div
                                className="absolute top-0 bottom-0 w-1 bg-orange-500"
                                style={{ left: `${(product.reorderMin / product.reorderMax) * 100}%` }}
                              ></div>
                              {/* Current stock */}
                              <div
                                className={`h-full ${
                                  isLow ? 'bg-red-500' : stockPercentage < 60 ? 'bg-orange-500' : 'bg-green-500'
                                }`}
                                style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                              ></div>
                            </div>
                            {isLow && (
                              <p className="text-xs text-red-600 font-semibold">
                                ⚠️ Below reorder point! Order {product.reorderMax - product.quantity} units to restock
                              </p>
                            )}
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Inventory Aging Chart */}
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                  <h3 className="text-lg text-gray-900 dark:text-white mb-4">Inventory Aging Analysis</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    How long items have been in stock - critical for perishable goods to prevent spoilage
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products
                      .filter(p =>
                        (analyticsConfig.category === 'all' || p.category === analyticsConfig.category) &&
                        (analyticsConfig.products.length === 0 || analyticsConfig.products.includes(p.id))
                      )
                      .sort((a, b) => (b.daysInStock || 0) - (a.daysInStock || 0))
                      .map(product => {
                        const days = product.daysInStock || 0;
                        const colorClass =
                          days > 30 ? 'bg-red-500' :
                          days > 14 ? 'bg-orange-500' :
                          days > 7 ? 'bg-yellow-500' :
                          'bg-green-500';
                        return (
                          <div key={product.id} className="p-4 bg-gray-50 dark:bg-gray-600 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <p className="text-sm text-gray-900 dark:text-white font-medium">{product.name}</p>
                              {product.isPerishable && (
                                <span className="text-xs bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 px-2 py-1 rounded">
                                  Perishable
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full ${colorClass}`}></div>
                              <span className="text-lg text-gray-900 dark:text-white font-semibold">{days} days</span>
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                              {product.quantity} units in stock
                            </p>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>

              {/* 2. DEMAND & SALES TRENDS */}
              <div className="space-y-6">
                <h2 className="text-xl text-gray-900 dark:text-white font-semibold border-b border-gray-300 dark:border-gray-600 pb-2">
                  2. Demand & Sales Trends
                </h2>

                {/* Demand Forecasting */}
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                  <h3 className="text-lg text-gray-900 dark:text-white mb-4">Demand Forecasting</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Projects future demand based on turnover patterns - order the right quantities ahead of time
                  </p>
                  <div className="space-y-6">
                    {products
                      .filter(p =>
                        (analyticsConfig.category === 'all' || p.category === analyticsConfig.category) &&
                        (analyticsConfig.products.length === 0 || analyticsConfig.products.includes(p.id))
                      )
                      .slice(0, 3)
                      .map(product => {
                        const historicalData = [
                          { month: 'Jan', actual: 80 },
                          { month: 'Feb', actual: 95 },
                          { month: 'Mar', actual: 88 },
                          { month: 'Apr', actual: 110 },
                          { month: 'May', forecast: 115, trend: 'up' },
                          { month: 'Jun', forecast: 125, trend: 'up' },
                        ];
                        return (
                          <div key={product.id} className="space-y-3">
                            <h4 className="text-sm text-gray-900 dark:text-white font-medium">{product.name}</h4>
                            <div className="grid grid-cols-6 gap-2 items-end h-32">
                              {historicalData.map((data, idx) => {
                                const value = data.actual || data.forecast || 0;
                                const height = (value / 130) * 100;
                                return (
                                  <div key={idx} className="flex flex-col items-center gap-1">
                                    <div className="w-full flex flex-col items-center justify-end h-full">
                                      <span className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                                        {value}
                                      </span>
                                      <div
                                        className={`w-full rounded-t ${
                                          data.forecast ? 'bg-blue-300 border-2 border-blue-500 border-dashed' : 'bg-blue-600'
                                        }`}
                                        style={{ height: `${height}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-xs text-gray-600 dark:text-gray-400">{data.month}</span>
                                  </div>
                                );
                              })}
                            </div>
                            <div className="flex items-center gap-4 text-xs">
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-blue-600 rounded"></div>
                                <span className="text-gray-600 dark:text-gray-400">Actual</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-blue-300 border-2 border-blue-500 border-dashed rounded"></div>
                                <span className="text-gray-600 dark:text-gray-400">Forecast</span>
                              </div>
                              <span className="text-green-600">↗ Trending up 14%</span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Fast vs Slow-Moving Items */}
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                  <h3 className="text-lg text-gray-900 dark:text-white mb-4">Sales Velocity Ranking</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Products ranked by sales velocity - know what to prioritize or discount
                  </p>
                  <div className="space-y-2">
                    {products
                      .filter(p =>
                        (analyticsConfig.category === 'all' || p.category === analyticsConfig.category) &&
                        (analyticsConfig.products.length === 0 || analyticsConfig.products.includes(p.id))
                      )
                      .sort((a, b) => (b.turnoverRate || 0) - (a.turnoverRate || 0))
                      .map((product, idx) => {
                        const velocityColor =
                          product.salesVelocity === 'fast' ? 'text-green-600' :
                          product.salesVelocity === 'medium' ? 'text-yellow-600' :
                          'text-red-600';
                        const velocityBg =
                          product.salesVelocity === 'fast' ? 'bg-green-100 dark:bg-green-900/20' :
                          product.salesVelocity === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                          'bg-red-100 dark:bg-red-900/20';
                        return (
                          <div key={product.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-600 rounded-lg">
                            <div className="text-2xl text-gray-400 dark:text-gray-500 font-bold w-8">
                              #{idx + 1}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-900 dark:text-white font-medium">{product.name}</p>
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                Turnover: {product.turnoverRate}x/month • {Math.abs(product.used || 0)} units sold
                              </p>
                            </div>
                            <div className={`px-3 py-1 ${velocityBg} rounded-full`}>
                              <span className={`text-sm font-semibold ${velocityColor}`}>
                                {product.salesVelocity?.toUpperCase()}
                              </span>
                            </div>
                            <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-600"
                                style={{ width: `${Math.min((product.turnoverRate / 10) * 100, 100)}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>

              {/* 3. WASTE & LOSS TRACKING */}
              <div className="space-y-6">
                <h2 className="text-xl text-gray-900 dark:text-white font-semibold border-b border-gray-300 dark:border-gray-600 pb-2">
                  3. Waste & Loss Tracking
                </h2>

                {/* Spoilage & Waste Rate */}
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                  <h3 className="text-lg text-gray-900 dark:text-white mb-4">Spoilage & Waste Rate Over Time</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Percentage of goods lost to spoilage per week/month - critical for perishable inventory
                  </p>

                  {/* Overall waste metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <p className="text-sm text-red-600 dark:text-red-400 mb-1">Total Waste (Month)</p>
                      <p className="text-2xl text-gray-900 dark:text-white font-semibold">42 units</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">~$378 value lost</p>
                    </div>
                    <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <p className="text-sm text-orange-600 dark:text-orange-400 mb-1">Avg Waste Rate</p>
                      <p className="text-2xl text-gray-900 dark:text-white font-semibold">3.2%</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Down 0.8% from last month</p>
                    </div>
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <p className="text-sm text-yellow-600 dark:text-yellow-400 mb-1">At-Risk Items</p>
                      <p className="text-2xl text-gray-900 dark:text-white font-semibold">
                        {products.filter(p => (p.daysInStock || 0) > 14 && p.isPerishable).length}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Items aging beyond 14 days</p>
                    </div>
                  </div>

                  {/* Weekly spoilage trend */}
                  <div className="space-y-3">
                    <h4 className="text-sm text-gray-700 dark:text-gray-300 font-medium">Weekly Spoilage Trend</h4>
                    {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, idx) => {
                      const wastePct = [4.2, 3.8, 2.9, 2.5][idx];
                      const wasteUnits = [15, 13, 10, 9][idx];
                      return (
                        <div key={week} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700 dark:text-gray-300">{week}</span>
                            <div className="flex gap-4">
                              <span className="text-red-600">{wasteUnits} units</span>
                              <span className="text-gray-900 dark:text-white font-semibold">{wastePct}%</span>
                            </div>
                          </div>
                          <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-red-500 to-red-600"
                              style={{ width: `${(wastePct / 5) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Per-product spoilage */}
                  <div className="mt-6">
                    <h4 className="text-sm text-gray-700 dark:text-gray-300 font-medium mb-3">Spoilage by Product</h4>
                    <div className="space-y-2">
                      {products
                        .filter(p => p.isPerishable &&
                          (analyticsConfig.category === 'all' || p.category === analyticsConfig.category) &&
                          (analyticsConfig.products.length === 0 || analyticsConfig.products.includes(p.id))
                        )
                        .sort((a, b) => (b.spoilageRate || 0) - (a.spoilageRate || 0))
                        .map(product => (
                          <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-600 rounded">
                            <div className="flex-1">
                              <p className="text-sm text-gray-900 dark:text-white">{product.name}</p>
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                {product.daysInStock} days in stock
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-lg text-red-600 font-semibold">{product.spoilageRate}%</p>
                              <p className="text-xs text-gray-600 dark:text-gray-400">waste rate</p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. FINANCIAL & COST INSIGHTS */}
              <div className="space-y-6">
                <h2 className="text-xl text-gray-900 dark:text-white font-semibold border-b border-gray-300 dark:border-gray-600 pb-2">
                  4. Financial & Cost Insights
                </h2>

                {/* Inventory Turnover Ratio Trend */}
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600">
                  <h3 className="text-lg text-gray-900 dark:text-white mb-4">Inventory Turnover Ratio Trend</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    How quickly stock is being sold and replaced over time - key indicator of business health
                  </p>

                  {/* Summary metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">Current Ratio</p>
                      <p className="text-2xl text-gray-900 dark:text-white font-semibold">3.8x</p>
                      <p className="text-xs text-green-600 mt-1">↗ +0.4 from last month</p>
                    </div>
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm text-green-600 dark:text-green-400 mb-1">Days to Sell</p>
                      <p className="text-2xl text-gray-900 dark:text-white font-semibold">9.5 days</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Average across inventory</p>
                    </div>
                    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <p className="text-sm text-purple-600 dark:text-purple-400 mb-1">Revenue/Inventory</p>
                      <p className="text-2xl text-gray-900 dark:text-white font-semibold">$42K</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Monthly average</p>
                    </div>
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <p className="text-sm text-yellow-600 dark:text-yellow-400 mb-1">Holding Cost</p>
                      <p className="text-2xl text-gray-900 dark:text-white font-semibold">$1.2K</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Per month</p>
                    </div>
                  </div>

                  {/* Turnover trend chart */}
                  <div className="space-y-3">
                    <h4 className="text-sm text-gray-700 dark:text-gray-300 font-medium">6-Month Turnover Trend</h4>
                    <div className="grid grid-cols-6 gap-2 items-end h-40">
                      {[
                        { month: 'Nov', ratio: 2.8 },
                        { month: 'Dec', ratio: 3.1 },
                        { month: 'Jan', ratio: 3.3 },
                        { month: 'Feb', ratio: 3.0 },
                        { month: 'Mar', ratio: 3.4 },
                        { month: 'Apr', ratio: 3.8 },
                      ].map((data, idx) => {
                        const height = (data.ratio / 5) * 100;
                        const isGrowing = idx > 0 && data.ratio > [2.8, 3.1, 3.3, 3.0, 3.4, 3.8][idx - 1];
                        return (
                          <div key={idx} className="flex flex-col items-center gap-1">
                            <div className="w-full flex flex-col items-center justify-end h-full">
                              <span className={`text-xs font-semibold mb-1 ${isGrowing ? 'text-green-600' : 'text-gray-600 dark:text-gray-400'}`}>
                                {data.ratio}x
                              </span>
                              <div
                                className={`w-full rounded-t ${isGrowing ? 'bg-green-500' : 'bg-blue-500'}`}
                                style={{ height: `${height}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-600 dark:text-gray-400">{data.month}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-green-500 rounded"></div>
                        <span className="text-gray-600 dark:text-gray-400">Improving</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-blue-500 rounded"></div>
                        <span className="text-gray-600 dark:text-gray-400">Stable/Declining</span>
                      </div>
                      <span className="text-green-600 ml-auto">Target: 4.0x+ • Current: 3.8x (95%)</span>
                    </div>
                  </div>

                  {/* Category breakdown */}
                  <div className="mt-6">
                    <h4 className="text-sm text-gray-700 dark:text-gray-300 font-medium mb-3">Turnover by Category</h4>
                    <div className="space-y-2">
                      {['Coffee Beans', 'Dairy', 'Equipment', 'Supplies'].map((cat, idx) => {
                        const ratio = [5.2, 8.5, 1.2, 2.3][idx];
                        return (
                          <div key={cat} className="flex items-center gap-4">
                            <span className="text-sm text-gray-900 dark:text-white w-32">{cat}</span>
                            <div className="flex-1 h-8 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-end pr-3"
                                style={{ width: `${Math.min((ratio / 10) * 100, 100)}%` }}
                              >
                                <span className="text-xs text-white font-semibold">{ratio}x</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
