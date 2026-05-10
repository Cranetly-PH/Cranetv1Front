import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Building2, Plus, ChevronRight, Package } from 'lucide-react';

interface Company {
  id: number;
  name: string;
  totalProducts: number;
  totalValue: string;
  logo?: string;
}

export function InventoryCompanies() {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState<Company[]>([
    {
      id: 1,
      name: 'Blackscoop Cafe',
      totalProducts: 12,
      totalValue: '$125,450.00',
    },
    {
      id: 2,
      name: 'IKEA',
      totalProducts: 24,
      totalValue: '$562,500.00',
    },
    {
      id: 3,
      name: 'TechSupplies Co.',
      totalProducts: 8,
      totalValue: '$89,200.00',
    },
  ]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCompanyName, setNewCompanyName] = useState('');

  const handleAddCompany = () => {
    if (!newCompanyName.trim()) return;
    const newCompany: Company = {
      id: Date.now(),
      name: newCompanyName,
      totalProducts: 0,
      totalValue: '$0.00',
    };
    setCompanies([...companies, newCompany]);
    setNewCompanyName('');
    setShowAddModal(false);
  };

  const handleDeleteCompany = (id: number) => {
    if (window.confirm('Are you sure you want to delete this company and all its products?')) {
      setCompanies(companies.filter(c => c.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900 dark:text-white">Inventory Management</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Manage your companies and their products
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Company
        </button>
      </div>

      {companies.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
          <Building2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg text-gray-900 dark:text-white mb-2">No Companies Yet</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Get started by adding your first company or business
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Add Company
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <div
              key={company.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden group cursor-pointer"
              onClick={() => navigate(`/inventory/${company.id}`)}
            >
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg text-gray-900 dark:text-white">{company.name}</h3>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Products
                    </span>
                    <span className="text-gray-900 dark:text-white">{company.totalProducts}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Total Value</span>
                    <span className="text-green-600 font-medium">{company.totalValue}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 px-6 py-3 flex justify-between items-center border-t border-gray-200 dark:border-gray-600">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/inventory/${company.id}`);
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Manage Products
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteCompany(company.id);
                  }}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Company Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl text-gray-900 dark:text-white mb-4">Add New Company</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Company Name</label>
                <input
                  type="text"
                  value={newCompanyName}
                  onChange={(e) => setNewCompanyName(e.target.value)}
                  placeholder="Enter company name"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setNewCompanyName('');
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddCompany}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Company
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
