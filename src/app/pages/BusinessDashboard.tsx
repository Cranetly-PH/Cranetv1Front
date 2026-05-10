import { useState } from 'react';
import { Plus, Clock, CheckCircle, XCircle, Package } from 'lucide-react';
import { CreateRequestModal } from '../components/CreateRequestModal';

interface Request {
  id: number;
  productName: string;
  description: string;
  quantity: number;
  budget: string;
  deadline: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  offers: number;
  createdAt: string;
}

export function BusinessDashboard() {
  const [requests, setRequests] = useState<Request[]>([
    {
      id: 1,
      productName: 'Industrial Steel Beams',
      description: 'Need 450 units of grade A steel beams for construction project',
      quantity: 450,
      budget: '$562,500',
      deadline: '2026-05-15',
      status: 'in-progress',
      offers: 3,
      createdAt: '2026-04-20',
    },
    {
      id: 2,
      productName: 'Office Furniture Set',
      description: 'Complete office furniture for 50 workstations',
      quantity: 50,
      budget: '$125,000',
      deadline: '2026-05-30',
      status: 'pending',
      offers: 1,
      createdAt: '2026-04-22',
    },
  ]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = [
    { label: 'Active Requests', value: requests.filter(r => r.status !== 'completed').length, icon: Package },
    { label: 'Total Offers', value: requests.reduce((sum, r) => sum + r.offers, 0), icon: CheckCircle },
    { label: 'Completed', value: requests.filter(r => r.status === 'completed').length, icon: CheckCircle },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900 dark:text-white">Business Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Manage your supply requests and procurement
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Post Request
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl text-gray-900 dark:text-white mt-1">{stat.value}</p>
              </div>
              <stat.icon className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        ))}
      </div>

      {/* Requests */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg text-gray-900 dark:text-white">My Requests</h2>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {requests.map((request) => (
            <div key={request.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg text-gray-900 dark:text-white mb-1">{request.productName}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{request.description}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(request.status)}`}>
                  {request.status.replace('-', ' ')}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Quantity</p>
                  <p className="text-gray-900 dark:text-white">{request.quantity} units</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Budget</p>
                  <p className="text-gray-900 dark:text-white">{request.budget}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Deadline</p>
                  <p className="text-gray-900 dark:text-white">{request.deadline}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Offers Received</p>
                  <p className="text-blue-600 font-medium">{request.offers} offers</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                  View Offers ({request.offers})
                </button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300">
                  Edit Request
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CreateRequestModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </div>
  );
}
