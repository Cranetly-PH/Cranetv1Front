import { useState } from 'react';
import { X, Package, Truck, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

interface Order {
  id: string;
  productName: string;
  quantity: number;
  totalPrice: string;
  status: 'to-ship' | 'completed' | 'refund' | 'cancelled';
  orderDate: string;
  customer?: string;
  supplier?: string;
}

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OrdersModal({ isOpen, onClose }: OrdersModalProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'to-ship' | 'completed' | 'refund' | 'cancelled'>('all');

  const orders: Order[] = [
    {
      id: 'ORD-001',
      productName: 'Arabica Coffee Beans',
      quantity: 50,
      totalPrice: '$625.00',
      status: 'to-ship',
      orderDate: '2026-04-20',
      customer: 'Cafe Delight',
    },
    {
      id: 'ORD-002',
      productName: 'Espresso Cups',
      quantity: 20,
      totalPrice: '$70.00',
      status: 'to-ship',
      orderDate: '2026-04-21',
      customer: 'Coffee Hub',
    },
    {
      id: 'ORD-003',
      productName: 'Premium Coffee Beans',
      quantity: 100,
      totalPrice: '$1,250.00',
      status: 'completed',
      orderDate: '2026-04-15',
      customer: 'Roast Masters',
    },
    {
      id: 'ORD-004',
      productName: 'Coffee Grinder',
      quantity: 1,
      totalPrice: '$299.00',
      status: 'to-ship',
      orderDate: '2026-04-22',
      customer: 'Bean Street Cafe',
    },
    {
      id: 'ORD-005',
      productName: 'Robusta Coffee Beans',
      quantity: 30,
      totalPrice: '$262.50',
      status: 'completed',
      orderDate: '2026-04-10',
      customer: 'Morning Brew',
    },
    {
      id: 'ORD-006',
      productName: 'Coffee Filters',
      quantity: 500,
      totalPrice: '$45.00',
      status: 'refund',
      orderDate: '2026-04-18',
      customer: 'Daily Grind',
    },
    {
      id: 'ORD-007',
      productName: 'Ceramic Mugs',
      quantity: 24,
      totalPrice: '$96.00',
      status: 'cancelled',
      orderDate: '2026-04-12',
      customer: 'Cup & Saucer',
    },
  ];

  const filteredOrders = activeTab === 'all'
    ? orders
    : orders.filter(order => order.status === activeTab);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'to-ship':
        return <Truck className="h-4 w-4 text-blue-600" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'refund':
        return <RefreshCw className="h-4 w-4 text-orange-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Package className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'to-ship':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'refund':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const tabs = [
    { id: 'all', label: 'All', count: orders.length },
    { id: 'to-ship', label: 'To Ship', count: orders.filter(o => o.status === 'to-ship').length },
    { id: 'completed', label: 'Completed', count: orders.filter(o => o.status === 'completed').length },
    { id: 'refund', label: 'Refund', count: orders.filter(o => o.status === 'refund').length },
    { id: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status === 'cancelled').length },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-hidden">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl text-gray-900 dark:text-white">Orders</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Manage your orders and transactions
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 px-6">
          <div className="flex gap-4 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-4 border-b-2 text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-y-auto" style={{ maxHeight: 'calc(90vh - 180px)' }}>
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Order ID</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Total</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 dark:text-gray-400 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
              {filteredOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white font-medium">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                    {order.productName}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {order.customer}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                    {order.quantity}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white font-semibold">
                    {order.totalPrice}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {order.orderDate}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status)}
                      <span className={`px-2 py-1 rounded text-xs ${getStatusColor(order.status)}`}>
                        {order.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <Package className="h-12 w-12 mx-auto mb-3 text-gray-400 dark:text-gray-500" />
              <p>No orders found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
