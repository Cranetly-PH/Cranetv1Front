import { useState } from 'react';
import { Truck, MapPin, Clock, CheckCircle } from 'lucide-react';

interface Transaction {
  id: number;
  orderId: string;
  business: string;
  supplier: string;
  productName: string;
  pickupLocation: string;
  deliveryLocation: string;
  status: 'available' | 'assigned' | 'in-transit' | 'delivered';
  deadline: string;
  distance: string;
  value: string;
}

export function LogisticsDashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 1,
      orderId: 'ORD-2024-001',
      business: 'TechCorp Industries',
      supplier: 'Steel Solutions Inc.',
      productName: 'Industrial Steel Beams',
      pickupLocation: 'Pittsburgh, PA',
      deliveryLocation: 'New York, NY',
      status: 'available',
      deadline: '2026-05-15',
      distance: '370 miles',
      value: '$562,500',
    },
    {
      id: 2,
      orderId: 'ORD-2024-002',
      business: 'Modern Office Solutions',
      supplier: 'ComfortSpace Ltd.',
      productName: 'Office Furniture Set',
      pickupLocation: 'Chicago, IL',
      deliveryLocation: 'New York, NY',
      status: 'in-transit',
      deadline: '2026-05-20',
      distance: '790 miles',
      value: '$125,000',
    },
    {
      id: 3,
      orderId: 'ORD-2024-003',
      business: 'GreenGrow Farms',
      supplier: 'EcoFarm Solutions',
      productName: 'Organic Fertilizer',
      pickupLocation: 'Austin, TX',
      deliveryLocation: 'Dallas, TX',
      status: 'available',
      deadline: '2026-05-10',
      distance: '195 miles',
      value: '$45,000',
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'assigned':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'in-transit':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'delivered':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleApplyForService = (transaction: Transaction) => {
    alert(`Applied for delivery service: ${transaction.orderId}`);
  };

  const stats = [
    { label: 'Active Deliveries', value: transactions.filter(t => t.status === 'in-transit').length, icon: Truck },
    { label: 'Available Jobs', value: transactions.filter(t => t.status === 'available').length, icon: MapPin },
    { label: 'Completed', value: '24', icon: CheckCircle },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900 dark:text-white">Logistics Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Manage delivery services and transportation
          </p>
        </div>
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
              <stat.icon className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        ))}
      </div>

      {/* Transactions / Delivery Jobs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg text-gray-900 dark:text-white">Available Delivery Jobs</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {transactions.filter(t => t.status === 'available').length} jobs available
          </p>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg text-gray-900 dark:text-white">{transaction.productName}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(transaction.status)}`}>
                      {transaction.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Order ID: {transaction.orderId} • Value: {transaction.value}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Pickup</p>
                      <p className="text-gray-900 dark:text-white">{transaction.supplier}</p>
                      <p className="text-gray-600 dark:text-gray-400">{transaction.pickupLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-red-600 mt-0.5" />
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Delivery</p>
                      <p className="text-gray-900 dark:text-white">{transaction.business}</p>
                      <p className="text-gray-600 dark:text-gray-400">{transaction.deliveryLocation}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Distance</p>
                    <p className="text-gray-900 dark:text-white">{transaction.distance}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Deadline</p>
                    <p className="text-gray-900 dark:text-white">{transaction.deadline}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {transaction.status === 'available' ? (
                  <button
                    onClick={() => handleApplyForService(transaction)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 text-sm flex items-center gap-2"
                  >
                    <Truck className="h-4 w-4" />
                    Apply for Service
                  </button>
                ) : transaction.status === 'in-transit' ? (
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                    Update Status
                  </button>
                ) : null}
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300">
                  View Route
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
