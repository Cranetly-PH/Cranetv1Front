import { useAuth } from '../context/AuthContext';
import { MapPin, Package, Calendar, Shield, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { useState, useEffect } from 'react';
import { timeAgo } from '../utils/timeAgo';
import { useNavigate } from 'react-router';

export function UserProfile() {
  const { user, switchRole } = useAuth();
  const navigate = useNavigate();
  const [userProducts, setUserProducts] = useState<any[]>([]);
  const [verificationStatus, setVerificationStatus] = useState({
    email: true,
    phone: false,
    id: false,
  });

  useEffect(() => {
    // Load user's posted products
    const listings = JSON.parse(localStorage.getItem('userListings') || '[]');
    setUserProducts(listings);

    // Load verification status
    const saved = localStorage.getItem('verificationStatus');
    if (saved) {
      setVerificationStatus(JSON.parse(saved));
    }
  }, []);

  const isFullyVerified = verificationStatus.email && verificationStatus.phone && verificationStatus.id;

  const stats = [
    { label: 'Products Listed', value: userProducts.length },
    { label: 'Total Sales', value: '42' },
    { label: 'Rating', value: '4.8 ⭐' },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:-mt-12 gap-4">
            <div className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 bg-blue-600 flex items-center justify-center text-white text-3xl">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl text-gray-900 dark:text-white">{user?.name}</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{user?.email}</p>
              <div className="mt-2 flex items-center gap-2 justify-center sm:justify-start">
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 text-xs rounded-full">
                  {user?.type.charAt(0).toUpperCase() + user?.type.slice(1)} Account
                </span>
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 text-xs rounded-full flex items-center gap-1">
                  ✓ Verified
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              {!isFullyVerified && (
                <button
                  onClick={() => navigate('/profile/verify')}
                  className="px-6 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors flex items-center gap-2"
                >
                  <Shield className="h-4 w-4" />
                  Verify Account
                </button>
              )}
              <button
                onClick={() => navigate('/settings')}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
            <div className="text-3xl text-blue-600">{stat.value}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* About */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-lg text-gray-900 dark:text-white mb-4">About</h2>
        <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>San Francisco, CA</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Member since April 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            <span>{userProducts.length} Products Listed</span>
          </div>
        </div>
      </div>

      {/* Role Switching */}
      {user?.type !== 'guest' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Switch Account Type
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Testing Mode: Switch between Business and Supplier roles
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => switchRole('business')}
              disabled={user?.type === 'business'}
              className={`flex-1 px-4 py-3 rounded-md transition-colors ${
                user?.type === 'business'
                  ? 'bg-blue-600 text-white cursor-not-allowed'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-blue-50 dark:hover:bg-gray-600'
              }`}
            >
              <div className="text-sm font-medium">Business</div>
              <div className="text-xs mt-1 opacity-80">Post requests & manage procurement</div>
            </button>
            <button
              onClick={() => switchRole('supplier')}
              disabled={user?.type === 'supplier'}
              className={`flex-1 px-4 py-3 rounded-md transition-colors ${
                user?.type === 'supplier'
                  ? 'bg-green-600 text-white cursor-not-allowed'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-green-50 dark:hover:bg-gray-600'
              }`}
            >
              <div className="text-sm font-medium">Supplier</div>
              <div className="text-xs mt-1 opacity-80">Respond to requests & offer products</div>
            </button>
          </div>
        </div>
      )}

      {/* Posted Products */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Package className="h-5 w-5" />
          My Posted Products
        </h2>
        {userProducts.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <Package className="h-12 w-12 mx-auto mb-3 text-gray-400 dark:text-gray-500" />
            <p>No products posted yet</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Start posting to build your marketplace presence</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {userProducts.map((product) => (
              <div
                key={product.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <img
                  src={product.image}
                  alt={product.productName}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-sm text-gray-900 dark:text-white line-clamp-2 mb-2">
                    {product.productName}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-lg text-blue-600">{product.price}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {timeAgo(new Date(product.postedAt))}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <MapPin className="h-3 w-3 text-gray-400" />
                    <span className="text-xs text-gray-600 dark:text-gray-400">{product.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
