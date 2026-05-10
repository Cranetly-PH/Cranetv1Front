import { useState } from 'react';
import { DollarSign, Package, TrendingUp, Send } from 'lucide-react';
import { SubmitOfferModal } from '../components/SubmitOfferModal';

interface BusinessRequest {
  id: number;
  businessName: string;
  productName: string;
  description: string;
  quantity: number;
  budget: string;
  deadline: string;
  postedAt: string;
  location: string;
}

export function SupplierDashboard() {
  const [requests, setRequests] = useState<BusinessRequest[]>([
    {
      id: 1,
      businessName: 'TechCorp Industries',
      productName: 'Industrial Steel Beams',
      description: 'Need 450 units of grade A steel beams for construction project. Must meet ISO standards.',
      quantity: 450,
      budget: '$562,500',
      deadline: '2026-05-15',
      postedAt: '2 days ago',
      location: 'Pittsburgh, PA',
    },
    {
      id: 2,
      businessName: 'Modern Office Solutions',
      productName: 'Office Furniture Set',
      description: 'Complete office furniture for 50 workstations including desks, chairs, and storage.',
      quantity: 50,
      budget: '$125,000',
      deadline: '2026-05-30',
      postedAt: '5 hours ago',
      location: 'New York, NY',
    },
    {
      id: 3,
      businessName: 'GreenGrow Farms',
      productName: 'Organic Fertilizer',
      description: 'Bulk organic fertilizer for agricultural use. USDA certified required.',
      quantity: 200,
      budget: '$45,000',
      deadline: '2026-05-10',
      postedAt: '1 day ago',
      location: 'Austin, TX',
    },
  ]);

  const [selectedRequest, setSelectedRequest] = useState<BusinessRequest | null>(null);
  const [showOfferModal, setShowOfferModal] = useState(false);

  const handleSubmitOffer = (request: BusinessRequest) => {
    setSelectedRequest(request);
    setShowOfferModal(true);
  };

  const stats = [
    { label: 'Active Offers', value: '12', icon: Send },
    { label: 'Accepted Deals', value: '8', icon: Package },
    { label: 'Total Revenue', value: '$245,000', icon: DollarSign },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900 dark:text-white">Supplier Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            View business requests and submit offers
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
              <stat.icon className="h-8 w-8 text-green-600" />
            </div>
          </div>
        ))}
      </div>

      {/* Business Requests Feed */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg text-gray-900 dark:text-white">Business Requests</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {requests.length} active requests from businesses
          </p>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {requests.map((request) => (
            <div key={request.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg text-gray-900 dark:text-white">{request.productName}</h3>
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded text-xs">
                      New
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Posted by <span className="font-medium">{request.businessName}</span> • {request.postedAt}
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{request.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm mb-4">
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Quantity</p>
                  <p className="text-gray-900 dark:text-white">{request.quantity} units</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Budget</p>
                  <p className="text-green-600 font-medium">{request.budget}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Deadline</p>
                  <p className="text-gray-900 dark:text-white">{request.deadline}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Location</p>
                  <p className="text-gray-900 dark:text-white">{request.location}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleSubmitOffer(request)}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm flex items-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  Submit Offer
                </button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SubmitOfferModal
        isOpen={showOfferModal}
        onClose={() => {
          setShowOfferModal(false);
          setSelectedRequest(null);
        }}
        request={selectedRequest}
      />
    </div>
  );
}
