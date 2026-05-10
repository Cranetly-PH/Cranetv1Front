import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit, Trash2, Package, Building2, ChevronDown, ChevronRight, Upload, Download, BarChart3, FileText } from 'lucide-react';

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
  category: string;
}

interface Category {
  id: number;
  name: string;
  products: Product[];
  isExpanded: boolean;
  totalValue: string;
}

export function Inventory() {
  const { user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([
    {
      id: 1,
      name: 'Coffee',
      isExpanded: true,
      totalValue: '$125,450.00',
      products: [
        {
          id: 1,
          name: 'Arabica Beans',
          description: 'Premium grade Arabica coffee beans',
          groupNumber: 'CF-001',
          groupName: 'Colombian Supreme',
          quantity: 450,
          available: true,
          costPerUnit: '$12.50',
          totalCost: '$5,625.00',
          category: 'Coffee'
        },
        {
          id: 2,
          name: 'Robusta Beans',
          description: 'Strong Robusta coffee beans',
          groupNumber: 'CF-002',
          groupName: 'Vietnamese Bold',
          quantity: 300,
          available: true,
          costPerUnit: '$8.75',
          totalCost: '$2,625.00',
          category: 'Coffee'
        },
      ],
    },
    {
      id: 2,
      name: 'Construction Materials',
      isExpanded: false,
      totalValue: '$562,500.00',
      products: [
        {
          id: 3,
          name: 'Steel Beams',
          description: 'Industrial grade steel beams',
          groupNumber: 'CM-001',
          groupName: 'MetalWorks Pro',
          quantity: 450,
          available: true,
          costPerUnit: '$1,250.00',
          totalCost: '$562,500.00',
          category: 'Construction Materials'
        },
      ],
    },
  ]);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showAnalytics, setShowAnalytics] = useState<number | null>(null);

  const toggleCategory = (categoryId: number) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId ? { ...cat, isExpanded: !cat.isExpanded } : cat
    ));
  };

  const addCategory = () => {
    if (!newCategoryName.trim()) return;
    const newCategory: Category = {
      id: Date.now(),
      name: newCategoryName,
      isExpanded: true,
      products: [],
    };
    setCategories([...categories, newCategory]);
    setNewCategoryName('');
    setShowAddCategory(false);
  };

  const deleteCategory = (categoryId: number) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter(cat => cat.id !== categoryId));
    }
  };

  const addProduct = (categoryId: number) => {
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
      category: categories.find(c => c.id === categoryId)?.name || '',
    };
    setCategories(categories.map(cat =>
      cat.id === categoryId
        ? { ...cat, products: [...cat.products, newProduct] }
        : cat
    ));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      alert(`File "${file.name}" uploaded successfully!`);
    }
  };

  const exportToCSV = (categoryId: number) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return;

    const headers = ['Product Name', 'Description', 'Group Number', 'Group Name', 'In Stock', 'Available', 'Cost per Unit', 'Total Cost'];
    const rows = category.products.map(p => [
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
    a.download = `${category.name}_inventory.csv`;
    a.click();
  };

  const deleteProduct = (categoryId: number, productId: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setCategories(categories.map(cat =>
        cat.id === categoryId
          ? { ...cat, products: cat.products.filter(p => p.id !== productId) }
          : cat
      ));
    }
  };

  const openEditModal = (product: Product) => {
    setEditingProduct({ ...product });
    setShowEditModal(true);
  };

  const saveProduct = () => {
    if (!editingProduct) return;
    setCategories(categories.map(cat => ({
      ...cat,
      products: cat.products.map(p =>
        p.id === editingProduct.id ? editingProduct : p
      ),
    })));
    setShowEditModal(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900">Inventory Management</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your product categories and inventory
          </p>
        </div>
        <button
          onClick={() => setShowAddCategory(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {showAddCategory && (
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm text-gray-900 mb-3">New Category</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Category name"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={addCategory}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Add
            </button>
            <button
              onClick={() => {
                setShowAddCategory(false);
                setNewCategoryName('');
              }}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category.id} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="flex items-center gap-2 text-lg text-gray-900 hover:text-blue-600"
                >
                  {category.isExpanded ? (
                    <ChevronDown className="h-5 w-5" />
                  ) : (
                    <ChevronRight className="h-5 w-5" />
                  )}
                  <Building2 className="h-5 w-5" />
                  {category.name}
                  <span className="text-sm text-gray-500">({category.products.length})</span>
                  <span className="text-sm text-green-600 ml-2">Total: {category.totalValue}</span>
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowAnalytics(showAnalytics === category.id ? null : category.id)}
                    className="px-3 py-1 bg-purple-600 text-white rounded text-sm hover:bg-purple-700 flex items-center gap-1"
                  >
                    <BarChart3 className="h-4 w-4" />
                    Analytics
                  </button>
                  <button
                    onClick={() => exportToCSV(category.id)}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 flex items-center gap-1"
                  >
                    <Download className="h-4 w-4" />
                    Export
                  </button>
                  <label className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700 flex items-center gap-1 cursor-pointer">
                    <Upload className="h-4 w-4" />
                    Upload
                    <input type="file" onChange={handleFileUpload} className="hidden" accept=".pdf,.doc,.docx,.csv" />
                  </label>
                  <button
                    onClick={() => addProduct(category.id)}
                    className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 flex items-center gap-1"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>
                  <button
                    onClick={() => deleteCategory(category.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 flex items-center gap-1"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </div>
              {showAnalytics === category.id && (
                <div className="mt-3 grid grid-cols-3 gap-4 bg-white p-4 rounded">
                  <div className="text-center">
                    <div className="text-2xl text-blue-600">{category.products.length}</div>
                    <div className="text-xs text-gray-600">Total Products</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-green-600">
                      {category.products.reduce((sum, p) => sum + p.quantity, 0)}
                    </div>
                    <div className="text-xs text-gray-600">Total Units</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-purple-600">{category.totalValue}</div>
                    <div className="text-xs text-gray-600">Total Value</div>
                  </div>
                </div>
              )}
            </div>

            {category.isExpanded && (
              <div className="overflow-x-auto">
                {category.products.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <Package className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                    <p>No products in this category</p>
                  </div>
                ) : (
                  <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs text-gray-500 uppercase">Product Name</th>
                        <th className="px-4 py-3 text-left text-xs text-gray-500 uppercase">Description</th>
                        <th className="px-4 py-3 text-left text-xs text-gray-500 uppercase">Group #</th>
                        <th className="px-4 py-3 text-left text-xs text-gray-500 uppercase">Brand</th>
                        <th className="px-4 py-3 text-left text-xs text-gray-500 uppercase">In Stock</th>
                        <th className="px-4 py-3 text-left text-xs text-gray-500 uppercase">Available</th>
                        <th className="px-4 py-3 text-left text-xs text-gray-500 uppercase">Cost/Unit</th>
                        <th className="px-4 py-3 text-left text-xs text-gray-500 uppercase">Total Cost</th>
                        <th className="px-4 py-3 text-left text-xs text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {category.products.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-900">{product.name}</td>
                          <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{product.description || '-'}</td>
                          <td className="px-4 py-3 text-gray-900">{product.groupNumber}</td>
                          <td className="px-4 py-3 text-gray-900">{product.groupName}</td>
                          <td className="px-4 py-3">
                            <span className={product.quantity < 100 ? 'text-orange-600' : 'text-gray-900'}>
                              {product.quantity}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs ${product.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {product.available ? 'Yes' : 'No'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-900">{product.costPerUnit}</td>
                          <td className="px-4 py-3 text-gray-900">{product.totalCost}</td>
                          <td className="px-4 py-3 space-x-2">
                            <button
                              onClick={() => openEditModal(product)}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => deleteProduct(category.id, product.id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {showEditModal && editingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl text-gray-900 mb-4">Edit Product</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Product Name</label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Group Number</label>
                  <input
                    type="text"
                    value={editingProduct.groupNumber}
                    onChange={(e) => setEditingProduct({ ...editingProduct, groupNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Description</label>
                <textarea
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Brand / Group Name</label>
                  <input
                    type="text"
                    value={editingProduct.groupName}
                    onChange={(e) => setEditingProduct({ ...editingProduct, groupName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">In Stock</label>
                  <input
                    type="number"
                    value={editingProduct.quantity}
                    onChange={(e) => setEditingProduct({ ...editingProduct, quantity: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Cost per Unit</label>
                  <input
                    type="text"
                    value={editingProduct.costPerUnit}
                    onChange={(e) => setEditingProduct({ ...editingProduct, costPerUnit: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Total Cost</label>
                  <input
                    type="text"
                    value={editingProduct.totalCost}
                    onChange={(e) => setEditingProduct({ ...editingProduct, totalCost: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  <span className="text-sm text-gray-700">Available for purchase</span>
                </label>
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={saveProduct}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingProduct(null);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
